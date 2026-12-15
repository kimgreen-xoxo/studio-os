import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { Contact } from "@/components/home/Contact";
import { WorkCard } from "@/components/WorkCard";
import {
  BlocksObject,
  CirclesObject,
  LayersObject,
} from "@/components/Objects";
import { routing } from "@/i18n/routing";
import { services } from "@/data/services";
import { work } from "@/data/work";
import styles from "./page.module.css";

// 서비스별로 쓸 오브제. 홈 히어로 카드와 같은 그림을 씀
const OBJECTS = {
  design: LayersObject,
  development: BlocksObject,
  marketing: CirclesObject,
};

// 미리 만들어둘 주소 목록 → /ko/services/design 같은 페이지가 정적으로 생성됨
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // 목록에 없는 주소로 들어오면 404
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    notFound();
  }

  const t = await getTranslations("pages.serviceDetail");
  const tCards = await getTranslations(`hero.cards.${service.slug}`);
  const lang = locale as "ko" | "en";

  const Object = OBJECTS[service.slug];

  // 이 분야가 들어간 작업만 추려서 아래에 카드로 보여줌
  const related = work.filter((item) => item.services.includes(service.slug));

  return (
    <Page>
      <header className={styles.intro}>
        <div className={styles.introText}>
          <Link href={`/${locale}/services`} className={styles.back}>
            ← {t("back")}
          </Link>

          <h1 className={styles.title}>{tCards("title")}</h1>
          <p className={styles.desc}>{tCards("desc")}</p>

          <ul className={styles.tags}>
            {(tCards.raw("tags") as string[]).map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <Object className={styles.object} />
      </header>

      <section>
        <h2 className={styles.sectionLabel}>{t("does")}</h2>
        <ul className={styles.doesList}>
          {service.does.map((item) => (
            <li key={item.en} className={styles.doesItem}>
              {item[lang]}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={styles.sectionLabel}>{t("steps")}</h2>
        <ol className={styles.stepGrid}>
          {service.steps.map((step, index) => (
            <li key={step.en} className={styles.step}>
              {/* 01, 02 … 두 자리로 맞춘 고정폭 숫자 */}
              <span className={styles.stepNo}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.stepTitle}>{step[lang]}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className={styles.sectionLabel}>{t("deliverables")}</h2>
        <ul className={styles.deliverables}>
          {service.deliverables.map((item) => (
            <li key={item.en} className={styles.deliverable}>
              {item[lang]}
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 ? (
        <section>
          <h2 className={styles.sectionLabel}>{t("related")}</h2>
          <div className={styles.workGrid}>
            {related.map((item) => (
              <WorkCard key={item.slug} item={item} locale={lang} />
            ))}
          </div>
        </section>
      ) : null}

      <Contact />
    </Page>
  );
}
