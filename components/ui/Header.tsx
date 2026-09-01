"use client";

import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";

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
    <header className="sticky top-0 z-50 border-b border-[var(--color-line-light)] bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={`/${locale}`} className="text-sm font-semibold tracking-tight">
          STUDIO_OS
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[var(--color-muted-on-light)] md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="transition-colors hover:text-[var(--color-ink)]"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <Link
          href={otherHref}
          className="rounded-full border border-[var(--color-line-light)] px-3 py-1 text-xs text-[var(--color-muted-on-light)] transition-colors hover:border-[var(--color-signal)] hover:text-[var(--color-signal)]"
        >
          {locale === "ko" ? "EN" : "KO"}
        </Link>
      </div>
    </header>
  );
}
