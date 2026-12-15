// 홈에서 쓰는 선(line) 오브제 4종.
// 이미지 파일이 아니라 SVG로 직접 그리므로 확대해도 깨지지 않고 색도 CSS로 바꿀 수 있음.
//
// stroke="currentColor" = 선 색을 글자색(color)에서 물려받음.
// 덕분에 검정 카드 안에서는 color: #fff 만 주면 선도 흰색이 됨.
// 선 굵기는 4종 모두 STROKE 상수 하나로 통일함.

const STROKE = 1.5;

type ObjectProps = {
  className?: string;
};

// 모든 오브제가 공통으로 쓰는 svg 속성
const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: STROKE,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/**
 * Design — 겹친 사각 레이어 3장.
 * 아이소메트릭(비스듬히 보는) 각도로 그린 판 3개를 위아래로 띄워 쌓음.
 */
export function LayersObject({ className }: ObjectProps) {
  // 판 한 장의 반너비·반높이·두께
  const halfW = 58;
  const halfH = 26;
  const depth = 8;

  // 판 3장의 중심 y 좌표
  const levels = [40, 98, 156];

  return (
    <svg viewBox="0 0 220 205" className={className} {...svgProps}>
      {levels.map((cy) => (
        <g key={cy}>
          {/* 윗면 (마름모) */}
          <path
            d={`M 110 ${cy - halfH} L ${110 + halfW} ${cy} L 110 ${cy + halfH} L ${110 - halfW} ${cy} Z`}
          />
          {/* 두께 — 앞쪽 두 모서리와 아래 윤곽선 */}
          <path d={`M ${110 - halfW} ${cy} L ${110 - halfW} ${cy + depth}`} />
          <path d={`M ${110 + halfW} ${cy} L ${110 + halfW} ${cy + depth}`} />
          <path d={`M 110 ${cy + halfH} L 110 ${cy + halfH + depth}`} />
          <path
            d={`M ${110 - halfW} ${cy + depth} L 110 ${cy + halfH + depth} L ${110 + halfW} ${cy + depth}`}
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Development — 쌓인 블록(계단형).
 * 바닥 높이는 같고 몸통 높이만 점점 커지는 블록 3개로 계단 모양을 만듦.
 */
export function BlocksObject({ className }: ObjectProps) {
  const halfW = 32; // 블록 반너비
  const halfH = 16; // 윗면 마름모 반높이
  const baseY = 130; // 세 블록이 공통으로 딛는 바닥선

  // [중심 x, 몸통 높이] — 오른쪽으로 갈수록 높아짐
  const blocks: [number, number][] = [
    [58, 26],
    [112, 56],
    [166, 86],
  ];

  return (
    <svg viewBox="0 0 224 190" className={className} {...svgProps}>
      {blocks.map(([cx, h]) => {
        const topY = baseY - h; // 윗면 마름모의 중심 y

        return (
          <g key={cx}>
            {/* 윗면 */}
            <path
              d={`M ${cx} ${topY - halfH} L ${cx + halfW} ${topY} L ${cx} ${topY + halfH} L ${cx - halfW} ${topY} Z`}
            />
            {/* 왼쪽 면 */}
            <path
              d={`M ${cx - halfW} ${topY} L ${cx - halfW} ${baseY} L ${cx} ${baseY + halfH} L ${cx} ${topY + halfH} Z`}
            />
            {/* 오른쪽 면 */}
            <path
              d={`M ${cx + halfW} ${topY} L ${cx + halfW} ${baseY} L ${cx} ${baseY + halfH} L ${cx} ${topY + halfH} Z`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Marketing — 비스듬히 누운 타원이 위아래로 간격을 두고 쌓인 모양.
 * 다른 오브제와 같은 아이소메트릭 각도로 보이도록 세로를 납작하게 눌렀고,
 * 아래로 갈수록 커져 "점점 퍼져 나가는" 느낌을 줌(나선/스프링으로 보이지 않게 간격을 고르게 둠).
 */
export function CirclesObject({ className }: ObjectProps) {
  // [중심 y, 가로 반지름] — 세로 반지름은 가로의 절반(블록 오브제와 같은 아이소메트릭 비율).
  // 아래로 갈수록 타원이 커지므로, 서로 닿지 않도록 간격도 함께 넓혔음
  const rings: [number, number][] = [
    [18, 24],
    [52, 40],
    [102, 56],
    [168, 72],
  ];

  return (
    <svg viewBox="0 0 220 210" className={className} {...svgProps}>
      {rings.map(([cy, rx]) => (
        <ellipse key={cy} cx={110} cy={cy} rx={rx} ry={rx / 2} />
      ))}
    </svg>
  );
}

/**
 * 메인 검정 카드 — 반듯한 열린 큐브.
 * 정육면체를 꼭짓점 쪽에서 본 모양 = 정육각형 + 중심에서 뻗는 모서리 3개.
 */
export function CubeObject({ className }: ObjectProps) {
  const cx = 100;
  const cy = 100;
  const r = 82;

  // 정육각형 꼭짓점 6개를 60도 간격으로 계산 (위쪽 꼭짓점부터 시계 방향)
  const points = [0, 1, 2, 3, 4, 5].map((i) => {
    const angle = (Math.PI / 180) * (90 + i * 60);
    return [cx + r * Math.cos(angle), cy - r * Math.sin(angle)];
  });

  const outline =
    points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") +
    " Z";

  // 중심에서 위·왼쪽아래·오른쪽아래 꼭짓점으로 뻗는 모서리 (index 0, 2, 4)
  const spokes = [0, 2, 4].map((i) => {
    const [x, y] = points[i];
    return `M ${cx} ${cy} L ${x.toFixed(1)} ${y.toFixed(1)}`;
  });

  return (
    <svg viewBox="0 0 200 200" className={className} {...svgProps}>
      <path d={outline} />
      {spokes.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * 카드 오른쪽 위에 들어가는 ↗ 화살표 아이콘.
 * 오브제와 같은 선 굵기를 쓰려고 이 파일에 함께 둠.
 */
export function ArrowUpRight({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...svgProps}>
      <path d="M7 17 L17 7" />
      <path d="M8.5 7 H17 V15.5" />
    </svg>
  );
}

/**
 * 도구 알약 앞에 붙는 작은 선 아이콘.
 * 브랜드 로고 대신 모든 도구에 같은 모양을 써서 선 스타일을 통일함.
 */
export function ToolIcon({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...svgProps}>
      {/* 아이소메트릭 느낌의 작은 마름모 */}
      <path d="M 8 3 L 14 8 L 8 13 L 2 8 Z" />
    </svg>
  );
}
