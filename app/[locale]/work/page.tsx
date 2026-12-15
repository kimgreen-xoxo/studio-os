import Link from "next/link";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { WorkCard } from "@/components/WorkCard";
import { work, type Service } from "@/data/work";
import styles from "./page.module.css";

const SERVICES: Service[] = ["design", "development", "marketing"];

// 작업 목록 페이지.
// 주소 뒤에 ?service=design 이 붙으면 그 분야 작업만 보여줌 (홈 히어로 카드에서 연결됨)
export default async function WorkList({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { service } = await searchParams;

  // 서버 컴포넌트에서 번역을 꺼낼 때는 await가 붙는 getTranslations를 씀
  const t = await getTranslations("pages.work");
  const tCards = await getTranslations("hero.cards");
  const lang = locale as "ko" | "en";

  // 목록에 없는 값이 들어오면 필터를 적용하지 않음
  const active = SERVICES.includes(service as Service)
    ? (service as Service)
    : null;

  const filtered = active
    ? work.filter((item) => item.services.includes(active))
    : work;

  const featured = filtered.filter((item) => item.featured);
  const others = filtered.filter((item) => !item.featured);

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      {/* 분야 필터 — 선택된 것만 검정 배경 */}
      <nav className={styles.filters}>
        <Link
          href={`/${locale}/work`}
          className={active === null ? `${styles.filter} ${styles.filterOn}` : styles.filter}
        >
          {t("all")}
        </Link>
        {SERVICES.map((key) => (
          <Link
            key={key}
            href={`/${locale}/work?service=${key}`}
            className={active === key ? `${styles.filter} ${styles.filterOn}` : styles.filter}
          >
            {tCards(`${key}.title`)}
          </Link>
        ))}
      </nav>

      {featured.length > 0 ? (
        <section>
          <h2 className={styles.groupLabel}>{t("featuredLabel")}</h2>
          <div className={styles.grid}>
            {featured.map((item) => (
              <WorkCard key={item.slug} item={item} locale={lang} />
            ))}
          </div>
        </section>
      ) : null}

      {others.length > 0 ? (
        <section>
          <h2 className={styles.groupLabel}>{t("otherLabel")}</h2>
          <div className={styles.grid}>
            {others.map((item) => (
              <WorkCard key={item.slug} item={item} locale={lang} />
            ))}
          </div>
        </section>
      ) : null}
    </Page>
  );
}
