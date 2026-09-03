import { setRequestLocale } from "next-intl/server";
import { ScrollMessages } from "./ScrollMessages";


export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <ScrollMessages />
    </main>
  );
}