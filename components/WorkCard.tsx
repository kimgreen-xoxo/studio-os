// 작업 사례 카드 한 장. 홈의 Selected work와 /work 목록이 같은 카드를 씀.
// 큰 카드와 작은 카드의 차이는 big 값 하나로만 구분함.

import Link from "next/link";
import { ArrowUpRight } from "@/components/Objects";
import type { Work } from "@/data/work";
import styles from "./WorkCard.module.css";

export function WorkCard({
  item,
  locale,
  big = false,
  className,
}: {
  item: Work;
  locale: "ko" | "en";
  big?: boolean;
  /** 그리드에서 몇 칸을 차지할지 같은 배치용 클래스는 부모가 넘겨줌 */
  className?: string;
}) {
  const classes = [styles.card, big ? styles.big : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Link href={`/${locale}/work/${item.slug}`} className={classes}>
      <ArrowUpRight className={styles.arrow} />

      <div>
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
  );
}
