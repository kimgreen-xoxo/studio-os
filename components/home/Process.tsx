// (02) Process — Consult · Plan · Design · Build · Grow 카드 5개.
// 기획서 규칙에 따라 너비를 똑같이 두고 ↗ 화살표는 넣지 않음.

import { useTranslations } from "next-intl";
import styles from "./Process.module.css";

const STEPS = ["consult", "plan", "design", "build", "grow"] as const;

export function Process() {
  const t = useTranslations("process");

  return (
    <section>
      <h2 className={styles.label}>{t("label")}</h2>

      <div className={styles.grid}>
        {STEPS.map((step) => (
          <div key={step} className={styles.card}>
            <span className={styles.no}>{t(`steps.${step}.no`)}</span>
            <h3 className={styles.title}>{t(`steps.${step}.title`)}</h3>
            <p className={styles.desc}>{t(`steps.${step}.desc`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
