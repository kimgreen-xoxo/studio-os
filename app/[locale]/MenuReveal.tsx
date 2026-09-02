"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import styles from "./MenuReveal.module.css";

const MENU_ITEMS = [
  { index: "01", key: "services", path: "services" },
  { index: "02", key: "projects", path: "projects" },
  { index: "03", key: "designSystem", path: "design-system" },
  { index: "04", key: "partnership", path: "partnership" },
  { index: "05", key: "contact", path: "contact" },
] as const;

export function MenuReveal() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <>
      {MENU_ITEMS.map((item) => (
        <Link key={item.key} href={`/${locale}/${item.path}`} className={styles.slide}>
          <span className={styles.index}>{item.index}</span>
          <span className={styles.label}>{t(item.key)}</span>
        </Link>
      ))}
    </>
  );
}