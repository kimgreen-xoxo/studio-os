"use client";

import { motion } from "framer-motion";
import styles from "./ScrollMessages.module.css";

// 모든 비주얼이 공통으로 받는 값: 이 슬라이드가 지금 화면에 보이는지
type VisualProps = {
  active: boolean;
};

// 애니메이션 공통 설정
const EASE = { duration: 0.8, ease: "easeOut" } as const;

// 1. 점들이 중앙에서 바깥으로 흩어짐
export function ScatterDots({ active }: VisualProps) {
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
          initial={{ x: 0, y: 0 }}
          animate={active ? { x: p.dx * 60, y: p.dy * 60 } : { x: 0, y: 0 }}
          transition={{ ...EASE, delay: i * 0.08 }}
        />
      ))}
    </svg>
  );
}

// 2. 양쪽 막대가 가운데로 모여 틈을 메움
export function GapFill({ active }: VisualProps) {
  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.rect
        y={70}
        width={16}
        height={60}
        fill="var(--color-signal)"
        initial={{ x: 44 }}
        animate={{ x: active ? 84 : 44 }}
        transition={EASE}
      />
      <motion.rect
        y={70}
        width={16}
        height={60}
        fill="var(--color-signal)"
        initial={{ x: 140 }}
        animate={{ x: active ? 100 : 140 }}
        transition={EASE}
      />
    </svg>
  );
}

// 3. 흐트러진 사각형 4개가 격자로 정렬됨
export function GridAlign({ active }: VisualProps) {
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
          initial={{ x: c.fromX, y: c.fromY, rotate: c.fromRot }}
          animate={
            active
              ? { x: c.targetX, y: c.targetY, rotate: 0 }
              : { x: c.fromX, y: c.fromY, rotate: c.fromRot }
          }
          transition={{ ...EASE, delay: i * 0.08 }}
        />
      ))}
    </svg>
  );
}

// 4. 점 3개가 선으로 순서대로 연결됨
export function ConnectNodes({ active }: VisualProps) {
  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.path
        d="M 50 130 L 100 70 L 150 130"
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
      {[
        [50, 130],
        [100, 70],
        [150, 130],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={5}
          fill="var(--color-ink)"
          initial={{ scale: 0 }}
          animate={{ scale: active ? 1 : 0 }}
          transition={{ duration: 0.4, delay: i * 0.25 }}
        />
      ))}
    </svg>
  );
}

// 5. 원 테두리가 아래에서 위로 색으로 차오름
export function CircleFill({ active }: VisualProps) {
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
        initial={{ y: 165, height: 0 }}
        animate={active ? { y: 35, height: 130 } : { y: 165, height: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </svg>
  );
}

// 6. 브라우저 창이 위에서부터 그려지듯 나타남
export function BrowserFrame({ active }: VisualProps) {
  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        <rect
          x={50}
          y={55}
          width={100}
          height={12}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={1.5}
        />
        <circle cx={57} cy={61} r={2} fill="var(--color-signal)" />
        <circle cx={64} cy={61} r={2} fill="var(--color-ink)" />
      </motion.g>

      <motion.rect
        x={50}
        y={67}
        width={100}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth={1.5}
        initial={{ height: 0 }}
        animate={{ height: active ? 90 : 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      />
    </svg>
  );
}

// 7. 원형 프로그레스가 100%까지 채워짐
export function ProgressRing({ active }: VisualProps) {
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
        transform="rotate(-90 100 100)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}

// 8. 화살표가 맥박처럼 반복해서 움직임
export function PulseArrow({ active }: VisualProps) {
  return (
    <svg viewBox="0 0 200 200" className={styles.visual}>
      <motion.circle
        cx={100}
        cy={100}
        r={40}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={1.5}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={
          active
            ? { scale: [0.5, 2], opacity: [0.5, 0] }
            : { scale: 0.5, opacity: 0 }
        }
        transition={{ duration: 1.8, repeat: active ? Infinity : 0, ease: "easeOut" }}
      />
      <motion.path
        d="M100 75v50m0 0l-18-18m18 18l18-18"
        stroke="var(--color-ink)"
        strokeWidth={2.5}
        fill="none"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        transition={EASE}
      />
    </svg>
  );
}

// 9. 큰 원이 부풀어 오름 (마무리)
export function CircleGrow({ active }: VisualProps) {
  return (
    <motion.div
      className={styles.visual}
      style={{ borderRadius: "50%", background: "var(--color-ink)" }}
      initial={{ scale: 0.2 }}
      animate={{ scale: active ? 1.4 : 0.2 }}
      transition={{ duration: 1, ease: "easeOut" }}
    />
  );
}9