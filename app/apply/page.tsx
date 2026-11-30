import type { Metadata } from "next";
import Link from "next/link";
import { ApplicationHolidayGreeting } from "@/components/HolidayThemePreference";
import HeroVideo from "@/components/HeroVideo";

export const metadata: Metadata = {
  title: "Applications | Green Engineering Academy",
  description: "Apply to Green Engineering Academy at Livermore High School and find district transfer and enrollment information.",
};

const applicationUrl = "https://docs.google.com/forms/d/e/1FAIpQLSejCasfKiyDP90d1lYEFPtScS6ZQFBMnVRY5rj_xGAPJrvWhg/viewform";
const enrollmentBaseUrl = "https://www.livermoreschools.org/departments/educational-services/student-services/enrollment-transfers";
const resourceLink = "inline-flex min-h-11 items-center font-semibold text-forestdeep underline decoration-gold decoration-2 underline-offset-4 hover:text-forest";

const academyLinks = [
  {
    title: "What will I study?",
    description: "Start with engineering design and 3D modeling, then explore robotics and architecture before building your own senior capstone.",
    href: "/curriculum",
    label: "See the four-year curriculum",
  },
  {
    title: "What do students build and share?",
    description: "GEA students bring engineering into the community, from an index-card boat challenge at Junction STEM Night to an earthquake engineering activity at Stockmens Park.",
    href: "/community",
    label: "Explore projects and events",
  },
  {
    title: "How does GEA fit my schedule?",
    description: "You can still take AP classes and electives like band or world languages. Find answers about scheduling, eligibility, and joining after ninth grade.",
    href: "/qa",
    label: "Read the GEA Q&A",
  },
];

export default function ApplicationsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-forestdeep pb-24 pt-14 text-paper sm:pb-28 sm:pt-20">
        <HeroVideo
          src="/videos/gea-apply-background.mp4"
          poster="/images/applications-bg.jpg"
          preload="none"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0a1b16]/65 md:bg-[linear-gradient(90deg,rgba(10,27,22,0.86),rgba(10,27,22,0.68)_57%,rgba(10,27,22,0.28))]" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
          <ApplicationHolidayGreeting />
          <h1 className="font-display text-4xl font-bold sm:text-5xl">GEA Applications</h1>
          <p className="mt-4 max-w-xl text-lg">
            Thank you for your interest in the Green Engineering Academy!
          </p>
          <a href={applicationUrl} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-gold px-6 py-3 font-semibold text-forestdeep transition hover:bg-[#f3d590]">
            Open the GEA application
          </a>
          <p className="mt-4 max-w-xl leading-relaxed">
            You’ll find out whether you’ve been accepted within two weeks of submitting your application.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="transfer-heading" className="rounded-xl bg-white p-6 ring-1 ring-forest/15">
            <h2 id="transfer-heading" className="font-display text-2xl text-forestdeep">Transferring to Livermore High?</h2>
            <p className="mt-3 leading-relaxed">
              The priority intra-district transfer application window is <strong>December 1–18, 2026</strong>. You can apply to transfer to Livermore High School before you hear back from GEA.
            </p>
            <a href={`${enrollmentBaseUrl}/intra-district-transfers`} className={`mt-2 ${resourceLink}`}>
              Intra-district transfer information
            </a>
          </section>
          <section aria-labelledby="enrollment-heading" className="rounded-xl bg-white p-6 ring-1 ring-forest/15">
            <h2 id="enrollment-heading" className="font-display text-2xl text-forestdeep">New to LVJUSD?</h2>
            <p className="mt-3 leading-relaxed">
              If you’re new to Livermore Valley Joint Unified School District, review the district’s enrollment information.
            </p>
            <a href={`${enrollmentBaseUrl}/new-student-enrollment`} className={`mt-2 ${resourceLink}`}>
              New student enrollment
            </a>
          </section>
        </div>

        <section aria-labelledby="expo-heading" className="rounded-xl border border-[#d8ad5c]/60 bg-[#fff5df] p-6">
          <h2 id="expo-heading" className="font-display text-2xl text-forestdeep">Livermore High Expo</h2>
          <p className="mt-3 leading-relaxed">
            Incoming students are welcome to meet GEA teachers and students on the evening of <strong>January 13, 2027</strong>, in the Livermore High School gym.
          </p>
        </section>

        <section aria-labelledby="questions-heading" className="rounded-xl bg-white p-6 ring-1 ring-forest/15">
          <h2 id="questions-heading" className="font-display text-2xl text-forestdeep">Questions?</h2>
          <p className="mt-3 leading-relaxed">Email a GEA coordinator and engineering teacher.</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            <li>
              <p className="font-medium text-forestdeep">Mrs. Fletcher</p>
              <a href="mailto:kfletcher@lvjusd.org" className={resourceLink}>kfletcher@lvjusd.org</a>
            </li>
            <li>
              <p className="font-medium text-forestdeep">Mrs. Morallos</p>
              <a href="mailto:dmorallos@lvjusd.org" className={resourceLink}>dmorallos@lvjusd.org</a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="explore-gea-heading" className="pt-4 sm:pt-6">
          <h2 id="explore-gea-heading" className="font-display text-3xl text-forestdeep">Get to know GEA</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">
            GEA is a four-year program at Livermore High School. You’ll take core academy classes with the same group of students and tackle hands-on projects in design, engineering, and sustainability.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {academyLinks.map(({ title, description, href, label }) => (
              <article key={href} className="flex flex-col rounded-xl bg-white p-5 ring-1 ring-forest/15">
                <h3 className="font-display text-xl font-medium text-forestdeep">{title}</h3>
                <p className="mt-2 flex-1 leading-relaxed">{description}</p>
                <Link
                  href={href}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-forest/30 px-4 py-2 text-center text-sm font-semibold text-forestdeep transition hover:border-forest hover:bg-forest/5 focus-visible:outline-forest"
                >
                  {label}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
