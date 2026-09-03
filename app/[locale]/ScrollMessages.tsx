"use client";

import { useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, useScroll } from "framer-motion";
import Link from "next/link";
import styles from "./ScrollMessages.module.css";
import {
  ScatterDots,
  GapFill,
  GridAlign,
  ConnectNodes,
  CircleFill,
  ProgressRing,
  PulseArrow,
  CircleGrow,
} from "./SlideVisuals";

// 순서대로 각 슬라이드에 배정할 비주얼 컴포넌트 목록
const VISUALS = [
  ScatterDots,
  GapFill,
  GridAlign,
  ConnectNodes,
  CircleFill,
  ProgressRing,
  PulseArrow,
  CircleGrow,
];

// "**단어**"로 감싼 부분을 찾아서, 파란 <span>으로 감싸 배열로 반환
function renderWithHighlight(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const word = part.slice(2, -2);
      return (
        <span key={i} className={styles.highlight}>
          {word}
        </span>
      );
    }
    return part;
  });
}

function MessageSlide({
  text,
  Visual,
}: {
  text: string;
  Visual: (typeof VISUALS)[number];
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className={styles.spacer}>
      <div className={styles.slide}>
        <Visual progress={scrollYProgress} />
        <motion.p className={styles.text}>
          {renderWithHighlight(text)}
        </motion.p>
      </div>
    </div>
  );
}

export function ScrollMessages() {
  const t = useTranslations("landing");
  const locale = useLocale();
  const messages = t.raw("messages") as string[];

  return (
    <>
      {messages.map((msg, index) => (
        <MessageSlide key={index} text={msg} Visual={VISUALS[index]} />
      ))}

      <div className={styles.arrowWrap}>
        <Link href={`/${locale}/main`} aria-label="메인으로 이동">
          <svg
            className={styles.arrow}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
          </svg>
        </Link>
      </div>
    </>
  );
}