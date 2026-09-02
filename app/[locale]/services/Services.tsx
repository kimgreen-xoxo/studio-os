"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./Services.module.css";

type ServiceItem = {
  key: string;
  title: string;
  description: string;
  proof: string;
};

const SLOTS = [styles.slotTop, styles.slotLeft, styles.slotRight, styles.slotBottom];

function IsoCube({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={styles.cubeSvg}>
      <polygon
        className={styles.cubeFace}
        points="50,15 80,32 50,49 20,32"
      />
      <polygon
        className={styles.cubeFace}
        points="20,32 50,49 50,85 20,68"
      />
      <polygon
        className={styles.cubeFace}
        points="50,49 80,32 80,68 50,85"
      />
    </svg>
  );
}

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{t("title")}</h2>

        <div className={styles.diamond}>
          {items.map((item, index) => (
            <button
              key={item.key}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={
                activeIndex === index
                  ? `${styles.cube} ${SLOTS[index]} ${styles.cubeActive}`
                  : `${styles.cube} ${SLOTS[index]}`
              }
            >
              <IsoCube active={activeIndex === index} />
              <span className={styles.cubeLabel}>{item.title}</span>
            </button>
          ))}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelIndex}>
            {String(activeIndex + 1).padStart(2, "0")}
          </div>
          <div className={styles.panelTitle}>{active.title}</div>
          <p className={styles.panelDescription}>{active.description}</p>
          <p className={styles.panelProof}>{active.proof}</p>
        </div>
      </div>
    </section>
  );
}