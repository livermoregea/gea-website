import { GEA_DONATION_URL } from "@/lib/donations";
import Link from "next/link";
import Image from "next/image";
import { downtownArchitecture } from "@/lib/academy-photos";
import { SocialIcon, socialLinks } from "@/components/SocialIcons";

const counselingServicesUrl =
  "https://livermorehigh.livermoreschools.org/student-life/counseling-services/general-information";

const geaCoordinators = [
  {
    name: "Karen Fletcher",
    email: "kfletcher@lvjusd.org",
  },
  {
    name: "Dorothy Morallos",
    email: "dmorallos@lvjusd.org",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Contact Us</p>
          <h1 className="mt-4 font-display text-3xl font-medium text-forest sm:text-4xl md:text-5xl">
            Get in touch with GEA
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite/80 sm:text-base">
            Have a question about joining GEA, our courses, or getting involved?
            Reach a coordinator or email the academy below.
          </p>
        </div>
        <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-forest/10">
          <div className="relative aspect-[4/3]">
            <Image src={downtownArchitecture.photos[1].src} alt={downtownArchitecture.photos[1].alt} fill priority sizes="(min-width: 1152px) 536px, (min-width: 1024px) calc((100vw - 80px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="object-cover" />
          </div>
          <figcaption className="px-5 py-4 text-sm text-forest">GEA juniors pause for a group photo during a walking tour exploring downtown Livermore’s historic buildings and architectural styles.</figcaption>
        </figure>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <section className="rounded-sm bg-paper p-5 ring-1 ring-forest/10">
            <h2 className="font-display text-xl text-forest">GEA coordinators</h2>
            <div className="mt-5 grid gap-4">
              {geaCoordinators.map((contact) => (
                <div key={contact.email} className="rounded-sm border border-forest/10 bg-forest/[0.03] p-4">
                  <h3 className="font-display text-lg text-forest">{contact.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-accent">GEA Coordinator</p>
                  <a href={`mailto:${contact.email}`} className="mt-2 inline-flex min-h-11 items-center text-sm text-forest underline underline-offset-4">{contact.email}</a>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-sm bg-paper p-5 ring-1 ring-forest/10">
            <h2 className="font-display text-xl text-forest">Livermore High counseling services</h2>
            <div className="mt-4 rounded-sm border border-forest/10 bg-forest/[0.03] p-4">
              <p className="font-display text-lg text-forest">Official counselor list</p>
              <p className="mt-2 text-sm leading-relaxed text-graphite/80">
                Visit the school counseling page for the current academic counselors and student
                last-name assignments.
              </p>
              <Link
                href={counselingServicesUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-sm border border-forest/15 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-forest transition hover:bg-forest/[0.03]"
              >
                Open Counseling Page<span className="sr-only"> (opens in a new tab)</span>
              </Link>
              <div className="mt-5 border-t border-forest/15 pt-4">
                <p className="text-sm leading-relaxed text-graphite/80">For school enrollment or transfers, visit the district’s official information page.</p>
                <a href="https://www.livermoreschools.org/departments/educational-services/student-services/enrollment-transfers" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-forest underline underline-offset-4">Enrollment and transfers <span aria-hidden="true" className="ml-2">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </div>
          </section>

          <section className="rounded-sm bg-paper p-5 ring-1 ring-forest/10">
            <h2 className="font-display text-xl text-forest">General contact</h2>
            <div className="mt-4 rounded-sm border border-forest/10 bg-forest/[0.03] p-4">
              <p className="font-display text-lg text-forest">Green Engineering Academy</p>
              <a href="mailto:livermoregea@gmail.com" className="mt-1 inline-flex min-h-11 items-center text-sm text-forest underline underline-offset-4">livermoregea@gmail.com</a>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section aria-labelledby="donate-heading" className="rounded-sm bg-forest p-5 text-paper">
            <h2 id="donate-heading" className="font-display text-xl">Support GEA</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/85">
              You can donate to Green Engineering Academy through the LVJUSD online store.
              Thank you for supporting GEA!
            </p>
            <a href={GEA_DONATION_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-sm border border-gold/60 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-accent transition hover:border-gold hover:bg-paper/5">
              Donate to GEA<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </section>
          <div className="rounded-sm bg-forest/[0.03] p-5 ring-1 ring-forest/10">
            <h2 className="font-display text-xl text-forest">Social media</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite/80">
              Follow GEA on our official channels.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-forest/10 bg-paper px-4 py-2 text-forest transition hover:border-gold hover:bg-paper/90"
                  aria-label={`${social.label} (opens in a new tab)`}
                >
                  <SocialIcon icon={social.icon} className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-[0.15em]">{social.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-sm bg-paper p-5 ring-1 ring-forest/10">
            <h2 className="font-display text-xl text-forest">Need help?</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite/80">
              If you are not sure who to contact, start with the general GEA email and we will point
              you in the right direction.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/qa"
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-forest/15 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-forest transition hover:bg-forest/[0.03]"
              >
                FAQ
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-sm bg-forest px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-accent transition hover:bg-forestdeep"
              >
                Home
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
