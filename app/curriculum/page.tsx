import Image from "next/image";
import { residentialPlanning, downtownArchitecture, seniorCapstone } from "@/lib/academy-photos";
import ROPSection from "@/components/ROPSection";

const years = [
  {
    grade: "9th Grade",
    activity: {
      photos: [{ src: "/images/homepage/IMG_6218.JPG", alt: "A GEA student developing a three-dimensional CAD model on a classroom laptop" }],
      description: "Students turn sketches into digital models, building the design skills they will use throughout the engineering pathway.",
    },
    core: ["Conceptual Physics or Biology", "Algebra 1 or higher math", "English 9", "Social Science 9", "PLTW Introduction to Engineering Design"],
  },
  {
    grade: "10th Grade",
    activity: {
      photos: [{ src: "/images/homepage/IMG_3813.jpg", alt: "GEA students working in small groups throughout a science classroom" }],
      description: "A shared classroom gives students space to work through engineering challenges, compare approaches, and learn from one another.",
    },
    core: ["Biology or Chemistry", "Geometry or higher math", "English 10", "World History", "PLTW Principles of Engineering, Honors"],
  },
  {
    grade: "11th Grade",
    activity: residentialPlanning,
    core: ["Chemistry or Physics", "Algebra 2", "English 11", "US History", "PLTW Civil Engineering & Architecture, Honors"],
  },
  {
    grade: "12th Grade",
    activity: seniorCapstone,
    core: ["AP Environmental Science or other science", "Precalculus, Calculus, or Statistics", "English 12", "Economics/Civics", "PLTW Engineering Capstone, Honors"],
  },
];

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-forest">Academics</p>
          <h1 className="mt-4 font-display text-3xl font-medium text-forestdeep sm:text-4xl md:text-5xl">
            The GEA curriculum
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite/80 sm:text-base">
            GEA is a California Partnership Academy that blends hands-on engineering coursework into a
            standard, UC/CSU-approved college-prep schedule. Academic classes connect to green
            technology, sustainability, and environmental themes, while Career Technical Education
            courses follow the Project Lead the Way (PLTW) engineering curriculum.
          </p>

        </div>
        <figure className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest/10">
          <div className="relative aspect-video">
            <Image src={seniorCapstone.photos[6].src} alt={seniorCapstone.photos[6].alt} fill priority sizes="(min-width: 1152px) 536px, (min-width: 1024px) calc((100vw - 80px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="object-cover" />
          </div>
          <figcaption className="px-5 py-4 text-sm text-forest">Real tools. Room to experiment. A pathway to keep growing.</figcaption>
        </figure>
      </div>

      <div className="dim-divider my-12" />

      <div className="grid gap-6 md:grid-cols-2">
        {years.map((y, i) => (
          <div key={y.grade} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-forest/10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
              Cohort Year {i + 1}
            </p>
            <h2 className="mt-2 font-display text-xl text-forest">{y.grade}</h2>
            {y.activity && (
              <figure className="mt-5">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-forest/5">
                  <Image src={y.activity.photos[0].src} alt={y.activity.photos[0].alt} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-graphite/80">{y.activity.description}</figcaption>
              </figure>
            )}
            <ul className="mt-4 space-y-2">
              {y.core.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-graphite/80">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <figure className="mt-10 grid overflow-hidden rounded-2xl bg-white ring-1 ring-forest/10 md:grid-cols-2">
        <div className="relative aspect-[4/3]">
          <Image src={downtownArchitecture.photos[0].src} alt={downtownArchitecture.photos[0].alt} fill sizes="(min-width: 768px) 550px, 100vw" className="object-cover" />
        </div>
        <figcaption className="flex flex-col justify-center p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest">Learning beyond campus</p>
          <h2 className="mt-3 font-display text-2xl text-forestdeep">{downtownArchitecture.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite/80">{downtownArchitecture.description}</p>
        </figcaption>
      </figure>

      <ROPSection className="mt-12 md:mt-16" />

      <section aria-labelledby="tools-and-opportunities-heading" className="mt-12 grid items-center gap-8 rounded-2xl bg-forest p-6 text-paper sm:p-8 md:mt-16 lg:grid-cols-[1fr_1.2fr] lg:p-10">
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image src="/images/homepage/IMG_6589.jpg" alt="A GEA student developing an architectural elevation in Revit" fill sizes="(min-width: 1024px) 450px, 100vw" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-paper/90">Professional tools, explored one design at a time.</figcaption>
        </figure>
        <div>
          <h2 id="tools-and-opportunities-heading" className="font-display text-2xl text-paper">Make room for what interests you.</h2>
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-goldlight">Software &amp; tools</h3>
              <p className="mt-2 leading-relaxed text-paper/90">CAD modeling, structural analysis tools, and PLTW software give students hands-on experience with the tools professional engineers use.</p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-goldlight">Electives still fit</h3>
              <p className="mt-2 leading-relaxed text-paper/90">Students can still choose from LHS electives like band, orchestra, world languages, and more alongside their GEA cohort courses.</p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-goldlight">No GPA gate</h3>
              <p className="mt-2 leading-relaxed text-paper/90">Every freshman starts on equal footing. Interest and willingness to engage matter more than a prior track record.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
