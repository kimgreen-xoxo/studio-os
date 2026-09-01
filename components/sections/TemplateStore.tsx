import { useTranslations } from "next-intl";
import styles from "./TemplateStore.module.css";

type TemplateItem = {
  key: string;
  title: string;
  summary: string;
};

export function TemplateStore() {
  const t = useTranslations("templates");
  const items = t.raw("items") as TemplateItem[];

  return (
    <section id="templates" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{t("title")}</h2>
        <p className={styles.description}>{t("description")}</p>

        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.key} className={styles.card}>
              <div className={styles.thumbnail}>preview placeholder</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardSummary}>{item.summary}</p>
              <span className={styles.badge}>{t("badge")}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}