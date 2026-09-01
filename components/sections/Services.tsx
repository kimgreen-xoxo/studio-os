import { useTranslations } from "next-intl";
import styles from "./Services.module.css";

type ServiceItem = {
  key: string;
  title: string;
  description: string;
  proof: string;
};

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];

  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{t("title")}</h2>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <a key={item.key} href="#projects" className={styles.card}>
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className={styles.cardTitle}>{item.title}</h3>

              <p className={styles.description}>{item.description}</p>

              <p className={styles.proof}>{item.proof}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}