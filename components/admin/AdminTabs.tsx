"use client";

import controls from "@/components/workspace-controls.module.css";
import Link from "next/link";
import navigationStyles from "./admin-navigation.module.css";
import { useEffect, useId, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import dynamic from "next/dynamic";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { BUILDERS_ENABLED } from "@/lib/site-features";
import { ADMIN_GROUPS, ADMIN_SECTIONS, adminHref, type AdminSectionKey } from "@/components/admin/admin-sections";
import {
  getUnreadAdminNotificationCount,
  hydrateAdminNotifications,
  loadAdminNotificationIds,
  markAllAdminNotificationsSeen,
  subscribeToAdminNotifications,
} from "@/lib/admin-notifications";

const SectionLoading = () => <p role="status">Loading section…</p>;
const AdminApplications = dynamic(() => import("@/components/admin/AdminApplications"), { loading: SectionLoading });
const AdminSlots = dynamic(() => import("@/components/admin/AdminSlots"), { loading: SectionLoading });
const AdminLeadership = dynamic(() => import("@/components/admin/AdminLeadership"), { loading: SectionLoading });
const AdminStudents = dynamic(() => import("@/components/admin/AdminStudents"), { loading: SectionLoading });
const AdminProfileChanges = dynamic(() => import("@/components/admin/AdminProfileChanges"), { loading: SectionLoading });
const AdminTeacherInvites = dynamic(() => import("@/components/admin/AdminTeacherInvites"), { loading: SectionLoading });
const AdminWebsite = dynamic(() => import("@/components/admin/AdminWebsite"), { loading: SectionLoading });
const AdminBuilders = dynamic(() => import("@/components/admin/AdminBuilders"), { loading: SectionLoading });
const AdminVolunteers = dynamic(() => import("@/components/admin/AdminVolunteers"), { loading: SectionLoading });

export { ADMIN_SECTIONS } from "@/components/admin/admin-sections";
export type { AdminSectionKey } from "@/components/admin/admin-sections";
type TabAlertCounts = Record<AdminSectionKey, number>;

const EMPTY_ALERTS: TabAlertCounts = {
  dashboard: 0,
  volunteers: 0,
  applications: 0,
  students: 0,
  builders: 0,
  website: 0,
  leadership: 0,
  "profile-changes": 0,
  slots: 0,
  "teacher-invites": 0,
};

const shortcuts = [
  { key: "applications", label: "Review applications" },
  { key: "students", label: "Find a student" },
  { key: "profile-changes", label: "Review profile requests" },
  { key: "website", label: "Post an announcement" },
] as const;

export default function AdminTabs({
  section = "dashboard", onSectionChange, canUseBuilders = true,
}: {
  section?: AdminSectionKey;
  onSectionChange?: (section: AdminSectionKey) => void;
  canUseBuilders?: boolean;
}) {
  const [alertCounts, setAlertCounts] = useState<TabAlertCounts>(EMPTY_ALERTS);
  const [clearing, setClearing] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);
  const [websiteActive, setWebsiteActive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const includeBuilders = BUILDERS_ENABLED && canUseBuilders;
  const visibleSections = ADMIN_SECTIONS.filter(item => item.key !== "builders" || includeBuilders);
  const SectionHeading = onSectionChange ? "h2" : "h1";
  const unreadTotal = visibleSections.reduce((total, item) => total + alertCounts[item.key], 0);
  const activeSection = ADMIN_SECTIONS.find((item) => item.key === section) ?? ADMIN_SECTIONS[0];

  useEffect(() => {
    async function loadAlerts() {
      if (!hasSupabaseConfig()) return;
      const supabase = createClient();
      try {
        await hydrateAdminNotifications();
        const [ids, websiteAnnouncements] = await Promise.all([
          loadAdminNotificationIds(supabase, includeBuilders),
          supabase.from("website_announcements").select("id").eq("is_enabled", true),
        ]);
        const unread = (kind: Parameters<typeof getUnreadAdminNotificationCount>[0]) => getUnreadAdminNotificationCount(kind, ids[kind] ?? []);
        setAlertCounts({
          ...EMPTY_ALERTS,
          applications: unread("applications"), students: unread("students"),
          "profile-changes": unread("profile-changes"), builders: unread("builders"),
        });
        setWebsiteActive((websiteAnnouncements.data ?? []).length > 0);
      } catch { setNotificationMessage("Could not refresh notifications. Please try again."); }
    }
    loadAlerts();
    const failed = () => setNotificationMessage("Notification read status could not be saved across devices. Please try again.");
    window.addEventListener("gea-notification-save-failed", failed);
    window.addEventListener("focus", loadAlerts);
    const unsubscribe = subscribeToAdminNotifications(loadAlerts);
    return () => { unsubscribe(); window.removeEventListener("gea-notification-save-failed", failed); window.removeEventListener("focus", loadAlerts); };
  }, [includeBuilders]);

  async function clearNotifications() {
    setClearing(true);
    setNotificationMessage(null);
    try {
      const ids = await loadAdminNotificationIds(createClient(), includeBuilders);
      if (!await markAllAdminNotificationsSeen(ids)) throw new Error("Could not save notification read status. Please try again.");
      setNotificationMessage("All new notifications marked read across your devices. Pending items still need review.");
    } catch (error) {
      setNotificationMessage(error instanceof Error ? error.message : "Could not clear notifications.");
    } finally { setClearing(false); }
  }

  function sectionLink(key: AdminSectionKey, contents: ReactNode, className: string, current = false) {
    const selected = current && section === key ? "page" : undefined;
    if (!onSectionChange) {
      return <Link href={adminHref(key)} prefetch={false} onNavigate={event => {
        if (!window.dispatchEvent(new Event("gea:before-navigation", { cancelable: true }))) {
          event.preventDefault();
          return;
        }
        setMenuOpen(false);
      }} aria-current={selected} className={className}>{contents}</Link>;
    }

    return <button type="button" onClick={() => {
      if (!window.dispatchEvent(new Event("gea:before-navigation", { cancelable: true }))) return;
      setMenuOpen(false);
      onSectionChange(key);
    }} aria-current={selected} className={className}>{contents}</button>;
  }

  function unreadLabel(count: number) {
    return count > 0 && <span className={navigationStyles.count}>{count} new</span>;
  }

  function renderSection() {
    switch (section) {
      case "volunteers": return <AdminVolunteers />;
      case "applications": return <AdminApplications />;
      case "builders": return <AdminBuilders />;
      case "students": return <AdminStudents />;
      case "website": return <AdminWebsite />;
      case "leadership": return <AdminLeadership />;
      case "profile-changes": return <AdminProfileChanges />;
      case "slots": return <AdminSlots />;
      case "teacher-invites": return <AdminTeacherInvites />;
      default: return <AdminDashboard shortcuts={
        <>
          {shortcuts.map(({ key, label }) => (
            <div key={key}>
              {sectionLink(key, <><strong>{label}</strong>{unreadLabel(alertCounts[key])}</>, navigationStyles.shortcut)}
            </div>
          ))}
        </>
      } />;
    }
  }

  return (
    <div className={navigationStyles.layout}>
      <aside className={navigationStyles.sidebar}>
        <button
          type="button"
          className={navigationStyles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>Administration tools</span>
          <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>
        <nav id={menuId} className={navigationStyles.navigation} data-open={menuOpen} aria-label="Administration tools">
          {ADMIN_GROUPS.map(group => {
            const items = visibleSections.filter(item => item.group === group);
            return (
              <div key={group} className={navigationStyles.group}>
                {group !== "Overview" && <p className={navigationStyles.groupLabel}>{group}</p>}
                <ul>
                  {items.map(({ key, label }) => (
                    <li key={key}>
                      {sectionLink(key, <>
                        <span>{label}</span>
                        {key === "website" && websiteActive && <span className={navigationStyles.count}>Live</span>}
                        {unreadLabel(alertCounts[key])}
                      </>, navigationStyles.navLink, true)}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>

      <div className={navigationStyles.content}>
        <header className={navigationStyles.sectionHeader}>
          <div>
            <SectionHeading>{activeSection.label}</SectionHeading>
            <p>{activeSection.description}</p>
          </div>
          {section === "dashboard" && unreadTotal > 0 && (
            <button type="button" onClick={clearNotifications} disabled={clearing} className={controls.action}>
              {clearing ? "Marking read…" : `Mark ${unreadTotal} updates read`}
            </button>
          )}
        </header>
        {notificationMessage && <p role="status" className="mb-4 text-sm text-graphite/80">{notificationMessage}</p>}
        {renderSection()}
      </div>
    </div>
  );
}
