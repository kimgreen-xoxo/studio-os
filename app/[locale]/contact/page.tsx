import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { ArrowUpRight, LayersObject } from "@/components/Objects";
import { site } from "@/data/site";
import styles from "./page.module.css";

// 문의는 카카오톡 채팅 하나로만 받음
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
        {/* 왼쪽 — 제목과 설명. 줄바꿈은 번역 문구에 들어 있음 */}
        <div className={styles.text}>
          <h2 className={styles.cardHeadline}>{t("cardHeadline")}</h2>
          <p className={styles.cardSub}>{t("cardSub")}</p>
        </div>

        {/* 가운데 — 흰 선 오브제 (검정 카드라 currentColor가 흰색이 됨) */}
        <div className={styles.objectBox}>
          <LayersObject className={styles.object} />
        </div>

        {/* 오른쪽 — 카카오톡 버튼 */}
        <div className={styles.action}>
          <a
            href={site.kakaoChat}
            className={styles.kakao}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("kakaoLabel")}
            <ArrowUpRight className={styles.kakaoArrow} />
          </a>
        </div>
      </section>
    </Page>
  );
}
