import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { Contact } from "@/components/home/Contact";
import { WorkCard } from "@/components/WorkCard";
import {
  ArrowUpRight,
  BlocksObject,
  CirclesObject,
  CubeObject,
  LayersObject,
  ToolIcon,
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

// "이런 일을 합니다" 카드 왼쪽에 들어가는 그림 (data/services.ts의 object 값)
const ITEM_OBJECTS = {
  layers: LayersObject,
  blocks: BlocksObject,
  circles: CirclesObject,
  cube: CubeObject,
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

  // 아직 내용을 안 채운 섹션은 아예 그리지 않음
  const fits = service.fits ?? [];
  const faq = service.faq ?? [];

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
          {service.does.map((item, index) => {
            // 그림이 지정돼 있으면 그걸 쓰고, 없으면 그림 칸을 비움
            const ItemObject = item.object ? ITEM_OBJECTS[item.object] : null;

            return (
              <li key={item.title.en} className={styles.doesCard}>
                {/* 왼쪽 — 선 오브제 */}
                {ItemObject ? (
                  <div className={styles.doesObjectBox}>
                    <ItemObject className={styles.doesObject} />
                  </div>
                ) : null}

                {/* 가운데 — 번호 · 제목 · 설명 · 사례 */}
                <div className={styles.doesBody}>
                  <span className={styles.doesNo}>
                    ({String(index + 1).padStart(2, "0")})
                  </span>
                  <h3 className={styles.doesTitle}>{item.title[lang]}</h3>

                  {/* 설명 · 사례 · 도구는 채워진 것만 보여줌 */}
                  {item.desc ? (
                    <p className={styles.doesDesc}>{item.desc[lang]}</p>
                  ) : null}

                  {item.example ? (
                    <p className={styles.example}>
                      <span className={styles.exampleLabel}>{t("example")}</span>
                      <span>{item.example[lang]}</span>
                    </p>
                  ) : null}
                </div>

                {/* 오른쪽 — 도구 */}
                {item.tools && item.tools.length > 0 ? (
                  <ul className={styles.tools}>
                    {item.tools.map((tool) => (
                      <li key={tool.en} className={styles.tool}>
                        <ToolIcon className={styles.toolIcon} />
                        {tool[lang]}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {/* 사례에 해당하는 작업이 있으면 ↗ 로 연결 */}
                {item.workSlug ? (
                  <Link
                    href={`/${locale}/work/${item.workSlug}`}
                    className={styles.doesLink}
                    aria-label={item.title[lang]}
                  >
                    <ArrowUpRight className={styles.doesArrow} />
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {fits.length > 0 ? (
        <section>
          <h2 className={styles.sectionLabel}>{t("fits")}</h2>
          <ul className={styles.fitsList}>
            {fits.map((item) => (
              <li key={item.en} className={styles.fit}>
                {item[lang]}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h2 className={styles.sectionLabel}>{t("steps")}</h2>
        <ol className={styles.stepGrid}>
          {service.steps.map((step, index) => (
            <li key={step.title.en} className={styles.step}>
              {/* 01, 02 … 두 자리로 맞춘 고정폭 숫자 */}
              <span className={styles.stepNo}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.stepTitle}>{step.title[lang]}</span>
              {step.desc ? (
                <span className={styles.stepDesc}>{step.desc[lang]}</span>
              ) : null}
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

      {faq.length > 0 ? (
        <section>
          <h2 className={styles.sectionLabel}>{t("faq")}</h2>
          <div className={styles.faqList}>
            {faq.map((item) => (
              /* details/summary = 브라우저가 기본으로 제공하는 펼침 기능.
                 따로 자바스크립트를 쓰지 않아도 질문을 누르면 답이 열림 */
              <details key={item.q.en} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  {item.q[lang]}
                  <span className={styles.faqMark} aria-hidden="true" />
                </summary>
                <p className={styles.faqAnswer}>{item.a[lang]}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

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
