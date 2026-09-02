import { useTranslations } from "next-intl";
import { NodeNetwork } from "@/components/ui/NodeNetwork";
import styles from "./Hero.module.css";

export function Hero() {
  const t = useTranslations("hero");
  const tags = t.raw("tags") as string[];
  const headline = t.raw("headline") as string[];

  return (
    <section className={styles.section}>
      <div className={styles.backgroundLayer}>
        <NodeNetwork density={70} interactive opacity={0.85} />
        <div className={styles.gradientOverlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.inner}>
          <div className={styles.tags}>
            {tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>

          <h1 className={styles.headline}>
            {headline.map((line) => (
              <span key={line} className={styles.headlineLine}>
                {line}
              </span>
            ))}
          </h1>

          <p className={styles.sub}>{t("sub")}</p>

          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.ctaPrimary}>
              {t("ctaProjects")}
            </a>
            <a href="#partnership" className={styles.ctaSecondary}>
              {t("ctaPartner")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}