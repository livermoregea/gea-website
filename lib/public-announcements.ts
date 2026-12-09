import "server-only";

import type { WebsiteAnnouncement } from "@/components/SiteAnnouncements";
import { PUBLIC_ANNOUNCEMENT_REFRESH_MS } from "@/lib/announcement-links";
import { hasSupabaseConfig } from "@/lib/supabase/config";

export async function readPublicAnnouncements(): Promise<WebsiteAnnouncement[]> {
  if (!hasSupabaseConfig()) return [];

  const url = new URL("/rest/v1/website_announcements", process.env.NEXT_PUBLIC_SUPABASE_URL);
  url.searchParams.set("select", "kind,is_enabled,scope,title,body,buttons,allow_dont_show_again,updated_at");
  url.searchParams.set("is_enabled", "eq.true");
  url.searchParams.set("scope", "in.(site,home)");
  url.searchParams.set("order", "kind.asc");
  const response = await fetch(url, {
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! },
    next: { revalidate: PUBLIC_ANNOUNCEMENT_REFRESH_MS / 1000 },
    signal: AbortSignal.timeout(2000),
  });

  if (!response.ok) throw new Error(`Unable to read public announcements (${response.status})`);
  return response.json();
}
