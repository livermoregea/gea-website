"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isAcceptancePath } from "@/lib/acceptance-path";

export default function AcceptanceSiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname && isAcceptancePath(pathname) ? null : children;
}
