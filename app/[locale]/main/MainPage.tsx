"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import styles from "./MainPage.module.css";

type ServiceItem = {
  key: string;
  index: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  metricSub: string;
};

// 큐브 4개의 다이아몬드 배치 위치 클래스
const POSITIONS = [
  styles.cubePosTop,
  styles.cubePosLeft,
  styles.cubePosRight,
  styles.cubePosBottom,
];

const NAV_KEYS = [
  "services",
  "projects",
  "designSystem",
  "partnership",
  "contact",
];

// 아이소메트릭 큐브 하나 — 윗면/왼쪽면/오른쪽면 색이 달라 입체감이 생김
function IsoCube({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 120 130" className={styles.cubeSvg}>
      <polygon className={styles.faceTop} points="60,8 112,38 60,68 8,38" />
      <polygon className={styles.faceLeft} points="8,38 60,68 60,124 8,94" />
      <polygon className={styles.faceRight} points="60,68 112,38 112,94 60,124" />
      <text x="14" y="86" className={styles.cubeLabel}>
        {label}
      </text>
    </svg>
  );
}

export function MainPage() {
  const t = useTranslations("main");
  const locale = useLocale();
  const services = t.raw("services.items") as ServiceItem[];

  // 기본으로 두 번째(자동화)를 선택해둠
  const [activeIndex, setActiveIndex] = useState(1);
  const active = services[activeIndex];

  return (
    <>
      <header className={styles.header}>
        <Link href={`/${locale}`} className={styles.logo}>
          STUDIO_OS
        </Link>

        <nav className={styles.nav}>
          {NAV_KEYS.map((key, i) => {
            const linkClass =
              i === 0
                ? `${styles.navLink} ${styles.navLinkActive}`
                : styles.navLink;

            return (
              <a key={key} href={`#${key}`} className={linkClass}>
                {t(`nav.${key}`)}
              </a>
            );
          })}
        </nav>
      </header>

      <section id="services" className={styles.services}>
        <p className={styles.eyebrow}>{t("services.eyebrow")}</p>
        <h1 className={styles.headline}>{t("services.headline")}</h1>
        <p className={styles.sub}>{t("services.sub")}</p>

        <div className={styles.cubeStage}>
          {services.map((item, i) => {
            const cubeClass =
              activeIndex === i
                ? `${styles.cubeButton} ${POSITIONS[i]} ${styles.cubeActive}`
                : `${styles.cubeButton} ${POSITIONS[i]}`;

            return (
              <button
                key={item.key}
                type="button"
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className={cubeClass}
                aria-label={item.title}
              >
                <IsoCube label={item.index} />
              </button>
            );
          })}
        </div>

        <div className={styles.detail}>
          <h2 className={styles.detailTitle}>{active.title}</h2>
          <p className={styles.detailDescription}>{active.description}</p>
        </div>

        <div className={styles.indexBar}>
          {services.map((item, i) => {
            const cellClass =
              activeIndex === i
                ? `${styles.indexCell} ${styles.indexCellActive}`
                : styles.indexCell;

            return (
              <button
                key={item.key}
                type="button"
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className={cellClass}
              >
                <div className={styles.indexRule} />
                <div className={styles.indexLabel}>
                  {item.index} {item.label}
                </div>
                <div className={styles.indexMetric}>{item.metric}</div>
                <div className={styles.indexMetricSub}>{item.metricSub}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <h2 className={styles.contactHeadline}>{t("contact.headline")}</h2>
        <p className={styles.contactSub}>{t("contact.sub")}</p>
        <a href={`mailto:${t("contact.email")}`} className={styles.contactCta}>
          {t("contact.cta")}
        </a>
        <span className={styles.contactEmail}>{t("contact.email")}</span>
      </section>
    </>
  );
}