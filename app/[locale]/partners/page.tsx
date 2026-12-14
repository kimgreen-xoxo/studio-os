import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { Contact } from "@/components/home/Contact";
import styles from "./page.module.css";

const ITEMS = ["cofound", "revshare", "operate"] as const;

// 기술 파트너 제안 페이지
export default async function Partners({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.partners");

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      <section className={styles.grid}>
        {ITEMS.map((key, index) => (
          <article key={key} className={styles.card}>
            <span className={styles.no}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className={styles.title}>{t(`items.${key}.title`)}</h2>
            <p className={styles.desc}>{t(`items.${key}.desc`)}</p>
          </article>
        ))}
      </section>

      <Contact />
    </Page>
  );
}
