import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Applications | Green Engineering Academy",
  description: "Apply to Green Engineering Academy at Livermore High School and find district transfer and enrollment information.",
};

const applicationUrl = "https://docs.google.com/forms/d/e/1FAIpQLSejCasfKiyDP90d1lYEFPtScS6ZQFBMnVRY5rj_xGAPJrvWhg/viewform";
const enrollmentBaseUrl = "https://www.livermoreschools.org/departments/educational-services/student-services/enrollment-transfers";
const resourceLink = "inline-flex min-h-11 items-center font-semibold text-forestdeep underline decoration-gold decoration-2 underline-offset-4 hover:text-forest";

export default function ApplicationsPage() {
  return (
    <>
      <section className="bg-forestdeep py-12 text-paper sm:py-16">
        <div className="mx-auto max-w-5xl px-4 pb-5 sm:px-6">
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
          <ul className="mt-2 flex flex-wrap gap-x-8">
            <li><a href="mailto:kfletcher@lvjusd.org" className={resourceLink}>Mrs. Fletcher</a></li>
            <li><a href="mailto:dmorallos@lvjusd.org" className={resourceLink}>Mrs. Morallos</a></li>
          </ul>
        </section>
      </div>
    </>
  );
}
