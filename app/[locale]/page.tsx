import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/ui/Header";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { DesignSystem } from "@/components/sections/DesignSystem";
import { TemplateStore } from "@/components/sections/TemplateStore";  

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
        <Services />
        <ProjectShowcase />
        <DesignSystem />
        <TemplateStore />
      </main>
    </>
  );
}
