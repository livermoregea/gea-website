"use client";

import { HolidayThemeSwitch } from "./HolidayThemePreference";
import seasonal from "./seasonal-appearance.module.css";
import { useChristmasTheme } from "./SeasonalAppearance";
import { GEA_DONATION_URL } from "@/lib/donations";
import Link from "next/link";
import { SocialIcon, socialLinks } from "@/components/SocialIcons";

export default function Footer() {
  const festive = useChristmasTheme();
  return (
    <footer className={`border-t border-forest/10 bg-forest text-paper/85 ${festive ? seasonal.seasonalFooter : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <p className="font-display text-base text-accent sm:text-lg">Green Engineering Academy</p>
            <p className="mt-1 font-mono text-xs text-paper/85">
              Livermore High School &middot; 600 Maple Street, Livermore, CA 94550
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/85">
              A California Partnership Academy for Livermore High students interested in
              engineering, design, and real-world problem solving.
            </p>
            <div className="mt-5">
              <p className="text-sm text-paper/85">Support Green Engineering Academy with a donation.</p>
              <a href={GEA_DONATION_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.15em] text-accent underline decoration-paper/25 underline-offset-4 transition hover:text-paper">
                Donate to GEA<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-paper/85">
              GEA: livermoregea.org
            </p>
            <div className="-ml-2 mt-2 w-fit">
              <HolidayThemeSwitch />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/85">
                Follow GEA
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <Link prefetch={false}
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 bg-paper/5 text-paper transition hover:border-gold hover:text-accent"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <SocialIcon icon={link.icon} className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-paper/12 bg-paper/5 px-4 py-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/85">
                Contact Us
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">
                Find GEA coordinator emails, the official counseling-services page, the GEA email,
                and social links on one page.
              </p>
              <Link prefetch={false}
                href="/contact"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-sm border border-paper/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-paper transition hover:border-gold hover:text-accent"
              >
                Open Contact Page
              </Link>
              <p className="mt-4">
                <Link prefetch={false} href="/community" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.18em] text-accent underline decoration-paper/25 underline-offset-4">
                  Community In Action
                </Link>
              </p>
              <p className="mt-2">
                <Link prefetch={false}
                  href="/privacy"
                  className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.18em] text-accent underline decoration-paper/25 underline-offset-4"
                >
                  Student Privacy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
