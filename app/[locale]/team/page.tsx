import { setRequestLocale, getTranslations } from "next-intl/server";
import { Page } from "@/components/Page";
import { PageIntro } from "@/components/PageIntro";
import { Contact } from "@/components/home/Contact";
import { TeamAvatar } from "@/components/TeamAvatar";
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
  const lang = locale as "ko" | "en";

  return (
    <Page>
      <PageIntro label={tNav("team")} headline={t("headline")} sub={t("sub")} />

      {/* 프로필이 있으면 카드로, 없으면 안내 문구만 */}
      {team.length > 0 ? (
        <div className={styles.grid}>
          {team.map((member) => (
            <article key={member.id} className={styles.card}>
              {/* 위 — 사진 · 역할 · 이름 · 한 줄 소개, 오른쪽 위 태그 */}
              <header className={styles.top}>
                <TeamAvatar
                  photo={member.photo}
                  name={member.name[lang]}
                  size={96}
                />

                <div className={styles.topText}>
                  <p className={styles.role}>{member.role[lang]}</p>
                  <h2 className={styles.name}>
                    {member.name[lang]}
                    {/* 다른 표기가 있으면 이름 옆에 작게 */}
                    {member.nameSub ? (
                      <span className={styles.nameSub}>
                        {member.nameSub[lang]}
                      </span>
                    ) : null}
                  </h2>
                  <p className={styles.intro}>{member.intro[lang]}</p>
                </div>

                <ul className={styles.tags}>
                  {member.tags.map((tag) => (
                    <li key={tag.en} className={styles.tag}>
                      {tag[lang]}
                    </li>
                  ))}
                </ul>
              </header>

              {/* 가운데 — 왼쪽 프로필 / 오른쪽 한 줄 페르소나 */}
              <div className={styles.middle}>
                <dl className={styles.profile}>
                  <div className={styles.profileRow}>
                    <dt className={styles.profileKey}>{t("career")}</dt>
                    <dd className={styles.profileValue}>{member.career[lang]}</dd>
                  </div>
                  <div className={styles.profileRow}>
                    <dt className={styles.profileKey}>{t("position")}</dt>
                    <dd className={styles.profileValue}>
                      {member.position[lang]}
                    </dd>
                  </div>
                  <div className={styles.profileRow}>
                    <dt className={styles.profileKey}>{t("focus")}</dt>
                    <dd className={styles.profileValue}>{member.focus[lang]}</dd>
                  </div>
                </dl>

                <blockquote className={styles.quote}>
                  {member.quote[lang]}
                </blockquote>
              </div>

              {/* 아래 — 주요 이력 */}
              <div className={styles.block}>
                <h3 className={styles.blockLabel}>{t("history")}</h3>
                <ul className={styles.history}>
                  {member.history.map((item) => (
                    <li key={item.en} className={styles.historyItem}>
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 맨 아래 — 보유 스킬 */}
              <div className={styles.block}>
                <h3 className={styles.blockLabel}>{t("skills")}</h3>
                <ul className={styles.skills}>
                  {member.skills.map((skill) => (
                    <li key={skill} className={styles.skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>{t("empty")}</p>
      )}

      <Contact />
    </Page>
  );
}
