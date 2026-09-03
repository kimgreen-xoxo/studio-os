// 현재 요청의 언어를 판단하고, 그 언어의 번역 파일(messages/ko.json 등)을 불러오는 파일
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  // 요청된 언어가 지원 목록(ko, en)에 있으면 그대로 쓰고,
  // 없으면 기본 언어(ko)로 대체
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});