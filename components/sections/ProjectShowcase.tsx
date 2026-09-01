"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./ProjectShowcase.module.css";

type ProjectItem = {
  key: string;
  title: string;
  summary: string;
  tag: string;
};

const FILTER_KEYS = ["all", "notion", "automation", "design", "web"] as const;

export function ProjectShowcase() {
  const t = useTranslations("projects");
  const items = t.raw("items") as ProjectItem[];
  const filters = t.raw("filters") as Record<string, string>;

  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.tag === activeFilter);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{t("title")}</h2>

        <div className={styles.filterBar}>
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveFilter(key)}
              className={
                activeFilter === key
                  ? `${styles.filterButton} ${styles.filterButtonActive}`
                  : styles.filterButton
              }
            >
              {filters[key]}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <article key={item.key} className={styles.card}>
              <div className={styles.thumbnail}>screenshot placeholder</div>
              <div className={styles.cardBody}>
                <span className={styles.cardTag}>{filters[item.tag]}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardSummary}>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}