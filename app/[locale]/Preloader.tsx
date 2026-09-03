"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Preloader.module.css";

// 평소 모양
const GHOST_NORMAL =
  "M 20 55 C 20 25, 80 25, 80 55 L 80 80 C 80 88, 70 88, 65 80 C 60 88, 50 88, 50 80 C 50 88, 40 88, 35 80 C 30 88, 20 88, 20 80 Z";

// 아래쪽이 축 늘어진 "멜팅" 모양 
const GHOST_MELTED =
  "M 20 55 C 20 25, 80 25, 80 55 L 80 90 C 80 100, 70 100, 65 90 C 60 100, 50 100, 50 90 C 50 100, 40 100, 35 90 C 30 100, 20 100, 20 90 Z";

  // 방울 하나를 그리는 컴포넌트. startX = 몸통 아래에서 튀어나오는 x 위치, delay = 다른 방울과 타이밍을 살짝 어긋나게
function Droplet({
  originX,
  originY,
  angle,
  distance,
  delay,
}: {
  originX: number;
  originY: number;
  angle: number; // 도(degree) 단위. 0 = 오른쪽, 90 = 아래, -90 = 위
  distance: number; // 얼마나 멀리 튀어나갈지
  delay: number;
}) {
  // 각도를 라디안으로 바꿔서, 목표 지점의 x/y 좌표를 삼각함수로 계산
  const rad = (angle * Math.PI) / 180;
  const targetX = originX + Math.cos(rad) * distance;
  const targetY = originY + Math.sin(rad) * distance;

  return (
    <motion.circle
      cx={originX}
      cy={originY}
      r={3}
      fill="var(--color-bg)"
      animate={{
        cx: [originX, targetX],
        cy: [originY, targetY],
        opacity: [1, 0],
        r: [3, 1],
      }}
      transition={{
        duration: 0.5,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
    />
  );
}

function GhostIcon() {
const leftBurst = { x: 120, y: 100 };
  const rightBurst = { x: 70, y: 80 };

  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
        <motion.path
          d={GHOST_NORMAL}
          animate={{ d: [GHOST_NORMAL, GHOST_MELTED, GHOST_NORMAL] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
          fill="var(--color-ink)"
        />
        <circle cx="40" cy="55" r="5" fill="var(--color-bg)" />
        <circle cx="62" cy="55" r="5" fill="var(--color-bg)" />
        {/* 왼쪽에서 왼쪽 아래 방향으로 3갈래 */}
        <Droplet originX={leftBurst.x} originY={leftBurst.y} angle={200} distance={18} delay={0} />
        <Droplet originX={leftBurst.x} originY={leftBurst.y} angle={230} distance={14} delay={0.03} />
        <Droplet originX={leftBurst.x} originY={leftBurst.y} angle={170} distance={12} delay={0.06} />

        {/* 오른쪽에서 오른쪽 아래 방향으로 3갈래 (왼쪽과 대칭) */}
        <Droplet originX={rightBurst.x} originY={rightBurst.y} angle={-20} distance={18} delay={0} />
        <Droplet originX={rightBurst.x} originY={rightBurst.y} angle={-50} distance={14} delay={0.03} />
        <Droplet originX={rightBurst.x} originY={rightBurst.y} angle={10} distance={12} delay={0.06} />

    </svg>
  );
}
export function Preloader() {
  const [count, setCount] = useState(1);
  const [phase, setPhase] = useState<"counting" | "reveal">("counting");
  const [showOverlay, setShowOverlay] = useState(true);

  // 1) 로딩 중엔 스크롤 막기 + 숫자 1→100 세기
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const totalDuration = 4500;
    const stepTime = totalDuration / 99;

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase("reveal"); // 카운트 끝나면 로고 보여주는 단계로 전환 (여기서 멈춰있음)
          return 100;
        }
        return prev + 1;
      });
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  // 2) "reveal" 단계에서는 자동으로 안 넘어가고, 사용자가 스크롤/터치/키 입력을
  //    했을 때만 오버레이를 닫음
  useEffect(() => {
    if (phase !== "reveal") return;

    const dismiss = () => {
      setShowOverlay(false);
      document.body.style.overflow = ""; // 스크롤 다시 허용
    };

    const handleWheel = () => dismiss();
    const handleTouchMove = () => dismiss();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) dismiss();
    };

    // { once: true }: 이 이벤트는 딱 한 번만 반응하고 자동으로 리스너 해제
    window.addEventListener("wheel", handleWheel, { once: true });
    window.addEventListener("touchmove", handleTouchMove, { once: true });
    window.addEventListener("keydown", handleKeyDown, { once: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [phase]);

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          className={styles.overlay}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {phase === "counting" && (
            <>
              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <GhostIcon />
              </motion.div>
              <span className={styles.counter}>{count}</span>
            </>
          )}

          {phase === "reveal" && (
            <motion.span
              className={styles.logo}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              STUDIO_OS
            </motion.span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
