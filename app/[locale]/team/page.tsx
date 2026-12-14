import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { Team } from "@/components/home/Team";
import { Contact } from "@/components/home/Contact";
import { team } from "@/data/team";
import styles from "./page.module.css";

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.team");
  const tNav = await getTranslations("nav");

  return (
    <Page>
      <PageIntro
        label={tNav("team")}
        headline={t("headline")}
        sub={t("sub")}
      />

      {/* 프로필이 있으면 홈과 같은 팀 카드를, 없으면 안내 문구만 보여줌 */}
      {team.length > 0 ? <Team /> : <p className={styles.empty}>{t("empty")}</p>}

      <Contact />
    </Page>
  );
}
