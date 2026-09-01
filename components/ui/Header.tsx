"use client";

import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { key: "services", href: "#services" },
  { key: "projects", href: "#projects" },
  { key: "designSystem", href: "#design-system" },
  { key: "templates", href: "#templates" },
  { key: "partnership", href: "#partnership" },
  { key: "contact", href: "#contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "ko" ? "en" : "ko";
  const otherHref = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${locale}`} className={styles.logo}>
          STUDIO_OS
        </Link>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <a key={item.key} href={item.href} className={styles.navLink}>
              {t(item.key)}
            </a>
          ))}
        </nav>

        <Link href={otherHref} className={styles.localeToggle}>
          {locale === "ko" ? "EN" : "KO"}
        </Link>
      </div>
    </header>
  );
}