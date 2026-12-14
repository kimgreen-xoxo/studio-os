// (01) Selected work — 큰 카드 1 + 작은 카드 3 벤토.
// 데이터는 data/work.ts의 featured(대표) 항목에서 가져옴.

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/Objects";
import { work } from "@/data/work";
import styles from "./SelectedWork.module.css";

export function SelectedWork() {
  const t = useTranslations("work");
  // useLocale()은 문자열을 주는데, 데이터의 { ko, en }에서 꺼내려면 둘 중 하나임을 알려줘야 함
  const locale = useLocale() as "ko" | "en";

  // 대표 작업 중 앞에서 4건만 사용 (시안의 카드 수)
  const items = work.filter((item) => item.featured).slice(0, 4);

  return (
    <section>
      <div className={styles.head}>
        <h2 className={styles.label}>{t("label")}</h2>
        <Link href={`/${locale}/work`} className={styles.viewAll}>
          {t("viewAll")}
          <ArrowUpRight className={styles.viewAllArrow} />
        </Link>
      </div>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <Link
            key={item.slug}
            href={`/${locale}/work/${item.slug}`}
            /* 첫 번째 항목만 큰 카드 */
            className={index === 0 ? `${styles.card} ${styles.big}` : styles.card}
          >
            <ArrowUpRight className={styles.arrow} />

            <div className={styles.body}>
              <h3 className={styles.title}>{item.title[locale]}</h3>
              <p className={styles.summary}>{item.summary[locale]}</p>

              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag.en} className={styles.tag}>
                    {tag[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
