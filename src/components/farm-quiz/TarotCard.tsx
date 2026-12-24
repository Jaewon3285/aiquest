import React, { useState } from "react";
import { motion } from "framer-motion";

export interface TarotFace {
  numeral: string;
  arcana: string;
  art: React.ReactNode; // 앞면 메인 일러스트
  name: string;
  species?: string; // 동물 종류 (이름 아래 표시)
  tagline: string;
  keywords: string[];
  badges?: { icon: React.ReactNode; text: string }[]; // 앞면 하단 보조 특징 (ABC, 성향 지표 등)
  sections: { title: string; text: string }[]; // 뒷면 자세한 내용
}

interface Props {
  face: TarotFace;
  label?: string;
  highlighted?: boolean;
  size?: "md" | "lg";
}

export default function TarotCard({ face, label, highlighted, size = "md" }: Props) {
  const [flipped, setFlipped] = useState(false);
  const lg = size === "lg";

  return (
    <div className={`w-full mx-auto [perspective:1400px] ${lg ? "max-w-[22rem]" : "max-w-[17rem]"}`}>
      {label && (
        <p className="mb-2 text-center text-xs tracking-widest text-stone-500">{label}</p>
      )}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={`${face.name} 카드 ${flipped ? "앞면 보기" : "자세히 보기"}`}
        className={`relative block w-full text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 ${
          lg ? "h-[34rem]" : "h-[27rem]"
        }`}
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* 앞면 */}
          <Paper highlighted={highlighted} className="[backface-visibility:hidden]">
            <div className="flex h-full flex-col items-center text-center">
              <div className="w-full flex justify-between font-serif text-sm text-stone-700">
                <span>{face.numeral}</span>
                <span className="text-xs tracking-wider">{face.arcana}</span>
                <span>{face.numeral}</span>
              </div>
              <div className={`mt-2 w-full ${lg ? "h-64" : "h-48"}`}>
                {face.art}
              </div>
              <h3 className={`font-bold text-stone-900 ${lg ? "text-2xl" : "text-xl"}`}>{face.name}</h3>
              {face.species && (
                <p className="mt-0.5 text-xs tracking-wider text-stone-500">{face.species}</p>
              )}
              <p className="mt-1 text-sm text-stone-600">{face.tagline}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {face.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-full border-[1.5px] border-stone-800 px-2 py-0.5 text-[11px] text-stone-800"
                  >
                    #{k}
                  </span>
                ))}
              </div>
              {face.badges && (
                <div className="mt-3 w-full grid grid-cols-2 gap-2">
                  {face.badges.map((b) => (
                    <div
                      key={b.text}
                      className="flex items-center gap-1.5 rounded-md border-[1.5px] border-dashed border-stone-700 px-2 py-1 text-[11px] leading-tight text-stone-800"
                    >
                      <span className="h-8 w-8 shrink-0">{b.icon}</span>
                      <span className="text-left">{b.text}</span>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-auto pt-2 text-[10px] text-stone-400">눌러서 뒤집기</p>
            </div>
          </Paper>

          {/* 뒷면 */}
          <Paper
            highlighted={highlighted}
            className="[backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <div className="flex h-full flex-col">
              <div className="mb-2 flex items-center justify-center gap-2">
                <span className="h-10 w-10">{face.art}</span>
                <span className="font-bold text-stone-900">{face.name}</span>
              </div>
              <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 text-[13px] leading-relaxed text-stone-800">
                {face.sections.map((s) => (
                  <section key={s.title}>
                    <h4 className="text-[11px] font-bold tracking-wide text-stone-500">{s.title}</h4>
                    <p className="whitespace-pre-line">{s.text}</p>
                  </section>
                ))}
              </div>
              <p className="mt-1 text-center text-[10px] text-stone-400">눌러서 앞면 보기</p>
            </div>
          </Paper>
        </motion.div>
      </button>
    </div>
  );
}

// 종이 질감 + 손으로 그은 듯한 이중 테두리
function Paper({
  children,
  className = "",
  highlighted,
}: {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 rounded-xl bg-[#fbf7ec] p-4 shadow-[3px_4px_0_#1a1a1a] ${className}`}
    >
      <div
        aria-hidden
        style={{ filter: "url(#sketch)" }}
        className={`pointer-events-none absolute inset-[2px] rounded-[10px] border-stone-900 ${
          highlighted ? "border-[4px]" : "border-[2.5px]"
        }`}
      />
      <div
        aria-hidden
        style={{ filter: "url(#sketch)" }}
        className="pointer-events-none absolute inset-[9px] rounded-md border border-stone-800"
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
