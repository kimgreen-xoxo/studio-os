// (03) Team — 팀원 카드 요약.
// data/team.ts가 비어 있으면 이 섹션 자체를 그리지 않음(기획서 규칙).
// 자세한 프로필은 /team 페이지에 있고, 카드를 누르면 그쪽으로 이동함.

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/Objects";
import { TeamAvatar } from "@/components/TeamAvatar";
import { team } from "@/data/team";
import styles from "./Team.module.css";

export function Team() {
  const t = useTranslations("team");
  const locale = useLocale();
  const lang = locale as "ko" | "en";

  // 프로필이 한 건도 없으면 아무것도 반환하지 않음 = 화면에 섹션이 안 나옴
  if (team.length === 0) {
    return null;
  }

  return (
    <section>
      <div className={styles.head}>
        <h2 className={styles.label}>{t("label")}</h2>
        <Link href={`/${locale}/team`} className={styles.viewAll}>
          {t("viewAll")}
          <ArrowUpRight className={styles.viewAllArrow} />
        </Link>
      </div>

      <div className={styles.grid}>
        {team.map((member) => (
          <Link
            key={member.id}
            href={`/${locale}/team`}
            className={styles.card}
          >
            <ArrowUpRight className={styles.arrow} />

            <TeamAvatar
              photo={member.photo}
              name={member.name[lang]}
              size={86}
            />

            <h3 className={styles.name}>
              {member.name[lang]}
              {member.nameSub ? (
                <span className={styles.nameSub}>{member.nameSub[lang]}</span>
              ) : null}
            </h3>
            <p className={styles.role}>{member.role[lang]}</p>

            <ul className={styles.tags}>
              {/* 홈에서는 태그를 최대 2개까지만 */}
              {member.tags.slice(0, 2).map((tag) => (
                <li key={tag.en} className={styles.tag}>
                  {tag[lang]}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </section>
  );
}
