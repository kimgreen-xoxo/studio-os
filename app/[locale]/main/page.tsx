import { setRequestLocale } from "next-intl/server";
import { MainPage } from "./MainPage";

export default async function Main({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <MainPage />;
}