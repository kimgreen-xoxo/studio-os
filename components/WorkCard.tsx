// 작업 사례 카드 한 장. 홈의 Selected work와 /work 목록이 같은 카드를 씀.
// 큰 카드와 작은 카드의 차이는 big 값 하나로만 구분함.

import Link from "next/link";
import Image from "next/image";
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

      {/* 대표 이미지. 없는 작업은 이 영역을 아예 그리지 않아 기존 카드 모양 그대로임 */}
      {item.images?.[0] ? (
        <Image
          src={item.images[0]}
          alt={item.title[locale]}
          width={1600}
          height={1000}
          className={styles.thumb}
          // 화면 폭에 따라 카드 너비가 달라져서, 브라우저가 알맞은 크기를 고르도록 알려줌
          sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 40vw"
        />
      ) : null}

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
