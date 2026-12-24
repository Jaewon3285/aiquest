import React from "react";
import type { Abc, Animal } from "@/data/farmQuiz";

// 손그림 낙서풍 일러스트 (굵은 펜 선 + 단순한 몸 + 무표정 눈 + 땀방울).
// 모든 SVG는 SketchDefs의 #sketch 필터로 선을 살짝 흔들어 손으로 그린 느낌을 냅니다.

const INK = "#1a1a1a";

/** 페이지에 한 번만 렌더링하는 손그림 필터 정의 */
export function SketchDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="sketch">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
    </svg>
  );
}

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label} className="h-full w-full">
      <g
        filter="url(#sketch)"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {children}
      </g>
    </svg>
  );
}

/* ---------- 공통 부품 ---------- */

// 반쯤 감긴 무표정 눈
const SleepyEye = ({ x, y }: { x: number; y: number }) => (
  <>
    <path d={`M${x - 6} ${y} h12`} />
    <circle cx={x} cy={y + 3} r={2.2} fill={INK} stroke="none" />
  </>
);

// 점 눈
const DotEye = ({ x, y, r = 2.8 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill={INK} stroke="none" />
);

// 땀방울
const Sweat = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    d={`M${x} ${y} q${-5 * s} ${9 * s} 0 ${12 * s} q${5 * s} ${-3 * s} 0 ${-12 * s} z`}
    fill="#bfe3f5"
    strokeWidth={2.2}
  />
);

// 돼지 기본형 (머리 중심 cx, cy)
function PigHead({ cx, cy, r = 36, fill = "#f9d6d3" }: { cx: number; cy: number; r?: number; fill?: string }) {
  return (
    <>
      <path d={`M${cx - r * 0.75} ${cy - r * 0.55} l-8 -20 l20 8`} fill={fill} />
      <path d={`M${cx + r * 0.75} ${cy - r * 0.55} l8 -20 l-20 8`} fill={fill} />
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <ellipse cx={cx} cy={cy + r * 0.3} rx={r * 0.38} ry={r * 0.26} fill="#f2b3b0" />
      <ellipse cx={cx - 4} cy={cy + r * 0.3} rx={1.6} ry={3} fill={INK} stroke="none" />
      <ellipse cx={cx + 4} cy={cy + r * 0.3} rx={1.6} ry={3} fill={INK} stroke="none" />
    </>
  );
}

/* ---------- 동물 ---------- */

function Napoleon() {
  return (
    <Frame label="왕관과 망토를 두른 돼지">
      {/* 망토 */}
      <path d="M58 112 Q100 128 142 112 L156 178 Q100 192 44 178 Z" fill="#c9444d" />
      {/* 몸 */}
      <ellipse cx="100" cy="145" rx="38" ry="32" fill="#f9d6d3" />
      <path d="M84 176 v10 M116 176 v10" />
      {/* 가리키는 팔 */}
      <path d="M132 140 L166 122" />
      <circle cx="168" cy="121" r="4" fill="#f9d6d3" />
      <PigHead cx={100} cy={82} />
      <SleepyEye x={87} y={74} />
      <SleepyEye x={113} y={74} />
      {/* 한쪽 눈썹만 올라간 표정 */}
      <path d="M106 63 l14 -4" />
      {/* 왕관 */}
      <path d="M78 50 L82 28 L92 42 L100 24 L108 42 L118 28 L122 50 Z" fill="#f4cf46" />
      {/* 효과선 */}
      <path d="M170 104 l8 -6 M174 114 h10" strokeWidth={2} />
    </Frame>
  );
}

function Snowball() {
  return (
    <Frame label="별을 든 돼지">
      <ellipse cx="96" cy="148" rx="36" ry="30" fill="#fbe3de" />
      <path d="M82 176 v10 M110 176 v10" />
      {/* 들어 올린 팔 + 깃발 */}
      <path d="M124 138 L150 104" />
      <path d="M150 104 L150 40" />
      <path d="M150 42 L186 52 L150 64" fill="#fff6c9" />
      <path d="M166 47 l2 5 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 l5 -1 z" fill="#f4cf46" strokeWidth={1.6} />
      <PigHead cx={92} cy={86} fill="#fbe3de" />
      {/* 반짝이는 눈 */}
      <circle cx="80" cy="80" r="6" fill={INK} stroke="none" />
      <circle cx="104" cy="80" r="6" fill={INK} stroke="none" />
      <circle cx="82" cy="78" r="2" fill="#fff" stroke="none" />
      <circle cx="106" cy="78" r="2" fill="#fff" stroke="none" />
      {/* 입 */}
      <path d="M86 110 q6 5 12 0" />
      {/* 반짝 */}
      <path d="M40 46 v12 M34 52 h12 M52 30 v8 M48 34 h8" strokeWidth={2} />
    </Frame>
  );
}

function Squealer() {
  return (
    <Frame label="확성기를 든 돼지">
      <ellipse cx="78" cy="150" rx="32" ry="28" fill="#f9d6d3" />
      <path d="M66 176 v10 M92 176 v10" />
      <PigHead cx={74} cy={96} r={32} />
      <DotEye x={64} y={88} />
      <DotEye x={84} y={88} />
      {/* 확성기 */}
      <path d="M100 108 L150 84 L150 140 L100 118 Z" fill="#f1efe8" />
      <path d="M96 106 h6 v14 h-6 z" fill="#f4cf46" />
      <path d="M108 126 L104 150" />
      {/* 소리선 */}
      <path d="M160 92 q12 20 0 40" />
      <path d="M172 82 q18 30 0 60" />
      <path d="M184 74 q22 38 0 76" strokeWidth={2} />
    </Frame>
  );
}

function Boxer() {
  return (
    <Frame label="상자를 지고 일하는 말">
      {/* 몸 */}
      <ellipse cx="88" cy="140" rx="52" ry="26" fill="#cf9566" />
      <path d="M50 160 v26 M70 164 v24 M108 164 v24 M128 160 v26" />
      <path d="M38 136 q-14 4 -12 22" />
      {/* 등의 짐 */}
      <rect x="56" y="88" width="50" height="36" fill="#ecd29b" />
      <path d="M56 106 h50 M81 88 v36" strokeWidth={2} />
      {/* 목과 머리 */}
      <path d="M126 128 L146 76" />
      <path d="M112 124 L130 74" />
      <path d="M126 50 Q150 40 166 60 L174 92 Q176 104 162 106 L140 104 Q126 100 124 84 Z" fill="#cf9566" />
      {/* 갈기 */}
      <path d="M124 56 l-8 6 l8 2 l-8 8 l8 1 l-6 8" />
      {/* 귀 */}
      <path d="M134 48 l-2 -14 l10 10" fill="#cf9566" />
      {/* 머리띠 */}
      <path d="M128 64 L170 60" stroke="#c9444d" strokeWidth={5} />
      {/* 결연한 눈 */}
      <path d="M146 72 l10 -2" />
      <DotEye x={152} y={78} />
      <ellipse cx="166" cy="98" rx="2" ry="3" fill={INK} stroke="none" />
      {/* 땀 */}
      <Sweat x={182} y={56} />
      <Sweat x={112} y={52} s={0.8} />
    </Frame>
  );
}

function Benjamin() {
  return (
    <Frame label="무표정하게 앉아 있는 당나귀">
      {/* 앉은 몸 */}
      <path d="M58 186 Q50 128 96 120 Q142 128 136 186 Z" fill="#b8b8c2" />
      <path d="M76 186 v-14 M118 186 v-14" />
      {/* 머리 */}
      <path d="M70 70 Q74 48 98 48 Q124 48 126 72 L130 104 Q130 120 98 120 Q66 120 66 104 Z" fill="#b8b8c2" />
      <ellipse cx="98" cy="106" rx="22" ry="12" fill="#d9d9df" />
      <path d="M92 106 h2 M102 106 h2" strokeWidth={3.4} />
      {/* 긴 귀 */}
      <path d="M78 56 Q62 14 72 8 Q86 18 88 50" fill="#b8b8c2" />
      <path d="M110 50 Q118 14 132 10 Q138 22 120 58" fill="#b8b8c2" />
      {/* 반쯤 감긴 눈 */}
      <SleepyEye x={84} y={80} />
      <SleepyEye x={112} y={80} />
      {/* 말풍선 ... */}
      <path d="M140 46 Q140 26 166 26 Q192 26 192 46 Q192 64 166 64 Q156 64 150 62 L138 70 L144 58 Q140 52 140 46 Z" fill="#fff" strokeWidth={2.4} />
      <circle cx="156" cy="46" r="2.4" fill={INK} stroke="none" />
      <circle cx="166" cy="46" r="2.4" fill={INK} stroke="none" />
      <circle cx="176" cy="46" r="2.4" fill={INK} stroke="none" />
    </Frame>
  );
}

function SheepBody({ x, y, s = 1, front = false }: { x: number; y: number; s?: number; front?: boolean }) {
  const puffs = [
    [-22, 0], [0, -10], [22, 0], [-14, 16], [14, 16], [0, 8],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 26 v14 M16 26 v14" />
      {puffs.map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r={18} fill="#fffdf6" />
      ))}
      <ellipse cx={front ? 30 : 28} cy={-6} rx={12} ry={15} fill="#3a3a3a" />
      <circle cx={front ? 27 : 25} cy={-9} r={2.4} fill="#fff" stroke="none" />
      <circle cx={front ? 35 : 33} cy={-9} r={2.4} fill="#fff" stroke="none" />
    </g>
  );
}

function Sheep() {
  return (
    <Frame label="나란히 선 양떼">
      <SheepBody x={58} y={84} s={0.62} />
      <SheepBody x={136} y={84} s={0.62} />
      <SheepBody x={92} y={138} s={1} front />
      {/* 음메~ */}
      <path d="M150 140 q8 -6 16 0 q8 6 16 0" strokeWidth={2.2} />
      <path d="M156 156 q8 -6 16 0" strokeWidth={2.2} />
    </Frame>
  );
}

/* ---------- ABC / 나침반 ---------- */

function Flame() {
  return (
    <Frame label="불꽃">
      <path
        d="M100 186 Q46 180 52 126 Q58 92 84 70 Q80 96 96 104 Q90 66 116 30 Q118 70 138 92 Q160 118 150 152 Q140 184 100 186 Z"
        fill="#f39b4a"
      />
      <path d="M100 178 Q74 174 78 146 Q82 128 96 118 Q98 136 110 140 Q126 150 122 164 Q118 178 100 178 Z" fill="#f7d35a" />
      <DotEye x={92} y={150} />
      <DotEye x={110} y={150} />
    </Frame>
  );
}

function Coin() {
  return (
    <Frame label="동전">
      <ellipse cx="100" cy="112" rx="58" ry="62" fill="#f4cf46" />
      <ellipse cx="100" cy="112" rx="44" ry="48" />
      <SleepyEye x={84} y={104} />
      <SleepyEye x={116} y={104} />
      <path d="M92 130 h16" />
      <Sweat x={150} y={60} />
      <path d="M40 60 l6 6 M36 74 h8" strokeWidth={2} />
    </Frame>
  );
}

function Scale() {
  return (
    <Frame label="양쪽이 균형 잡힌 저울">
      <path d="M100 40 V176 M70 180 h60" />
      <circle cx="100" cy="36" r="6" fill="#f4cf46" />
      <path d="M40 66 H160" />
      <path d="M40 66 L22 116 M40 66 L58 116 M160 66 L142 116 M160 66 L178 116" strokeWidth={2} />
      <path d="M18 116 Q40 136 62 116 Z" fill="#f1efe8" />
      <path d="M138 116 Q160 136 182 116 Z" fill="#f1efe8" />
      {/* 왼쪽: 불꽃(가치) / 오른쪽: 동전(이익) */}
      <path d="M40 112 Q30 110 32 100 Q36 92 40 84 Q44 94 48 100 Q50 110 40 112 Z" fill="#f39b4a" strokeWidth={2} />
      <ellipse cx="160" cy="106" rx="10" ry="8" fill="#f4cf46" strokeWidth={2} />
      <DotEye x={94} y={60} r={2.4} />
      <DotEye x={106} y={60} r={2.4} />
    </Frame>
  );
}

function CompassSvg() {
  return (
    <Frame label="나침반">
      <circle cx="100" cy="104" r="64" fill="#f1efe8" />
      <circle cx="100" cy="104" r="52" />
      <path d="M100 52 L112 104 L100 156 L88 104 Z" fill="#fff" />
      <path d="M100 52 L112 104 L88 104 Z" fill="#c9444d" />
      <circle cx="100" cy="104" r="5" fill={INK} stroke="none" />
      <path d="M100 30 v10 M88 26 h24" />
      <text x="96" y="48" fontSize="10" fill={INK} stroke="none">N</text>
    </Frame>
  );
}

function AnimalSvg({ animal }: { animal: Animal }) {
  switch (animal) {
    case "napoleon":
      return <Napoleon />;
    case "snowball":
      return <Snowball />;
    case "squealer":
      return <Squealer />;
    case "boxer":
      return <Boxer />;
    case "benjamin":
      return <Benjamin />;
    case "sheep":
      return <Sheep />;
  }
}

function AbcSvg({ abc }: { abc: Abc }) {
  if (abc === "A") return <Flame />;
  if (abc === "B") return <Coin />;
  return <Scale />;
}

/* ---------- 외부 그림 파일 우선, 없으면 SVG ---------- */
// public/farm/ 에 아래 이름의 PNG를 넣으면 자동으로 그 그림을 씁니다.
//   napoleon.png snowball.png squealer.png boxer.png benjamin.png sheep.png
//   abc-a.png abc-b.png abc-c.png compass.png

function ImageOr({ name, alt, fallback }: { name: string; alt: string; fallback: React.ReactNode }) {
  const [failed, setFailed] = React.useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={`${import.meta.env.BASE_URL}farm/${name}.png`}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-contain"
      draggable={false}
    />
  );
}

export function AnimalArt({ animal }: { animal: Animal }) {
  return <ImageOr name={animal} alt={animal} fallback={<AnimalSvg animal={animal} />} />;
}

export function AbcArt({ abc }: { abc: Abc }) {
  return <ImageOr name={`abc-${abc.toLowerCase()}`} alt={`${abc}형`} fallback={<AbcSvg abc={abc} />} />;
}

export function CompassArt() {
  return <ImageOr name="compass" alt="나침반" fallback={<CompassSvg />} />;
}
