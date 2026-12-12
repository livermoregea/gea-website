import AttentionOverview from "@/components/operations/AttentionOverview";
import styles from "./admin-navigation.module.css";

export default function AdminDashboard({ shortcuts }: { shortcuts: React.ReactNode }) {
  return (
    <div className={styles.overview}>
      <section aria-labelledby="admin-shortcuts-heading">
        <h2 id="admin-shortcuts-heading" className={styles.subheading}>Common tasks</h2>
        <div className={styles.shortcutGrid}>{shortcuts}</div>
      </section>
      <AttentionOverview />
    </div>
  );
}
