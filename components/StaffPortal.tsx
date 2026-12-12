import styles from "./staffportal.module.css";
import type { ReactNode } from "react";
import { accountMemberships } from "@/lib/account-landing";
import { createClient } from "@/lib/supabase/server";
import AdminTabs from "@/components/admin/AdminTabs";
import type { AdminSectionKey } from "@/components/admin/AdminTabs";
import Link from "next/link";
import { ADMIN_HOME } from "@/components/admin/admin-sections";

type StaffPortalProps = {
  title: string;
  accessLabel: "Admin" | "Teacher";
  displayName: string;
  userId: string;
  hasOfficerAccess?: boolean;
  section?: AdminSectionKey;
  workspace?: "administration" | "officers";
  children?: ReactNode;
};

export default async function StaffPortal({
  title,
  accessLabel,
  displayName,
  userId,
  hasOfficerAccess,
  section = "dashboard",
  workspace = "administration",
  children,
}: StaffPortalProps) {
  const isOfficer = hasOfficerAccess ?? (await accountMemberships(await createClient(), userId)).isOfficer;
  return (
    <div className={styles.workspace}>
      <header className={styles.header}>
        <div>
          <p className={styles.title}>{workspace === "officers" ? "Officer workspace" : title}</p>
          <p className={styles.identity}>{displayName} · {accessLabel === "Admin" ? "Administrator" : "Teacher"}</p>
        </div>
        <div className={styles.utilities}>
          {isOfficer && (
            <nav aria-label="Workspace areas" className={styles.areas}>
              <Link href={ADMIN_HOME} prefetch={false} aria-current={workspace === "administration" ? "page" : undefined}>Academy administration</Link>
              <Link href={`${ADMIN_HOME}/officers`} prefetch={false} aria-current={workspace === "officers" ? "page" : undefined}>Officer workspace</Link>
            </nav>
          )}
          <div className={styles.links}>
            <Link href="/account" prefetch={false}>GEA One home</Link>
          </div>
        </div>
      </header>
      <section className={styles.content} aria-label={workspace === "officers" ? "Officer workspace" : "Academy administration"}>
        {children ?? <AdminTabs section={section} canUseBuilders={accessLabel === "Admin"} />}
      </section>
    </div>
  );
}
