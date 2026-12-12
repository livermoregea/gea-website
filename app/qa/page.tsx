import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "GEA Q&A | Green Engineering Academy",
  description: "Find answers about the Green Engineering Academy at Livermore High School, including classes, scheduling, and how to apply.",
};

const faqs = [
  {
    id: "the-academy",
    title: "The academy",
    questions: [
      {
        question: "What is the Green Engineering Academy?",
        answer: "GEA is a four-year academy at Livermore High School. Students move through a shared engineering pathway together while building design, sustainability, and problem-solving skills.",
      },
      {
        question: "What does “green engineering” mean?",
        answer: "It means learning engineering with an emphasis on sustainability, energy, materials, and responsible problem-solving.",
      },
      {
        question: "What makes GEA different from a normal class?",
        answer: "GEA combines cohort support, project-based learning, real engineering tools, field trips, guest speakers, and connections to careers and college pathways.",
      },
      {
        question: "What are the benefits of being a California Partnership Academy?",
        answer: "The academy receives support for equipment, field experiences, and industry connections that help students learn with real tools and real-world context.",
      },
    ],
  },
  {
    id: "classes-and-scheduling",
    title: "Classes and scheduling",
    questions: [
      {
        question: "Are all of my classes with the same students every day?",
        answer: "Not every class, but GEA students do share their core academy courses together as a cohort, which helps build community over four years.",
      },
      {
        question: "Can I still take electives outside of GEA?",
        answer: "Yes. GEA students can still take electives like band, orchestra, world languages, and other classes that fit their schedule.",
      },
      {
        question: "Can I take AP classes too?",
        answer: "Yes. Students can take AP courses offered at LHS, and in some cases AP classes can replace the GEA-equivalent course in a pathway.",
      },
    ],
  },
  {
    id: "joining-gea",
    title: "Joining GEA",
    questions: [
      {
        question: "Where can I find application and transfer information?",
        answer: "The GEA Applications page has the application form, district transfer information, and next steps.",
      },
      {
        question: "Do I have to want to become an engineer?",
        answer: "Not at all. Many students join for hands-on learning, teamwork, project management, and technical skills that help in many careers.",
      },
      {
        question: "Is there a GPA requirement to get in?",
        answer: "There is not a strict GPA gate. Interest, effort, and willingness to work in the program matter most.",
      },
      {
        question: "Can I join later or leave if it is not the right fit?",
        answer: "Students are encouraged to join as freshmen, but if space is available they may join later. If the academy is not the right fit, students can also withdraw.",
      },
    ],
  },
];

export default function QAPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
      <section aria-labelledby="qa-title" className="grid overflow-hidden rounded-2xl bg-forestdeep text-paper md:grid-cols-[1.08fr_1fr]">
        <div className="blueprint-bg flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <h1 id="qa-title" className="max-w-[12ch] text-balance font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.055em]">
            GEA questions and answers
          </h1>
          <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-paper/90 sm:text-lg">
            What you’ll study, how classes fit your schedule, and how to join the Green Engineering Academy.
          </p>
        </div>
        <div className="relative min-h-[10rem] border-t border-gold/30 sm:min-h-[14rem] md:border-l md:border-t-0">
          <Image
            src="/images/activities/student-soldering.webp"
            alt="A GEA student using a soldering iron at a workbench"
            fill
            priority
            sizes="(min-width: 1152px) 530px, (min-width: 768px) 47vw, 100vw"
            className="object-cover object-[70%_54%]"
          />
        </div>
      </section>

      <div className="mt-9 grid gap-8 md:mt-12 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="Question topics" className="self-start md:sticky md:top-28">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">On this page</p>
          <ul className="mt-3 flex flex-wrap gap-2 md:block md:space-y-1">
            {faqs.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-lg border border-forest/15 bg-white/65 px-3 text-sm font-medium text-forestdeep transition hover:border-forest/45 hover:bg-white md:flex md:justify-between md:border-transparent md:bg-transparent">
                  {title}
                  <span aria-hidden="true" className="ml-2 text-accent after:content-['↓']" />
                </a>
              </li>
            ))}
          </ul>
          <Link href="/curriculum" className="mt-2 inline-flex text-sm font-semibold text-forest underline decoration-gold underline-offset-4 md:mt-3 md:flex md:border-t md:border-forest/15 md:px-3 md:pt-2">
            Explore the curriculum
          </Link>
        </nav>

        <section aria-labelledby="faq-heading" className="grid min-w-0 gap-9 sm:gap-11">
          <h2 id="faq-heading" className="sr-only">Frequently asked questions</h2>
          {faqs.map(({ id, title, questions }, groupIndex) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <h3 id={`${id}-heading`} className="mb-3 font-display text-2xl font-medium tracking-tight text-forestdeep sm:mb-4 sm:text-3xl">{title}</h3>
              <div className="space-y-2">
                {questions.map(({ question, answer }, index) => (
                  <details key={question} open={groupIndex === 0 && index === 0} className="group rounded-xl border border-forest/15 bg-white/70 open:border-forest/30 open:bg-white">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-left font-semibold leading-snug text-forestdeep transition-colors marker:hidden hover:bg-forest/[0.04] [&::-webkit-details-marker]:hidden sm:px-5">
                      {question}
                      <span aria-hidden="true" className="relative grid size-7 shrink-0 place-items-center rounded-full bg-forest/[0.07] text-forest before:absolute before:h-px before:w-3 before:bg-current after:absolute after:h-3 after:w-px after:bg-current group-open:bg-forest group-open:text-paper group-open:after:hidden" />
                    </summary>
                    <p className="mx-4 border-t border-forest/10 pb-4 pt-3 text-sm leading-relaxed text-graphite/90 sm:mx-5 sm:pb-5 sm:text-base">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <section aria-labelledby="qa-contact" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-xl border border-gold/35 bg-[#f4ead3] p-5 sm:p-6">
            <div className="max-w-[42ch]">
              <h3 id="qa-contact" className="font-display text-xl font-medium text-forestdeep sm:text-2xl">Still have a question?</h3>
              <p className="mt-1 text-sm leading-relaxed text-graphite/90">Get in touch with a GEA coordinator or explore how to apply.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link href="/contact" className="inline-flex rounded-full bg-forest px-4 text-sm font-semibold text-paper hover:bg-forestdeep">Contact GEA</Link>
              <Link href="/apply" prefetch={false} className="inline-flex text-sm font-semibold text-forestdeep underline decoration-gold underline-offset-4">How to apply</Link>
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}
