import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import styles from "./home.module.css";
import GEAOneBadge from "@/components/GEAOneBadge";
import DiscordConnect from "@/components/DiscordConnect";
import WorkspaceGreeting from "@/components/WorkspaceGreeting";
import { accountMemberships } from "@/lib/account-landing";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { hasDiscordIdentity } from '@/lib/discord/account-link';

export const metadata: Metadata = { title: "GEA One · Home", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AccountHomePage({ searchParams }: { searchParams: Promise<{ discord?: string }> }) {
  if (!hasSupabaseConfig()) redirect("/login");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const identityLinked = hasDiscordIdentity(user);
  const discordIdentity = user.identities?.find((identity: { provider: string }) => identity.provider === 'discord');
  const [membership, { discord }, { data: discordProfile }] = await Promise.all([
    accountMemberships(supabase, user.id),
    searchParams,
    identityLinked
      ? supabase.from('officer_profiles').select('discord_id').eq('id', user.id).maybeSingle()
      : Promise.resolve({ data: null }),
  ]);
  const commandsReady = membership.isOfficer && identityLinked && !!discordProfile?.discord_id &&
    discordProfile.discord_id === discordIdentity?.identity_data?.sub;

  const staff = membership.isAdmin || membership.isTeacher;
  const destinations = [
    { href: "/leadership", title: "Leadership applications", detail: "Explore student leadership roles and apply when applications are open.", action: "View leadership roles", icon: "application" },
    ...(staff ? [{ href: "/admin-portal-x7k9", title: "Academy workspace", detail: membership.isOfficer ? "Academy administration and the officer workspace, together." : "Your academy tools, organized in one place.", action: "Open workspace", icon: "workspace" }]
      : membership.isOfficer ? [{ href: "/officerboard", title: "Officer workspace", detail: "Tasks, updates, meetings, events, and progress in one place.", action: "Open workspace", icon: "workspace" }] : []),
  ];

  return <div className={styles.page}>
    <header className={styles.welcome}>
      <div className={styles.welcomeContent}>
        <GEAOneBadge />
        <div className={styles.greeting}><WorkspaceGreeting name={membership.displayName} /></div>
        <p>Your GEA One workspaces, all in one place.</p>
      </div>
      <span className={styles.access}>{membership.isAdmin ? "Admin" : membership.isTeacher ? "Teacher" : membership.isOfficer ? "Officer" : "Member"}</span>
    </header>
    <nav aria-label="Your GEA One workspaces" className={styles.destinations}>
      {destinations.map(destination => <Link key={destination.href} href={destination.href} className={styles.destination}>
        <span className={styles.icon}><HomeIcon kind={destination.icon} /></span>
        <div><h2>{destination.title}</h2><p>{destination.detail}</p></div>
        <span className={styles.action}>{destination.action}<span aria-hidden="true">↗</span></span>
      </Link>)}
    </nav>
    {discord === 'officer-only' && <p role="status">Discord connections are available only to active officers. If you should have officer access, contact an advisor.</p>}
    {discord === 'link-required' && <p role="status">This Discord login is not linked to an active officer record. Sign out, sign in with your original school account, then choose Connect Discord. If you have not signed up yet, complete your officer signup first.</p>}
    {discord === 'already-linked' && commandsReady && <p role="status">Discord is already linked to your GEA One account. Your officer connection has been synced; try /score in Discord.</p>}
    {discord === 'sync-failed' && <p role="status">Discord is linked to your login, but officer access could not be synced. Try checking the connection again, or contact an advisor.</p>}
    {discord === 'linked-elsewhere' && <p role="status">That Discord identity is already linked, but it is not attached to your current GEA One login. Sign in to the GEA One account you originally linked, or ask an advisor to help resolve the account connection.</p>}
    {membership.isOfficer && <DiscordConnect officer signedIn linked={identityLinked} commandsReady={commandsReady} />}
    <div className={styles.settings}>
      <div><p>Your account</p><span>Personal details &amp; profile changes</span></div>
      <Link href="/profile">Profile &amp; settings <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}

function HomeIcon({ kind }: { kind: string }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "application" ? <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 9h8m-8 4h8m-8 4h5" /></> : <><rect x="3" y="5" width="18" height="15" rx="3" /><path d="M8 5V3h8v2M3 11h18M10 11v3h4v-3" /></>}
  </svg>;
}
