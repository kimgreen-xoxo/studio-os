// 홈 히어로 벤토 그리드.
// 위: 회색 카드 3개(Design / Development / Marketing)
// 아래: 검정 큰 카드(히어로 문구 + 열린 큐브) + 작은 회색 숫자 카드

import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  BlocksObject,
  CirclesObject,
  CubeObject,
  LayersObject,
} from "@/components/Objects";
import { highlight } from "@/components/highlight";
import styles from "./Hero.module.css";

// 카드 3개의 번역 키와 각각 쓸 오브제를 짝지어 둠
const CARDS = [
  { key: "design", Object: LayersObject },
  { key: "development", Object: BlocksObject },
  { key: "marketing", Object: CirclesObject },
] as const;

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className={styles.grid}>
      {CARDS.map(({ key, Object }) => (
        <div key={key} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.cardTitle}>{t(`cards.${key}.title`)}</h2>
            <ArrowUpRight className={styles.arrow} />
          </div>

          <div className={styles.objectBox}>
            <Object className={styles.object} />
          </div>

          <ul className={styles.tags}>
            {/* t.raw = 번역 값을 가공 없이 그대로 가져옴. 여기선 문자열 배열 */}
            {(t.raw(`cards.${key}.tags`) as string[]).map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className={`${styles.card} ${styles.black}`}>
        <div className={styles.blackText}>
          {/* white-space: pre-line 덕분에 번역 문구의 줄바꿈이 그대로 보임 */}
          <h1 className={styles.headline}>{t("headline")}</h1>
          <p className={styles.sub}>{highlight(t("sub"), styles.subMark)}</p>
        </div>

        <CubeObject className={styles.cube} />
        <ArrowUpRight className={`${styles.arrow} ${styles.blackArrow}`} />
      </div>

      <div className={`${styles.card} ${styles.stat}`}>
        <p className={styles.statText}>
          {highlight(t("stat"), styles.statMark)}
        </p>
      </div>
    </section>
  );
}
