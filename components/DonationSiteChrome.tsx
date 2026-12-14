"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function DonationSiteChrome({ header, footer, children }: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const isDonationPage = usePathname() === "/donate";

  return (
    <>
      {!isDonationPage && header}
      <main id="content" tabIndex={-1} className={isDonationPage ? "flex min-w-0 flex-1 flex-col" : "min-w-0 flex-1"}>
        {children}
      </main>
      {isDonationPage ? (
        <footer className="border-t border-gold/20 bg-forest px-4 py-5 text-center text-sm text-paper">
          Green Engineering Academy <span aria-hidden="true">·</span> Livermore High School
        </footer>
      ) : footer}
    </>
  );
}
