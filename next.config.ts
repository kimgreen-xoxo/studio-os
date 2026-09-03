// Next.js 전체 설정 파일. next-intl 플러그인을 여기 연결해야 언어별 라우팅이 작동함
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);