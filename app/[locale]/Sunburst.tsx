import styles from "./Sunburst.module.css";

// 방사형 선을 몇 개 그릴지, 각도를 자동 계산
const LINE_COUNT = 32;
const LINES = Array.from({ length: LINE_COUNT }, (_, i) => {
  const angle = (i / LINE_COUNT) * 360;
  return angle;
});

export function Sunburst() {
  return (
    <div className={styles.sunburst}>
      <svg viewBox="0 0 200 200" className={styles.svg}>
        {LINES.map((angle) => (
          <line
            key={angle}
            className={styles.line}
            x1="100"
            y1="20"
            x2="100"
            y2="45"
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
      </svg>
    </div>
  );
}