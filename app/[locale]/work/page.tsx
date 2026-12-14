import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { WorkCard } from "@/components/WorkCard";
import { work } from "@/data/work";
import styles from "./page.module.css";

// 작업 목록 페이지. 대표 작업과 그 밖의 작업을 나눠서 보여줌
export default async function WorkList({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // 서버 컴포넌트에서 번역을 꺼낼 때는 await가 붙는 getTranslations를 씀
  const t = await getTranslations("pages.work");
  const lang = locale as "ko" | "en";

  const featured = work.filter((item) => item.featured);
  const others = work.filter((item) => !item.featured);

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      <section>
        <h2 className={styles.groupLabel}>{t("featuredLabel")}</h2>
        <div className={styles.grid}>
          {featured.map((item) => (
            <WorkCard key={item.slug} item={item} locale={lang} />
          ))}
        </div>
      </section>

      <section>
        <h2 className={styles.groupLabel}>{t("otherLabel")}</h2>
        <div className={styles.grid}>
          {others.map((item) => (
            <WorkCard key={item.slug} item={item} locale={lang} />
          ))}
        </div>
      </section>
    </Page>
  );
}
