"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import styles from "./ScrollMessages.module.css";

// 모든 비주얼 컴포넌트가 공통으로 받는 값: 이 슬라이드의 스크롤 진행률(0~1)
type VisualProps = {
  progress: MotionValue<number>;
};

// 1. 점들이 중앙에서 바깥으로 흩어짐
export function ScatterDots({ progress }: VisualProps) {
  const spread = useTransform(progress, [0, 1], [0, 80]);
  const positions = [
    { dx: 1, dy: 0 },
    { dx: -1, dy: 0.6 },
    { dx: 0.4, dy: -1 },
    { dx: -0.7, dy: -0.7 },
  ];

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      {positions.map((p, i) => (
        <motion.circle
          key={i}
          cx={100}
          cy={100}
          r={6}
          fill="var(--color-line, #c9c2b0)"
          style={{
            x: useTransform(spread, (v) => v * p.dx),
            y: useTransform(spread, (v) => v * p.dy),
          }}
        />
      ))}
    </svg>
  );
}

// 2. 양쪽 막대가 가운데로 모여 틈을 메움
export function GapFill({ progress }: VisualProps) {
  const gap = useTransform(progress, [0, 1], [40, 0]);

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.rect
        y={70}
        width={16}
        height={60}
        fill="var(--color-signal)"
        style={{ x: useTransform(gap, (v) => 100 - v - 16) }}
      />
      <motion.rect
        y={70}
        width={16}
        height={60}
        fill="var(--color-signal)"
        style={{ x: useTransform(gap, (v) => 100 + v) }}
      />
    </svg>
  );
}

// 3. 흐트러진 사각형 4개가 격자로 정렬됨
export function GridAlign({ progress }: VisualProps) {
  const align = useTransform(progress, [0, 1], [0, 1]);
  const cells = [
    { targetX: 70, targetY: 70, fromX: 40, fromY: 30, fromRot: -20 },
    { targetX: 110, targetY: 70, fromX: 150, fromY: 40, fromRot: 15 },
    { targetX: 70, targetY: 110, fromX: 30, fromY: 150, fromRot: 10 },
    { targetX: 110, targetY: 110, fromX: 160, fromY: 160, fromRot: -15 },
  ];

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      {cells.map((c, i) => (
        <motion.rect
          key={i}
          width={20}
          height={20}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={1.5}
          style={{
            x: useTransform(align, [0, 1], [c.fromX, c.targetX]),
            y: useTransform(align, [0, 1], [c.fromY, c.targetY]),
            rotate: useTransform(align, [0, 1], [c.fromRot, 0]),
          }}
        />
      ))}
    </svg>
  );
}

// 4. 점 3개가 선으로 순서대로 연결됨
export function ConnectNodes({ progress }: VisualProps) {
  const pathLength = useTransform(progress, [0.1, 0.9], [0, 1]);

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.path
        d="M 50 130 L 100 70 L 150 130"
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={2}
        style={{ pathLength }}
      />
      {[
        [50, 130],
        [100, 70],
        [150, 130],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={5} fill="var(--color-ink)" />
      ))}
    </svg>
  );
}

// 5. 원 테두리가 점점 색으로 채워짐 (위→아래로 차오르는 느낌)
export function CircleFill({ progress }: VisualProps) {
  const fillHeight = useTransform(progress, [0, 1], [0, 130]);

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <defs>
        <clipPath id="circleClip">
          <circle cx={100} cy={100} r={65} />
        </clipPath>
      </defs>
      <circle
        cx={100}
        cy={100}
        r={65}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth={1.5}
      />
      <motion.rect
        x={35}
        width={130}
        fill="var(--color-signal)"
        clipPath="url(#circleClip)"
        style={{
          y: useTransform(fillHeight, (v) => 165 - v),
          height: fillHeight,
        }}
      />
    </svg>
  );
}

// 6. 원형 프로그레스가 100%까지 채워짐
export function ProgressRing({ progress }: VisualProps) {
  const circumference = 2 * Math.PI * 65;
  const dashOffset = useTransform(
    progress,
    [0, 1],
    [circumference, 0]
  );

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <circle
        cx={100}
        cy={100}
        r={65}
        fill="none"
        stroke="var(--color-line, #c9c2b0)"
        strokeWidth={3}
      />
      <motion.circle
        cx={100}
        cy={100}
        r={65}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={3}
        strokeDasharray={circumference}
        style={{ strokeDashoffset: dashOffset }}
        transform="rotate(-90 100 100)"
      />
    </svg>
  );
}

// 7. 화살표가 맥박처럼 점점 커짐
export function PulseArrow({ progress }: VisualProps) {
  const scale = useTransform(progress, [0, 0.5, 1], [0.8, 1.3, 0.8]);
  const ringScale = useTransform(progress, [0, 1], [0.5, 2]);
  const ringOpacity = useTransform(progress, [0, 1], [0.5, 0]);

  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.circle
        cx={100}
        cy={100}
        r={40}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={1.5}
        style={{ scale: ringScale, opacity: ringOpacity }}
      />
      <motion.path
        d="M100 75v50m0 0l-18-18m18 18l18-18"
        stroke="var(--color-ink)"
        strokeWidth={2.5}
        fill="none"
        style={{ scale }}
      />
    </svg>
  );
}

// 8. 큰 원이 배경에서 부풀어 오름 (마무리 슬라이드)
export function CircleGrow({ progress }: VisualProps) {
  const scale = useTransform(progress, [0, 1], [0.2, 1.6]);

  return (
    <motion.div
      className={styles.visual}
      style={{
        scale,
        borderRadius: "50%",
        background: "var(--color-ink)",
      }}
    />
  );
}