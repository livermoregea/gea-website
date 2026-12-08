export const admissionsTimeZone = "America/Los_Angeles";

const cycleCalendar = new Intl.DateTimeFormat("en-US", {
  timeZone: admissionsTimeZone,
  year: "numeric",
  month: "numeric",
});
const expoDate = new Intl.DateTimeFormat("en-US", {
  timeZone: admissionsTimeZone,
  dateStyle: "full",
});
const expoTime = new Intl.DateTimeFormat("en-US", {
  timeZone: admissionsTimeZone,
  hour: "numeric",
  minute: "2-digit",
});

type Expo = { title: string; startsAt: string; endsAt: string; location: string };
type Course = { subject: string; name: string; note: string };
type CohortDetails = {
  admissionsStartYear: number;
  expo?: Expo;
  outreachSchools?: readonly string[];
  registration?: {
    dates?: string;
    fourYearPlan?: string;
    courses?: readonly Course[];
  };
  districtTransferUrl?: string;
  coordinator?: { name: string; email: string };
};

const academy = {
  website: "/",
  instagram: "https://www.instagram.com/lhsgea/",
  curriculum: "/curriculum",
  resources: "/students/resources",
  districtTransferUrl: "https://www.livermoreschools.org/departments/educational-services/student-services/enrollment-transfers/intra-district-transfers",
  coordinator: { name: "Karen Fletcher", email: "kfletcher@lvjusd.org" },
};

const cohorts: Readonly<Partial<Record<number, CohortDetails>>> = {
  2031: {
    admissionsStartYear: 2026,
    expo: {
      title: "LHS Expo Night",
      startsAt: "2027-01-13T18:00:00-08:00",
      endsAt: "2027-01-13T19:00:00-08:00",
      location: "Livermore High School",
    },
    outreachSchools: ["Junction Avenue", "East Avenue Middle School", "Christensen Middle School"],
    registration: {
      fourYearPlan: "https://docs.google.com/document/d/15KGX4F2v5vMyK9SIpVjt-EVDJnzYq9SSbJ2IqOlsdjU/edit?usp=sharing",
      courses: [
        { subject: "English", name: "English 9 or Honors English 9", note: "Select the “Green” course." },
        { subject: "Social science", name: "Social Science 9 or Honors", note: "Select the “Green” course." },
        { subject: "Science", name: "Biology", note: "Select the “Green” course." },
        { subject: "Mathematics", name: "Algebra 1 w/ Computing & Robotics Intro (“Green”)", note: "Your counselor may place you in a higher course. Geometry w/ Python is also a GEA option." },
        { subject: "Engineering", name: "Intro to Engineering Design (IED)", note: "Look under Career Technical Education (CTE)." },
      ],
    },
  },
};

export function getActiveGraduationYear(now = new Date()) {
  const parts = cycleCalendar.formatToParts(now);
  const year = Number(parts.find(part => part.type === "year")?.value);
  const month = Number(parts.find(part => part.type === "month")?.value);
  // The next admissions cycle starts August 1 in the district's time zone.
  const admissionsStartYear = month >= 8 ? year : year - 1;
  return admissionsStartYear + 5;
}

export function getAcceptanceCohort(graduationYear: number, now = new Date()) {
  const details = cohorts[graduationYear];
  const admissionsStartYear = details?.admissionsStartYear ?? graduationYear - 5;
  const freshmanStartYear = admissionsStartYear + 1;
  const expo = details?.expo;
  return {
    graduationYear,
    freshmanSchoolYear: `${freshmanStartYear}–${freshmanStartYear + 1}`,
    isHistorical: graduationYear < getActiveGraduationYear(now),
    expo: expo && now < new Date(expo.endsAt) ? {
      ...expo,
      dateLabel: expoDate.format(new Date(expo.startsAt)),
      timeLabel: expoTime.formatRange(new Date(expo.startsAt), new Date(expo.endsAt)),
    } : undefined,
    outreachSchools: graduationYear === getActiveGraduationYear(now) ? details?.outreachSchools : undefined,
    registration: details?.registration,
    links: { ...academy, districtTransferUrl: details?.districtTransferUrl ?? academy.districtTransferUrl },
    coordinator: details?.coordinator ?? academy.coordinator,
  };
}
