import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CommunityProjectCards from "@/components/CommunityProjectCards";

export const metadata: Metadata = {
  title: "Community In Action | Green Engineering Academy",
  description: "Explore Green Engineering Academy's community outreach, hands-on science projects, and events beyond the classroom.",
};

export default function CommunityPage() {
  return (
    <div className="bg-paper">
      <section className="relative isolate overflow-hidden bg-forestdeep bg-blueprintgrid bg-grid text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(to_bottom,black_48%,transparent_92%)] sm:h-80 lg:inset-y-0 lg:left-auto lg:h-auto lg:w-3/5 lg:[mask-image:linear-gradient(to_right,transparent,black_8%)] xl:w-[52%]">
          <Image
            src="/images/ssp/gea-at-ssp.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[25%_58%] lg:object-[left_58%]"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-52 sm:px-6 sm:pt-60 lg:flex lg:min-h-[28rem] lg:items-center lg:py-12 xl:py-16">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center text-sm text-paper/85 transition hover:text-goldlight"><span aria-hidden="true" className="mr-2">←</span> Back to home</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-goldlight">Beyond the classroom</p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-6xl">Community<br/><span className="text-goldlight">in action.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/90 sm:text-lg lg:max-xl:max-w-[23.5rem]">Engineering connects us to the world around us. GEA students share hands-on science, attend community events, and learn from others to find new ways to improve the academy.</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <section aria-labelledby="community-projects-heading">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest/80">Outreach & connections</p>
          <h2 id="community-projects-heading" className="mt-3 font-display text-3xl text-forestdeep sm:text-4xl">Learning and sharing beyond campus</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-graphite/80">From leading science activities to attending events, our community gives us opportunities to share ideas, build connections, and keep learning.</p>
          <div className="dim-divider mt-6" />
          <CommunityProjectCards />
        </section>

        <section aria-labelledby="community-contact-heading" className="mt-12 rounded-2xl border border-gold/30 bg-gold/[0.12] p-6 sm:p-8">
          <h2 id="community-contact-heading" className="font-display text-2xl text-forestdeep sm:text-3xl">Have an idea for a community project?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-graphite/80">Get in touch with GEA to talk about hands-on science, engineering outreach, or opportunities to work together.</p>
          <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-forest px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-paper transition hover:bg-forestdeep">Contact GEA <span aria-hidden="true" className="ml-2">→</span></Link>
        </section>
      </div>
    </div>
  );
}
