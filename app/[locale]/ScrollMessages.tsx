"use client";

import { useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import styles from "./ScrollMessages.module.css";
import {
  ScatterDots,
  GapFill,
  GridAlign,
  ConnectNodes,
  CircleFill,
  BrowserFrame,
  ProgressRing,
  PulseArrow,
  CircleGrow,
} from "./SlideVisuals";

const VISUALS = [
  ScatterDots,
  GapFill,
  GridAlign,
  ConnectNodes,
  CircleFill,
  BrowserFrame,
  ProgressRing,
  PulseArrow,
  CircleGrow,
];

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

  // 이 슬라이드가 화면 중앙쯤에 들어왔는지 감지
  // once: false → 위로 다시 스크롤하면 애니메이션이 초기화됨
  const isInView = useInView(ref, { amount: 0.5, once: false });

  return (
    <div ref={ref} className={styles.spacer}>
      <div className={styles.slide}>
        <Visual active={isInView} />
        <motion.p
          className={styles.text}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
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