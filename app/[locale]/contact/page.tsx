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
  const tFooter = await getTranslations("footer");

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      <section className={styles.card}>
        {/* mailto: 주소를 누르면 메일 앱이 열림 */}
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>

        <div className={styles.actions}>
          <a href={`mailto:${site.email}`} className={styles.primary}>
            {t("emailLabel")}
          </a>
          {/* 카카오톡 채팅방으로 바로 연결 */}
          <a
            href={site.kakaoChat}
            className={styles.kakao}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("kakaoLabel")}
          </a>
          <a
            href={site.github}
            className={styles.secondary}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tFooter("github")}
          </a>
        </div>
      </section>
    </Page>
  );
}
