// (03) Team — 팀원 카드.
// data/team.ts가 비어 있으면 이 섹션 자체를 그리지 않음(기획서 규칙).

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/Objects";
import { team } from "@/data/team";
import styles from "./Team.module.css";

// 사진이 없는 팀원에게 쓰는 선 아바타 (사람 어깨와 머리 모양)
function LineAvatar() {
  return (
    <svg
      viewBox="0 0 80 80"
      className={styles.avatar}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <circle cx="40" cy="40" r="38" />
      <circle cx="40" cy="32" r="12" />
      <path d="M18 66 C 24 52, 56 52, 62 66" />
    </svg>
  );
}

export function Team() {
  const t = useTranslations("team");
  const locale = useLocale() as "ko" | "en";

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
          <div key={member.id} className={styles.card}>
            <ArrowUpRight className={styles.arrow} />

            {member.photo ? (
              /* 사진이 있으면 사진, 없으면 선 아바타 */
              // eslint-disable-next-line @next/next/no-img-element
              <img src={member.photo} alt={member.name} className={styles.photo} />
            ) : (
              <LineAvatar />
            )}

            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role[locale]}</p>

            <ul className={styles.tags}>
              {member.tags.map((tag) => (
                <li key={tag.en} className={styles.tag}>
                  {tag[locale]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
