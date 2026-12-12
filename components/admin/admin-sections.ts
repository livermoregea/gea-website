export const ADMIN_HOME = "/admin-portal-x7k9";

export const ADMIN_GROUPS = ["Overview", "People", "Applications", "Website"] as const;

export const ADMIN_SECTIONS = [
  { key: "dashboard", label: "Overview", group: "Overview", description: "See what needs attention and find the tools you use most." },
  { key: "students", label: "Student accounts", group: "People", description: "Find students, update profiles, and manage account access." },
  { key: "profile-changes", label: "Profile requests", group: "People", description: "Review requests from students to change their profile details." },
  { key: "teacher-invites", label: "Teacher invitations", group: "People", description: "Invite teachers to create accounts and check pending invitations." },
  { key: "volunteers", label: "Public volunteering", group: "People", description: "Manage public volunteer events, signups, and attendance." },
  { key: "applications", label: "Leadership applications", group: "Applications", description: "Review applications for student leadership roles and follow their progress." },
  { key: "slots", label: "Interview times", group: "Applications", description: "Offer times for applicants to book their leadership interviews." },
  { key: "builders", label: "Builders applications", group: "Applications", description: "Review submissions for the GEA Builders program." },
  { key: "website", label: "Site announcements", group: "Website", description: "Create and manage public banners and popups." },
  { key: "leadership", label: "Leadership directory", group: "Website", description: "Update public leadership roles, profiles, and former team members." },
] as const;

export type AdminSectionKey = (typeof ADMIN_SECTIONS)[number]["key"];

export function adminHref(section: AdminSectionKey) {
  return section === "dashboard" ? ADMIN_HOME : `${ADMIN_HOME}/${section}`;
}
