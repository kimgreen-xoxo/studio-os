// (01) Selected work — 큰 카드 1 + 작은 카드 3 벤토.
// 카드 자체는 /work 목록과 같은 WorkCard를 쓰고, 여기서는 배치(몇 칸을 차지할지)만 정함.

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/Objects";
import { WorkCard } from "@/components/WorkCard";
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
          <WorkCard
            key={item.slug}
            item={item}
            locale={locale}
            /* 첫 번째는 두 줄을 차지하는 큰 카드, 마지막은 두 칸을 차지해 좌우 높이를 맞춤 */
            big={index === 0}
            className={
              index === 0
                ? styles.spanRows
                : index === 3
                  ? styles.spanCols
                  : undefined
            }
          />
        ))}
      </div>
    </section>
  );
}
