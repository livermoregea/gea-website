import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { communityEvents, getCommunityEvent } from "@/lib/community-events";

type Props = { params: Promise<{ event: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return communityEvents.map(event => ({ event: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = getCommunityEvent((await params).event);
  if (!event) return { title: "Event not found | GEA" };
  return {
    title: `${event.title} | Green Engineering Academy`,
    description: event.activity.description,
  };
}

export default async function CommunityEventPage({ params }: Props) {
  const event = getCommunityEvent((await params).event);
  if (!event) notFound();
  const { activity, thanks } = event;
  const [featured, ...more] = activity.photos;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
      <Link href="/community" className="inline-flex min-h-11 items-center text-sm text-forest underline underline-offset-4"><span aria-hidden="true" className="mr-2">←</span> Community In Action</Link>
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest">{activity.label}</p>
          <h1 className="mt-4 font-display text-4xl text-forestdeep sm:text-5xl">{event.title}</h1>
          <p className="mt-5 leading-relaxed text-graphite/80">{activity.description}</p>
        </div>
        <figure>
          <a href={featured.src} target="_blank" rel="noopener noreferrer" className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest/5">
              <Image src={featured.src} alt={featured.alt} fill priority sizes="(min-width: 1152px) 536px, (min-width: 1024px) calc((100vw - 80px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="object-contain" />
            </div>
            <span className="sr-only">Open larger photo in a new tab</span>
          </a>
          <figcaption className="mt-3 text-sm leading-relaxed text-graphite/75">{featured.alt}</figcaption>
        </figure>
      </header>

      {thanks && (
        <aside aria-label="Thanks to our community partner" className="mt-10 rounded-2xl border border-gold/30 bg-gold/10 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-forestdeep">Thank you, {thanks.name}!</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-graphite/80">{thanks.message}</p>
          <a href={thanks.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-forest underline underline-offset-4">Learn more about {thanks.name}<span aria-hidden="true" className="ml-2">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
        </aside>
      )}

      {more.length > 0 && (
        <section aria-labelledby="event-photos-heading" className="mt-12 border-t border-forest/15 pt-8">
          <h2 id="event-photos-heading" className="font-display text-3xl text-forestdeep">More from the event</h2>
          <p className="mt-3 text-sm text-graphite/75">Select a photo to view it larger in a new tab.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {more.map(photo => (
              <figure key={photo.src}>
                <a href={photo.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-forest/5">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 550px, 100vw" className="object-contain" />
                  </div>
                  <span className="sr-only">Open larger photo in a new tab</span>
                </a>
                <figcaption className="mt-3 text-sm leading-relaxed text-graphite/75">{photo.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
