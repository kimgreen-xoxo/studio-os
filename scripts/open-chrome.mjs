// 캡처용 크롬을 켜는 도구
//
//   pnpm capture:chrome
//
// 이렇게 켠 크롬은 9222 포트로 "원격 조종"을 받아들여서, pnpm capture 가 여기에 붙어 화면을 찍음.
// 평소 쓰는 크롬과 섞이지 않도록 전용 프로필 폴더(홈 폴더의 .studio-os-chrome)를 씀.
// 명령어를 package.json 에 직접 적으면 경로의 띄어쓰기("C:\Program Files\...") 때문에
// 윈도우에서 실패해서, Node 로 경로와 옵션을 따로따로 넘겨 실행함.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

// 크롬이 설치될 수 있는 자리들. 앞에서부터 찾아서 처음 있는 것을 씀
const CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  path.join(
    os.homedir(),
    "AppData",
    "Local",
    "Google",
    "Chrome",
    "Application",
    "chrome.exe",
  ),
];

const chromePath = CANDIDATES.find((p) => existsSync(p));

if (!chromePath) {
  console.error(
    [
      "크롬을 찾지 못했습니다. 아래 자리를 확인했습니다:",
      ...CANDIDATES.map((p) => `  ${p}`),
      "",
      "크롬이 다른 곳에 깔려 있다면 scripts/open-chrome.mjs 의 CANDIDATES 에 경로를 추가하세요.",
    ].join("\n"),
  );
  process.exit(1);
}

// 로그인 정보가 쌓이는 전용 프로필. 프로젝트 밖(홈 폴더)이라 깃에 올라갈 일이 없음
const userDataDir = path.join(os.homedir(), ".studio-os-chrome");

const child = spawn(
  chromePath,
  [
    "--remote-debugging-port=9222",
    `--user-data-dir=${userDataDir}`,
    "--window-size=1440,1020",
  ],
  {
    // detached + unref = 이 스크립트가 끝나도 크롬은 계속 켜져 있음
    detached: true,
    stdio: "ignore",
  },
);
child.unref();

console.log(
  [
    "캡처용 크롬을 켰습니다.",
    `  크롬:     ${chromePath}`,
    `  프로필:   ${userDataDir}`,
    "",
    "창에서 노션에 로그인한 뒤 `pnpm capture` 를 실행하세요.",
    "캡처가 끝나면 이 크롬 창은 닫는 것이 좋습니다. (켜져 있는 동안 9222 포트로 조종이 가능해서)",
  ].join("\n"),
);
