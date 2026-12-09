import { readPublicAnnouncements } from "@/lib/public-announcements";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    return Response.json(await readPublicAnnouncements(), { headers });
  } catch {
    return Response.json({ error: "Announcements are temporarily unavailable." }, { status: 503, headers });
  }
}
