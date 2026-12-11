import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import HeroVideo from "@/components/HeroVideo";
import { applicationHero } from "@/lib/application-hero";
import { getAcceptanceCohort } from "@/lib/acceptance-cohorts";
import styles from "./acceptance.module.css";

type Props = { params: Promise<{ year: string }> };

const classroomPhoto = { label: "Classroom photo", href: "/images/gea-classroom-panorama.jpg" };
const websiteOrigin = "https://www.livermoregea.org";

const opportunities = [
  { title: "Four years together", text: "Learn alongside a supportive cohort of classmates and teachers throughout high school, without reapplying each year." },
  { title: "Free Monday tutoring", text: "Get help with your classes, strengthen your understanding, and build confidence in your work." },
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
  const { expo, isHistorical, outreachSchools, registration, links, coordinator, freshmanSchoolYear, welcomeTeachers, welcomeVideo } = cohort;
  const plan = registration?.fourYearPlan
    ? { label: "LHS four-year plan", href: registration.fourYearPlan }
    : undefined;
  const transfer = { label: "LVJUSD transfer information", href: links.districtTransferUrl };
  const resources = [
    { label: "GEA website", href: links.website },
    { label: "Academy curriculum", href: links.curriculum },
    { label: "Student resources", href: links.resources },
    { label: "Instagram @lhsgea", href: links.instagram },
  ];
  const contact = { label: `Email ${coordinator.name}`, href: `mailto:${coordinator.email}` };
  const footerLinks = [classroomPhoto, ...(plan ? [plan] : []), transfer, ...resources, contact];

  return (
    <article className={styles.page}>
      <section className={styles.hero} aria-labelledby="acceptance-heading">
        <HeroVideo {...applicationHero} deferOnMobile controlClassName={styles.videoControl} />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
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
        <section id="welcome" className={welcomeTeachers?.length ? `${styles.split} ${styles.welcome}` : styles.split} aria-labelledby="welcome-heading">
          <h2 id="welcome-heading">Welcome to the academy.</h2>
          <div className={styles.copy}>
            <p>Starting high school is a big milestone. As part of the Class of {graduationYear}, you’ll spend four years discovering new interests, challenging yourself, and building friendships with the classmates you’ll learn alongside.</p>
            <p>You’ll build a foundation for college and future careers as you put your ideas to work in your engineering classes.</p>
            {welcomeVideo && (
              <a
                className={styles.welcomeVideo}
                href={welcomeVideo.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch the welcome video on YouTube (opens in a new tab)"
              >
                <Image
                  src={welcomeVideo.thumbnail}
                  alt=""
                  width={1280}
                  height={720}
                  sizes="(max-width: 767px) 90vw, (max-width: 1328px) 49vw, 644px"
                />
                <span className={styles.welcomeVideoCaption}>
                  <span className={styles.welcomeVideoTitle}>
                    <span className={styles.welcomeVideoPlay} aria-hidden="true" />
                    Watch the welcome video
                  </span>
                  <span className={styles.welcomeVideoDestination} aria-hidden="true">YouTube ↗</span>
                </span>
              </a>
            )}
          </div>
          {welcomeTeachers?.length ? (
            <ul className={styles.welcomeTeachers} aria-label="Academy teachers and coordinators" role="list">
              {welcomeTeachers.map(({ name, grades, portrait, engineeringField }) => (
                <li key={portrait}>
                  <Image
                    src={portrait}
                    alt=""
                    width={640}
                    height={800}
                    sizes="(max-width: 767px) 45vw, 215px"
                  />
                  <h3>{name}</h3>
                  <p>Grades {grades} Teacher</p>
                  <p>Academy Coordinator</p>
                  <p>Background in {engineeringField}</p>
                </li>
              ))}
            </ul>
          ) : null}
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
              src={classroomPhoto.href}
              alt="Panoramic view of students working in the Fletcher engineering classroom at Livermore High School"
              width={1200}
              height={468}
              sizes="(max-width: 1248px) calc(100vw - 48px), 1200px"
            />
            <figcaption>Fletcher engineering classroom · Livermore High School</figcaption>
          </figure>
          <a className={styles.resourceButton} href={classroomPhoto.href}>View classroom photo</a>
        </div>
      </section>

      <div className={`${styles.wrap} ${styles.story}`}>
        <section className={styles.split} aria-labelledby="first-day-heading">
          <h2 id="first-day-heading">Your first day in GEA.</h2>
          <div className={styles.copy}>
            <p>On your first day of school, we’ll welcome you in your engineering class. We’re planning activities so you can meet your teacher and get to know the classmates you’ll be learning alongside.</p>
          </div>
        </section>

        <section className={styles.split} aria-labelledby="meet-heading">
          <h2 id="meet-heading">{expo ? "Come meet us at Expo Night." : "Come meet us."}</h2>
          <div className={styles.copy}>
            {expo && (
              <div className={styles.event}>
                <h3>{expo.title}</h3>
                <p>
                  <time dateTime={expo.startsAt}>{expo.dateLabel}</time><br />
                  {expo.timeLabel}<br />
                  {expo.location}
                </p>
                <p>Bring your family to meet GEA teachers and students, learn what to expect, and ask your questions about freshman year.</p>
              </div>
            )}
            {outreachSchools?.length ? (
              <div>
                <h3>Middle school visits</h3>
                <p>The GEA team plans to visit these schools to introduce the academy and answer questions about life in GEA.</p>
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
            {registration?.cteCourse && (
              <p>During high school registration, you must select <strong>{registration.cteCourse}</strong> in the <strong>CTE</strong> section of the 9th-grade course selection page. Choose the other classes you’d like to take, and your school counselor will place you in the right GEA cohort classes.</p>
            )}
            {registration?.dates && (
              <p><strong>Registration window</strong><br />{registration.dates}</p>
            )}
            <p>If you have questions about course selection or registration dates, or need help, you can email your school counselor. If you email, include your student’s name in the subject line.</p>
            {plan && <a className={styles.resourceButton} href={plan.href}>View the {plan.label}</a>}
            <div>
              <h3>Coming from Granada High School?</h3>
              <p>If you need to transfer to Livermore High School, review the district’s intra-district transfer process. In the meantime, register for classes at Granada. Once your transfer is approved, your Livermore High School counselor will place you in your GEA classes.</p>
              <a className={styles.resourceButton} href={transfer.href}>{transfer.label}</a>
            </div>
          </div>
        </section>

        <section className={styles.split} aria-labelledby="connected-heading">
          <h2 id="connected-heading">Stay connected.</h2>
          <div className={styles.copy}>
            <ul className={styles.resourceList}>
              {resources.map(({ label, href }) => (
                <li key={href}><a className={styles.resourceButton} href={href}>{label}</a></li>
              ))}
            </ul>
            <div>
              <h3>{coordinator.name}</h3>
              <p>Engineering teacher and academy coordinator</p>
              <a className={styles.resourceButton} href={contact.href}>{contact.label}</a>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <div className={styles.closing}>
          <div className={styles.wrap}>
            <Image src="/images/gea-logo-regular.png" width={72} height={72} alt="" />
            <h2>Welcome, Class of {graduationYear}.</h2>
            {!isHistorical && <p>Enjoy the rest of eighth grade. We’ll see you in August!</p>}
            <p className={styles.motto}>Livermore students deserve the best</p>
          </div>
        </div>
        <section className={styles.footerLinks} aria-labelledby="footer-links-heading">
          <div className={styles.wrap}>
            <h2 id="footer-links-heading">Resource links</h2>
            <p>Open or copy the full address if a button doesn’t work.</p>
            <dl>
              {footerLinks.map(({ label, href }) => {
                const address = new URL(href, websiteOrigin).href;
                return (
                  <div key={href}>
                    <dt>{label}</dt>
                    <dd><a href={address}>{address.replace(/^mailto:/, "")}</a></dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>
      </footer>
    </article>
  );
}
