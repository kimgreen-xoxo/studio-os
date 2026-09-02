"use client";

import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { key: "services", path: "services" },
  { key: "projects", path: "projects" },
  { key: "designSystem", path: "design-system" },
  { key: "partnership", path: "partnership" },
  { key: "contact", path: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "ko" ? "en" : "ko";
  const otherHref = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  const isHome = pathname === `/${locale}`;
  if (isHome) return null;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${locale}`} className={styles.logo}>
          STUDIO_OS
        </Link>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={`/${locale}/${item.path}`} className={styles.navLink}>
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <Link href={otherHref} className={styles.localeToggle}>
          {locale === "ko" ? "EN" : "KO"}
        </Link>
      </div>
    </header>
  );
}