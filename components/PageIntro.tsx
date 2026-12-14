// 하위 페이지(작업·서비스·팀·파트너·문의) 맨 위에 공통으로 들어가는 제목 영역.
// 라벨(고정폭) → 큰 제목 → 보조 설명 순서.

import styles from "./PageIntro.module.css";

export function PageIntro({
  label,
  headline,
  sub,
}: {
  label: string;
  headline: string;
  sub?: string;
}) {
  return (
    <header className={styles.intro}>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.headline}>{headline}</h1>
      {sub ? <p className={styles.sub}>{sub}</p> : null}
    </header>
  );
}
