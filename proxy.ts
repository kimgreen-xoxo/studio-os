// 모든 요청이 들어올 때, 주소에 맞는 언어(/ko, /en)로 안내해주는 파일
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // api, 정적 파일 요청은 제외하고, 나머지 페이지 요청에만 적용
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};