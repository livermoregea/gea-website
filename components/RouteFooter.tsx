"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { HolidayThemeSwitch } from "./HolidayThemePreference";

export default function RouteFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isWorkspace = ["/admin-portal-x7k9", "/officerboard"].some(
    route => pathname === route || pathname?.startsWith(`${route}/`),
  );

  if (!isWorkspace) return children;

  return (
    <footer className="bg-forest px-4 py-1 sm:px-6">
      <HolidayThemeSwitch />
    </footer>
  );
}
