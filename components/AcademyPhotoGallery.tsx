import Image from "next/image";
import { seniorCapstone } from "@/lib/academy-photos";

const photos = [
  {
    ...seniorCapstone.photos[0],
    title: "Ideas you can put your hands on.",
    caption: "Senior capstone projects bring designs to life with 3D printers, sanders, circular saws, and room to build.",
    tag: "Senior capstone",
  },
  {
    src: "/images/homepage/IMG_6537.jpg",
    alt: "Two GEA students working together at a laptop in the engineering classroom",
    title: "Better ideas start together.",
    caption: "A shared workspace, a different perspective, and a chance to figure it out together.",
    tag: "Collaboration",
  },
  {
    src: "/images/homepage/IMG_6546.jpg",
    alt: "A GEA student working on an architectural design in Revit",
    title: "A new way to see a space.",
    caption: "Bring engineering and architecture into the same picture with professional design tools.",
    tag: "Engineering & design",
  },
];

export default function AcademyPhotoGallery() {
  return (
    <section aria-labelledby="life-at-gea-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-forest">Life at GEA</p>
          <h2 id="life-at-gea-heading" className="mt-3 font-display text-3xl font-medium tracking-tight text-forestdeep sm:text-5xl">Ideas take shape here.</h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-graphite/80">A closer look at the classroom, the tools, and the people behind the work.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {photos.map(photo => (
          <figure key={photo.src} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest/10">
            <div className="relative aspect-video bg-forest/5">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-contain" />
            </div>
            <figcaption className="p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-forest">{photo.tag}</p>
              <h3 className="mt-3 font-display text-xl text-forestdeep">{photo.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-graphite/80">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
