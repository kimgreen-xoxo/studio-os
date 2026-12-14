// 모든 페이지 위에 떠 있는 알약(pill) 모양 상단 메뉴.
// "use client" = 브라우저에서 동작하는 컴포넌트라는 표시.
// 현재 주소를 읽어 언어만 바꾼 주소를 만들어야 해서 필요함(usePathname은 브라우저 기능).
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import styles from "./Header.module.css";

// 가운데 메뉴 목록. key는 번역 키, path는 실제 주소 조각
const MENU = [
  { key: "work", path: "work" },
  { key: "services", path: "services" },
  { key: "team", path: "team" },
  { key: "partners", path: "partners" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname(); // 예: "/ko/work"

  // 지금 언어의 반대쪽 언어
  const other = locale === "ko" ? "en" : "ko";

  // 주소 맨 앞의 /ko 또는 /en 만 반대 언어로 바꿈 → 보던 페이지를 유지한 채 언어만 전환
  const switchedPath = pathname.replace(/^\/(ko|en)/, `/${other}`);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href={`/${locale}`} className={styles.logo}>
          STUDIO_OS
        </Link>

        <nav className={styles.nav}>
          <div className={styles.menu}>
            {MENU.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}/${item.path}`}
                className={styles.link}
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          <span className={styles.divider} />

          {/* 언어 전환 — 현재 언어는 검정, 반대쪽은 회색 */}
          <span className={styles.locale}>
            <span className={styles.localeActive}>{locale.toUpperCase()}</span>
            <span className={styles.localeSlash}>/</span>
            <Link href={switchedPath} className={styles.localeIdle}>
              {other.toUpperCase()}
            </Link>
          </span>

          <Link href={`/${locale}/contact`} className={styles.contact}>
            {t("contact")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
