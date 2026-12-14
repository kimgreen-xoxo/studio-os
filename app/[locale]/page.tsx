import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Process } from "@/components/home/Process";
import { Team } from "@/components/home/Team";
import { Contact } from "@/components/home/Contact";
import styles from "./page.module.css";

// 홈 페이지. 섹션 순서는 기획서 §4를 그대로 따름
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // 이 페이지가 어떤 언어인지 next-intl에 알려줌 (서버에서 번역을 꺼내 쓰려면 필요)
  setRequestLocale(locale);

  return (
    <main className={styles.main}>
      <Hero />
      <SelectedWork />
      <Process />
      {/* 팀원 데이터가 없으면 Team이 아무것도 그리지 않음 */}
      <Team />
      <Contact />
    </main>
  );
}
