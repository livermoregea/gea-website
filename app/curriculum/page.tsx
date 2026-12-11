import Image from "next/image";
import { residentialPlanning, seniorCapstone } from "@/lib/academy-photos";
import ROPSection from "@/components/ROPSection";

const years = [
  {
    id: "grade-9",
    grade: "9th Grade",
    course: "PLTW Introduction to Engineering Design",
    description: "Learn the basics of engineering design as you turn sketches into 3D models in Onshape. Then use a laser cutter to build an automata box with moving parts.",
    photo: { src: "/images/homepage/IMG_6218.JPG", alt: "A GEA student developing a three-dimensional CAD model on a classroom laptop" },
    core: ["Conceptual Physics or Biology", "Algebra 1 or higher math", "English 9", "Social Science 9"],
  },
  {
    id: "grade-10",
    grade: "10th Grade",
    course: "PLTW Principles of Engineering, Honors",
    description: "Explore how mechanisms and structures work. Design a Rube Goldberg machine that uses a chain reaction to complete a simple task, and build bridges to enter a Bay Area competition.",
    photo: { src: "/images/homepage/IMG_3813.jpg", alt: "GEA students working in small groups throughout a science classroom" },
    core: ["Biology or Chemistry", "Geometry or higher math", "English 10", "World History"],
  },
  {
    id: "grade-11",
    grade: "11th Grade",
    course: "PLTW Civil Engineering & Architecture, Honors",
    description: "Study architecture and use Autodesk Revit to model buildings. Learn how to design spread footings and calculate roof loads as you work through the structural decisions behind a building design.",
    photo: residentialPlanning.photos[0],
    core: ["Chemistry or Physics", "Algebra 2", "English 11", "US History"],
  },
  {
    id: "grade-12",
    grade: "12th Grade",
    course: "PLTW Engineering Capstone, Honors",
    description: "Turn an idea into a working prototype. Use tools like 3D printers and saws to build, test, and refine your capstone project.",
    photo: seniorCapstone.photos[0],
    core: ["AP Environmental Science or other science", "Precalculus, Calculus, or Statistics", "English 12", "Economics/Civics"],
  },
];

export default function CurriculumPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-forestdeep text-paper" aria-labelledby="curriculum-heading">
        <div className="absolute inset-x-0 top-0 h-[22rem] sm:h-full">
          <div className="absolute inset-y-0 left-0 w-[calc(44%+1rem)] sm:w-[calc(50%+2rem)]">
            <Image src={seniorCapstone.photos[6].src} alt="GEA students painting pieces of a capstone project at a workbench" fill priority sizes="(min-width: 640px) calc(50vw + 32px), calc(44vw + 16px)" className="object-cover object-[83%_50%]" />
          </div>
          <div className="absolute inset-y-0 right-0 w-[calc(56%+1rem)] [mask-image:linear-gradient(to_right,transparent,#000_2rem)] sm:w-[calc(50%+2rem)] sm:[mask-image:linear-gradient(to_right,transparent,#000_4rem)]">
            <Image src="/images/activities/student-soldering.webp" alt="A GEA student working with a soldering iron at a workbench" fill priority sizes="(min-width: 640px) calc(50vw + 32px), calc(56vw + 16px)" className="object-cover object-[71%_55%]" />
          </div>
          <div aria-hidden="true" className="absolute inset-y-0 left-[44%] w-8 -translate-x-1/2 backdrop-blur-[4px] [mask-image:linear-gradient(to_right,transparent,#000_45%,#000_55%,transparent)] sm:left-1/2 sm:w-16" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forestdeep via-forestdeep/75 via-55% to-transparent lg:bg-gradient-to-r lg:via-50% lg:to-forestdeep/5" />
        </div>
        <div className="relative mx-auto flex min-h-[32rem] max-w-7xl items-end px-5 pb-20 pt-64 sm:min-h-[34rem] sm:px-8 md:pb-14 lg:items-center lg:py-20">
          <div className="min-w-0">
            <h1 id="curriculum-heading" className="max-w-[10ch] break-words font-display text-5xl font-medium leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              The GEA curriculum
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/90 sm:text-lg">
              Green Engineering Academy is a California Partnership Academy. Students take hands-on Project Lead the Way (PLTW) engineering courses alongside a UC/CSU-approved college-prep schedule. Academic classes connect to green technology, sustainability, and the environment.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pathway-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <h2 id="pathway-heading" className="font-display text-3xl font-medium tracking-tight text-forestdeep sm:text-4xl">Explore by grade</h2>
        <nav aria-labelledby="pathway-heading" className="mb-8 mt-5">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-forest/15 bg-forest/15 sm:grid-cols-4">
            {years.map(year => (
              <li key={year.id}>
                <a href={`#${year.id}`} className="flex min-h-12 items-center justify-between gap-2 bg-white px-4 py-3 font-semibold text-forest transition hover:bg-forest hover:text-paper focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold">
                  {year.grade}<span aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="divide-y divide-forest/15 border-y border-forest/15">
          {years.map(year => (
            <article key={year.id} id={year.id} aria-labelledby={`${year.id}-heading`} className="grid scroll-mt-28 items-center gap-6 py-8 sm:py-10 lg:grid-cols-2 lg:gap-14 lg:py-12">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-forest">{year.grade}</p>
                <h3 id={`${year.id}-heading`} className="mt-2 max-w-[24ch] font-display text-2xl font-medium leading-tight tracking-tight text-forestdeep sm:text-3xl">{year.course}</h3>
                <p className="mt-4 max-w-[60ch] leading-relaxed text-graphite/85">{year.description}</p>
                <h4 className="mb-2 mt-5 text-sm font-semibold text-forest">Other core classes</h4>
                <ul className="grid list-disc gap-x-8 gap-y-1 pl-5 text-sm leading-relaxed text-graphite/80 marker:text-forest sm:grid-cols-2">
                  {year.core.map(course => <li key={course}>{course}</li>)}
                </ul>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-forest/5">
                <Image src={year.photo.src} alt={year.photo.alt} fill sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, 94vw" className="object-cover" />
              </div>
            </article>
          ))}
        </div>

        <section id="field-trip" aria-labelledby="field-trip-heading" className="mt-12 scroll-mt-28 overflow-hidden rounded-lg bg-forestdeep text-paper lg:mt-16">
          <div className="grid gap-4 px-6 py-7 sm:px-9 sm:py-9 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12">
            <h2 id="field-trip-heading" className="font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">Field trips</h2>
            <p className="max-w-[52ch] leading-relaxed text-paper/90 sm:text-lg">GEA field trips take learning beyond the classroom. Past trips have brought students to research labs, tech companies, science museums, and places like Oracle Park. Destinations vary from year to year.</p>
          </div>
          <figure>
            <div className="relative aspect-[4/3] sm:aspect-[12/7]">
              <Image src="/images/activities/oracle-park-gea.webp" alt="GEA students and teachers posing together on the field at Oracle Park" fill sizes="(min-width: 1280px) 1216px, 94vw" className="object-cover" />
            </div>
            <figcaption className="px-6 py-3 text-sm text-paper/85 sm:px-9 lg:px-12">
              GEA juniors on the field at Oracle Park
            </figcaption>
          </figure>
          <div className="px-6 pb-7 pt-4 sm:px-9 sm:pb-9 lg:px-12">
            <h3 className="font-display text-2xl font-medium">Other places GEA has visited</h3>
            <ul className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-paper">
              {[
                "NASA", "Google", "Cisco", "Lawrence Livermore National Laboratory", "Stanford University",
              ].map(destination => <li key={destination} className="rounded-sm border border-paper/25 px-3 py-2">{destination}</li>)}
              <li>
                <button type="button" {...{ popoverTarget: "more-field-trips" }} className="min-h-11 rounded-sm bg-goldlight px-4 py-2 font-bold uppercase text-forestdeep transition hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-goldlight">And more!</button>
              </li>
            </ul>
            <div id="more-field-trips" {...{ popover: "auto" }} role="dialog" aria-labelledby="more-field-trips-heading" className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-lg border border-forest/20 bg-paper p-6 text-forestdeep shadow-2xl backdrop:bg-forestdeep/60 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 id="more-field-trips-heading" className="font-display text-2xl font-medium">More past field trips</h3>
                <button type="button" {...{ popoverTarget: "more-field-trips", popoverTargetAction: "hide" }} autoFocus className="min-h-11 rounded-sm border border-forest/25 px-3 text-sm font-semibold hover:bg-forest/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest">Close</button>
              </div>
              <ul className="mt-4 grid list-disc gap-x-8 gap-y-2 pl-5 text-sm leading-relaxed text-graphite/90 marker:text-forest sm:grid-cols-2">
                {[
                  "Sandia National Laboratories", "Stanford Linear Accelerator", "Schneider Electric", "Autodesk Museum",
                  "California Academy of Sciences", "The Tech Museum in San Jose", "Exploratorium", "Great America",
                  "Half Moon Bay tide pools", "Computer History Museum", "Chabot Space and Science Center",
                ].map(destination => <li key={destination}>{destination}</li>)}
              </ul>
            </div>
            <div className="mt-6 border-l-2 border-goldlight pl-4">
              <h3 className="font-display text-xl font-medium">Lake Tahoe</h3>
              <p className="mt-1 text-sm leading-relaxed text-paper/90">Juniors and seniors have the opportunity to join the Lake Tahoe trip, which takes place every two years.</p>
            </div>
          </div>
        </section>

        <section aria-label="Electives and eligibility" className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
          <div>
            <h2 className="font-display text-xl text-forestdeep">AP classes and electives</h2>
            <p className="mt-2 leading-relaxed text-graphite/80">Students can take Advanced Placement (AP) classes and LHS electives such as band, orchestra, and world languages alongside their GEA cohort courses.</p>
          </div>
          <div>
            <h2 className="font-display text-xl text-forestdeep">No minimum GPA</h2>
            <p className="mt-2 leading-relaxed text-graphite/80">Incoming freshmen can apply to GEA regardless of GPA.</p>
          </div>
        </section>

        <ROPSection className="mt-10 lg:mt-12" />
      </section>
    </div>
  );
}
