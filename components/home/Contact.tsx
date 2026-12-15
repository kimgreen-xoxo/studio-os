// 홈 맨 아래 검정 문의 카드. Start a project / Partnership 두 버튼.

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { CubeObject } from "@/components/Objects";
import styles from "./Contact.module.css";

export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();

  return (
    <section className={styles.card}>
      <div className={styles.text}>
        <h2 className={styles.headline}>{t("headline")}</h2>
        <p className={styles.sub}>{t("sub")}</p>

        <div className={styles.buttons}>
          {/* 흰 버튼 = 기본 행동, 테두리 버튼 = 보조 행동 */}
          <Link href={`/${locale}/contact`} className={styles.primary}>
            {t("startProject")}
          </Link>
          <Link href={`/${locale}/services`} className={styles.secondary}>
            {t("viewServices")}
          </Link>
        </div>
      </div>

      <CubeObject className={styles.cube} />
    </section>
  );
}
