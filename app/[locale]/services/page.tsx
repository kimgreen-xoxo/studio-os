import Link from "next/link";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { Process } from "@/components/home/Process";
import { Contact } from "@/components/home/Contact";
import {
  BlocksObject,
  CirclesObject,
  CubeObject,
  LayersObject,
} from "@/components/Objects";
import styles from "./page.module.css";

// 서비스 3종의 번역 키와 오브제를 짝지어 둠 (홈 히어로와 같은 그림을 씀)
const ITEMS = [
  { key: "design", Object: LayersObject },
  { key: "development", Object: BlocksObject },
  { key: "marketing", Object: CirclesObject },
] as const;

export default async function Services({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.services");
  const tHero = await getTranslations("hero.cards");

  return (
    <Page>
      <PageIntro label={t("label")} headline={t("headline")} sub={t("sub")} />

      <section className={styles.grid}>
        {ITEMS.map(({ key, Object }) => (
          <Link
            key={key}
            href={`/${locale}/services/${key}`}
            className={styles.card}
          >
            <div className={styles.objectBox}>
              <Object className={styles.object} />
            </div>

            <h2 className={styles.title}>{tHero(`${key}.title`)}</h2>
            <p className={styles.desc}>{t(`items.${key}`)}</p>

            <ul className={styles.tags}>
              {(tHero.raw(`${key}.tags`) as string[]).map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </section>

      {/* 세 모듈 아래에 가로로 긴 카드 하나 — 오픈 뒤에도 이어지는 작업 */}
      <section className={styles.ongoing}>
        <div>
          <h2 className={styles.ongoingTitle}>{t("ongoing.title")}</h2>
          <p className={styles.ongoingDesc}>{t("ongoing.desc")}</p>
        </div>
        <CubeObject className={styles.ongoingObject} />
      </section>

      {/* 일하는 방식은 홈과 같은 내용이라 같은 컴포넌트를 재사용함 */}
      <Process />
      <Contact />
    </Page>
  );
}
