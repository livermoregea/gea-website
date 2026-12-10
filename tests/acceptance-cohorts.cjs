const assert = require("node:assert/strict");
const test = require("node:test");
const { getAcceptanceCohort, getActiveGraduationYear } = require("../lib/acceptance-cohorts.ts");
const { isAcceptancePath } = require("../lib/acceptance-path.ts");

test("active cohort advances at the Pacific admissions boundary", () => {
  assert.equal(getActiveGraduationYear(new Date("2026-12-08T04:00:00Z")), 2031);
  assert.equal(getActiveGraduationYear(new Date("2027-08-01T06:59:59Z")), 2031);
  assert.equal(getActiveGraduationYear(new Date("2027-08-01T07:00:00Z")), 2032);
  assert.equal(getActiveGraduationYear(new Date("2028-08-01T07:00:00Z")), 2033);
});

test("the current cohort has its confirmed expo and no invented registration dates", () => {
  const cohort = getAcceptanceCohort(2031, new Date("2026-12-08T04:00:00Z"));
  assert.equal(cohort.freshmanSchoolYear, "2027–2028");
  assert.equal(cohort.expo.title, "LHS Expo Night");
  assert.equal(cohort.expo.location, "The Livermore High Gym");
  assert.equal(cohort.expo.dateLabel, "Wednesday, January 13, 2027");
  assert.match(cohort.expo.timeLabel, /6:00.*7:00.*PM/);
  assert.deepEqual(cohort.outreachSchools, [
    "Junction Avenue",
    "East Avenue Middle School",
    "Christensen Middle School",
    "Mendenhall Middle School",
  ]);
  assert.equal(cohort.registration.dates, undefined);
  assert.equal(cohort.welcomeVideo.href, "https://www.youtube.com/watch?v=pfpWsu_Y534");
});

test("the Expo expires at its configured end and past cohorts keep their own year", () => {
  assert.ok(getAcceptanceCohort(2031, new Date("2027-01-14T02:59:59Z")).expo);
  assert.equal(getAcceptanceCohort(2031, new Date("2027-01-14T03:00:00Z")).expo, undefined);

  const archived = getAcceptanceCohort(2031, new Date("2027-08-01T07:00:00Z"));
  assert.equal(archived.graduationYear, 2031);
  assert.equal(archived.freshmanSchoolYear, "2027–2028");
  assert.equal(archived.outreachSchools, undefined);
  assert.equal(archived.isHistorical, true);
  assert.ok(archived.registration.fourYearPlan);
});

test("future cohorts never inherit this cohort’s events, course plan, or registration dates", () => {
  const future = getAcceptanceCohort(2032, new Date("2026-12-08T04:00:00Z"));
  assert.equal(future.freshmanSchoolYear, "2028–2029");
  assert.equal(future.expo, undefined);
  assert.equal(future.outreachSchools, undefined);
  assert.equal(future.registration, undefined);
  assert.equal(future.welcomeVideo, undefined);
});

test("route matching leaves unrelated routes alone", () => {
  for (const route of ["/acceptance", "/acceptance2031", "/acceptance2032", "/acceptance/2031"]) {
    assert.equal(isAcceptancePath(route), true, route);
  }
  for (const route of ["/", "/apply", "/acceptance-news", "/acceptance/2031/details", "/qa?q=acceptance"]) {
    assert.equal(isAcceptancePath(route), false, route);
  }
});
