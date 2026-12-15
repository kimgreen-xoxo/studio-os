import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/data/site";
import styles from "./page.module.css";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.contact");

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      <section className={styles.card}>
        {/* 문의 수단은 카카오톡 채팅 하나로 통일 */}
        <a
          href={site.kakaoChat}
          className={styles.kakao}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("kakaoLabel")}
        </a>
      </section>
    </Page>
  );
}
