import { setRequestLocale } from "next-intl/server";

// 홈 페이지. 6단계에서 벤토 그리드 섹션들로 채울 예정이라 지금은 자리만 잡아둠
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // 이 페이지가 어떤 언어인지 next-intl에 알려줌 (서버에서 번역을 꺼내 쓰려면 필요)
  setRequestLocale(locale);

  return <main>STUDIO_OS</main>;
}
