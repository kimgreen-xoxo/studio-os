import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

// 유효한 서비스 키 목록
const VALID_SERVICES = ["notion", "automation", "design", "web"];

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ locale: string; service: string }>;
}) {
  const { locale, service } = await params;
  setRequestLocale(locale);

  // 목록에 없는 주소로 들어오면 404
  if (!VALID_SERVICES.includes(service)) {
    notFound();
  }

  return (
    <main style={{ padding: "6rem 2rem", minHeight: "100vh" }}>
      <h1>{service} 포트폴리오 (준비 중)</h1>
    </main>
  );
}