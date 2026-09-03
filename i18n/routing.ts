// next-intl이 지원할 언어 목록과 기본 설정을 정의하는 파일
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ko", "en"], 
  defaultLocale: "ko", 
  localePrefix: "always", 
});