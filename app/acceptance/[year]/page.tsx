import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import HeroVideo from "@/components/HeroVideo";
import { applicationHero } from "@/lib/application-hero";
import { getAcceptanceCohort } from "@/lib/acceptance-cohorts";
import styles from "./acceptance.module.css";

type Props = { params: Promise<{ year: string }> };

const opportunities = [
  { title: "Four years together", text: "Learn alongside a supportive cohort of classmates and teachers throughout high school." },
  { title: "Free Monday tutoring", text: "Bring questions, get help with assignments, and build confidence in your classes." },
  { title: "Industry mentorship", text: "Meet working engineers and scientists who can help you explore your interests and future careers." },
  { title: "Two field trips each year", text: "See engineering at work beyond the classroom on two guaranteed engineering-focused trips every school year." },
  { title: "Hands-on engineering", text: "Design, prototype, and build real projects while you study STEM and core subjects like English and social science." },
  { title: "Friendships that grow", text: "Get to know your classmates through shared classes and the projects you’ll tackle together." },
];

function getGraduationYear(year: string) {
  if (!/^20\d{2}$/.test(year)) notFound();
  return Number(year);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const year = getGraduationYear((await params).year);
  const title = `Welcome, GEA Class of ${year} | Green Engineering Academy`;
  const description = "A welcome from Green Engineering Academy at Livermore High School, with information for incoming students and families.";
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function AcceptancePage({ params }: Props) {
  const graduationYear = getGraduationYear((await params).year);
  await connection();
  const cohort = getAcceptanceCohort(graduationYear);
  const { expo, isHistorical, outreachSchools, registration, links, coordinator, freshmanSchoolYear } = cohort;

  return (
    <article className={styles.page}>
      <section className={styles.hero} aria-labelledby="acceptance-heading">
        <HeroVideo {...applicationHero} deferOnMobile controlClassName={styles.videoControl} />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <div className={styles.brand}>
            <Image src="/images/gea-logo-regular.png" width={60} height={60} alt="" priority />
            <span>Green Engineering Academy<small>Livermore High School</small></span>
          </div>
          <header className={styles.heroCopy}>
            <p className={styles.eyebrow}>Your next chapter starts here</p>
            <h1 id="acceptance-heading">Congratulations!</h1>
            <p className={styles.heroWelcome}>Welcome to GEA.</p>
            <p className={styles.heroClass}>Class of {graduationYear}</p>
            <p className={styles.heroMessage}>You’ve been accepted to the Green Engineering Academy. We’re glad you’re here.</p>
          </header>
          <a className={styles.scroll} href="#welcome">
            <span aria-hidden="true">↓</span> Read your welcome
          </a>
        </div>
      </section>

      <div className={`${styles.wrap} ${styles.story}`}>
        <section id="welcome" className={styles.split} aria-labelledby="welcome-heading">
          <h2 id="welcome-heading">Welcome to the academy.</h2>
          <div className={styles.copy}>
            <p>Starting high school is a big milestone. As part of the Class of {graduationYear}, you’ll spend the next four years learning alongside classmates who share your curiosity and teachers who want to see you succeed.</p>
            <p>Bring your questions and your ideas. There’s room here to try things, make friends, and discover what you enjoy building.</p>
          </div>
        </section>

        <section className={styles.opportunities} aria-labelledby="opportunities-heading">
          <h2 id="opportunities-heading">What you’ll be part of.</h2>
          <ul className={styles.opportunityGrid}>
            {opportunities.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={styles.classroom} aria-labelledby="classroom-heading">
        <div className={styles.wrap}>
          <h2 id="classroom-heading">A look inside your future classroom.</h2>
          <figure>
            <Image
              src="/images/gea-classroom-panorama.jpg"
              alt="Panoramic view of the Fletcher engineering classroom at Livermore High School"
              width={1200}
              height={468}
              sizes="(max-width: 1248px) calc(100vw - 48px), 1200px"
            />
            <figcaption>Fletcher engineering classroom · Livermore High School</figcaption>
          </figure>
        </div>
      </section>

      <div className={`${styles.wrap} ${styles.story}`}>
        <section className={styles.split} aria-labelledby="first-day-heading">
          <h2 id="first-day-heading">Your first day in GEA.</h2>
          <div className={styles.copy}>
            <p>We’re planning welcome activities to help you get your bearings, meet your classmates and teachers, and get comfortable in your new classroom.</p>
            <p>You’ll get to know the people you’ll learn with and take your first steps into engineering at Livermore High.</p>
          </div>
        </section>

        <section className={styles.split} aria-labelledby="meet-heading">
          <h2 id="meet-heading">Come meet us.</h2>
          <div className={styles.copy}>
            {expo && (
              <div className={styles.event}>
                <h3>{expo.title}</h3>
                <p>
                  <time dateTime={expo.startsAt}>{expo.dateLabel}</time><br />
                  {expo.timeLabel}<br />
                  {expo.location}
                </p>
                <p>Meet GEA teachers and students and ask us your questions about freshman year.</p>
              </div>
            )}
            {outreachSchools?.length ? (
              <div>
                <h3>Middle school visits</h3>
                <p>GEA plans to visit these schools during the admissions cycle.</p>
                <ul className={styles.schoolList}>
                  {outreachSchools.map(school => <li key={school}>{school}</li>)}
                </ul>
              </div>
            ) : !expo && (
              <p>Contact the academy coordinator to ask about opportunities to meet GEA teachers and students.</p>
            )}
          </div>
        </section>

        <section className={styles.split} aria-labelledby="registration-heading">
          <div>
            <p className={styles.eyebrow}>{freshmanSchoolYear} freshman year</p>
            <h2 id="registration-heading">Getting ready for August.</h2>
          </div>
          <div className={styles.copy}>
            <p>Your school counselor can help you choose the right freshman classes for your pathway. When you email your counselor about course selection, include your student’s name in the subject line.</p>
            {registration?.dates ? (
              <p><strong>Registration window</strong><br />{registration.dates}</p>
            ) : !isHistorical && (
              <p>Ask your school counselor about your course registration window.</p>
            )}
            {registration?.courses?.length ? (
              <div>
                <h3>Ninth-grade course selections</h3>
                <dl className={styles.courses}>
                  {registration.courses.map(({ subject, name, note }) => (
                    <div key={subject}>
                      <dt>{subject}</dt>
                      <dd><strong>{name}</strong><br />{note}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {registration?.fourYearPlan && (
              <a className={styles.link} href={registration.fourYearPlan}>Review the LHS four-year plan <span aria-hidden="true">↗</span></a>
            )}
            <div>
              <h3>Transferring from Granada High School?</h3>
              <p>Register for classes at Granada while your transfer is being reviewed. Once it’s approved, your Livermore High School counselor will place you in your GEA classes.</p>
              <a className={styles.link} href={links.districtTransferUrl}>LVJUSD transfer information <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className={styles.split} aria-labelledby="connected-heading">
          <h2 id="connected-heading">Stay connected.</h2>
          <div className={styles.copy}>
            <ul className={styles.resourceList}>
              <li><a className={styles.link} href={links.website}>GEA website <span aria-hidden="true">→</span></a></li>
              <li><a className={styles.link} href={links.curriculum}>Academy curriculum <span aria-hidden="true">→</span></a></li>
              <li><a className={styles.link} href={links.resources}>Student resources <span aria-hidden="true">→</span></a></li>
              <li><a className={styles.link} href={links.instagram}>Instagram @lhsgea <span aria-hidden="true">↗</span></a></li>
            </ul>
            <div>
              <h3>{coordinator.name}</h3>
              <p>Engineering teacher and academy coordinator</p>
              <a className={styles.link} href={`mailto:${coordinator.email}`}>{coordinator.email}</a>
            </div>
          </div>
        </section>
      </div>

      <footer className={styles.closing}>
        <div className={styles.wrap}>
          <Image src="/images/gea-logo-regular.png" width={72} height={72} alt="" />
          <h2>Welcome, Class of {graduationYear}.</h2>
          {!isHistorical && <p>Enjoy the rest of eighth grade. We’ll see you in August!</p>}
          <p className={styles.motto}>Livermore students deserve the best</p>
        </div>
      </footer>
    </article>
  );
}
