import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/ui/Header";
import { Hero } from "./Hero";
import { MenuReveal } from "./MenuReveal";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuReveal />
      </main>
    </>
  );
}