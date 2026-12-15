// 모든 페이지 맨 아래에 들어가는 푸터.
// 상호작용이 없어서 "use client" 없이 서버에서 그려짐(그만큼 가벼움).

import { useTranslations } from "next-intl";
import { site } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  const t = useTranslations("footer");

  // 카피라이트 연도는 빌드 시점의 연도를 넣음
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>STUDIO_OS</span>

      <nav className={styles.links}>
        <a href={`mailto:${site.email}`} className={styles.link}>
          {t("email")}
        </a>
        {/* 외부 사이트라 새 탭으로 염. rel은 새 탭 보안을 위한 표준 설정 */}
        <a
          href={site.kakaoChat}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("kakao")}
        </a>
        <a
          href={site.github}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("github")}
        </a>
      </nav>

      <span className={styles.copyright}>{t("copyright", { year })}</span>
    </footer>
  );
}
