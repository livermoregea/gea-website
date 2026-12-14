import type { Metadata } from "next";
import Image from "next/image";
import DonationActions from "./DonationActions";

export const metadata: Metadata = {
  title: "Support GEA | Green Engineering Academy",
  description: "Donate to Green Engineering Academy at Livermore High School through the LVJUSD online store.",
};

export default function DonatePage() {
  return (
    <section
      aria-labelledby="donate-heading"
      className="grid min-h-[32rem] flex-1 place-items-center bg-forestdeep bg-blueprintgrid bg-grid px-4 py-12 sm:px-6 sm:py-20"
    >
      <div className="w-full max-w-xl rounded-2xl border-t-4 border-gold bg-paper px-6 py-10 text-center shadow-xl sm:px-12 sm:py-12">
        <Image
          src="/images/gea-workspace-logo.png"
          alt=""
          width={120}
          height={120}
          className="mx-auto h-24 w-24 object-contain"
        />
        <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-forest">
          Livermore High School
        </p>
        <h1 id="donate-heading" className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-forestdeep sm:text-4xl">
          Support Green Engineering Academy
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-graphite/85">
          Thank you for supporting our students. You can make a donation through the LVJUSD online store.
        </p>
        <DonationActions />
      </div>
    </section>
  );
}
