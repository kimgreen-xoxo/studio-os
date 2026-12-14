// 작업 사례 카드 한 장. 홈의 Selected work와 /work 목록이 같은 카드를 씀.
// 큰 카드와 작은 카드의 차이는 big 값 하나로만 구분함.

import Link from "next/link";
import { ArrowUpRight } from "@/components/Objects";
import { isFilled, stripTodo, type Work } from "@/data/work";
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
        {/* 업종을 제목 위에 작게 — 요약을 아직 안 쓴 카드도 비어 보이지 않음 */}
        <p className={styles.industry}>{item.industry[locale]}</p>
        <h3 className={styles.title}>{item.title[locale]}</h3>
        {/* 아직 요약을 안 쓴 작업은 설명 줄 자체를 비워 둠 (TODO가 보이지 않도록) */}
        {isFilled(item.summary, locale) ? (
          <p className={styles.summary}>{stripTodo(item.summary[locale])}</p>
        ) : null}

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
