import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { routing } from "@/i18n/routing";
import { work, isFilled, stripTodo } from "@/data/work";
import styles from "./page.module.css";

// 미리 만들어둘 주소 목록을 Next.js에 알려줌 → /ko/work/gym-pt 같은 페이지가 정적으로 생성됨
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    work.map((item) => ({ locale, slug: item.slug })),
  );
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // 목록에 없는 주소로 들어오면 404
  const item = work.find((entry) => entry.slug === slug);
  if (!item) {
    notFound();
  }

  const t = await getTranslations("pages.work");
  const tCase = await getTranslations("work.case");
  const lang = locale as "ko" | "en";

  // 문제 → 설계 → 개발 → 결과 네 단락.
  // 아직 안 채운 칸(TODO)은 걸러내서 방문자에게 보이지 않게 함
  const sections = [
    { key: "problem", body: item.problem },
    { key: "plan", body: item.plan },
    { key: "build", body: item.build },
    { key: "result", body: item.result },
  ]
    .filter((section) => isFilled(section.body, lang))
    .map((section) => ({
      key: section.key,
      body: stripTodo(section.body[lang]),
    }));

  return (
    <Page>
      <header className={styles.intro}>
        <Link href={`/${locale}/work`} className={styles.back}>
          ← {t("back")}
        </Link>

        <h1 className={styles.title}>{item.title[lang]}</h1>
        {isFilled(item.summary, lang) ? (
          <p className={styles.summary}>{stripTodo(item.summary[lang])}</p>
        ) : null}

        <dl className={styles.meta}>
          {isFilled(item.period, lang) ? (
            <div className={styles.metaItem}>
              <dt className={styles.metaKey}>{t("period")}</dt>
              <dd className={styles.metaValue}>{item.period[lang]}</dd>
            </div>
          ) : null}
          <div className={styles.metaItem}>
            <dt className={styles.metaKey}>{t("services")}</dt>
            {/* services는 "design" 같은 영문 키라 첫 글자만 대문자로 바꿔 보여줌 */}
            <dd className={styles.metaValue}>
              {item.services
                .map((name) => name[0].toUpperCase() + name.slice(1))
                .join(" · ")}
            </dd>
          </div>
          {item.tags.length > 0 ? (
            <div className={styles.metaItem}>
              <dt className={styles.metaKey}>{t("tools")}</dt>
              <dd className={styles.metaValue}>
                {item.tags.map((tag) => tag[lang]).join(" · ")}
              </dd>
            </div>
          ) : null}
        </dl>
      </header>

      {/* 작업 화면 이미지. 이미지가 없는 작업은 이 영역을 통째로 건너뜀 */}
      {item.images?.length ? (
        <div className={styles.shots}>
          {item.images.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={`${item.title[lang]} ${index + 1}`}
              width={1600}
              height={1000}
              className={styles.shot}
              // 첫 장은 화면을 열자마자 보이는 자리라 먼저 받아오게 함
              priority={index === 0}
              sizes="(max-width: 1000px) 100vw, 1392px"
            />
          ))}
        </div>
      ) : null}

      <div className={styles.sections}>
        {sections.map((section, index) => (
          <section key={section.key} className={styles.section}>
            <h2 className={styles.sectionHead}>
              <span className={styles.sectionNo}>
                {/* 01, 02 … 두 자리로 맞춤 */}
                {String(index + 1).padStart(2, "0")}
              </span>
              {tCase(section.key)}
            </h2>
            <p className={styles.body}>{section.body}</p>
          </section>
        ))}
      </div>
    </Page>
  );
}
