import React, { useState } from "react";
import { motion } from "framer-motion";

export interface TarotFace {
  numeral: string;
  arcana: string;
  emoji: string;
  name: string;
  tagline: string;
  keywords: string[];
  // 뒷면(자세히)
  sections: { title: string; text: string }[];
}

interface Props {
  face: TarotFace;
  label?: string; // 카드 위쪽 작은 라벨 (예: 나의 동물)
  highlighted?: boolean;
  defaultFlipped?: boolean;
}

export default function TarotCard({ face, label, highlighted, defaultFlipped }: Props) {
  const [flipped, setFlipped] = useState(!!defaultFlipped);

  return (
    <div className="w-full max-w-[18rem] mx-auto [perspective:1200px]">
      {label && (
        <p className="mb-2 text-center text-xs tracking-widest text-amber-700/80">{label}</p>
      )}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={`${face.name} 카드 ${flipped ? "앞면 보기" : "자세히 보기"}`}
        className="relative block w-full h-[27rem] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-2xl"
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* 앞면 */}
          <CardFrame highlighted={highlighted} className="[backface-visibility:hidden]">
            <div className="flex h-full flex-col items-center justify-between text-center">
              <div className="w-full flex justify-between text-xs font-semibold text-amber-300/90">
                <span>{face.numeral}</span>
                <span>✦</span>
                <span>{face.numeral}</span>
              </div>
              <div className="space-y-2">
                <div className="text-7xl drop-shadow">{face.emoji}</div>
                <h3 className="text-2xl font-bold text-amber-100">{face.name}</h3>
                <p className="text-xs text-amber-200/80">{face.arcana}</p>
              </div>
              <div className="space-y-3">
                <p className="text-sm text-amber-50/90 px-2">{face.tagline}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {face.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full border border-amber-300/40 px-2 py-0.5 text-[11px] text-amber-100"
                    >
                      #{k}
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-amber-300/60">눌러서 뒤집기</p>
              </div>
            </div>
          </CardFrame>

          {/* 뒷면 (자세한 내용) */}
          <CardFrame
            highlighted={highlighted}
            className="[backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <div className="flex h-full flex-col">
              <div className="mb-2 text-center">
                <span className="text-2xl mr-1">{face.emoji}</span>
                <span className="font-bold text-amber-100">{face.name}</span>
              </div>
              <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 text-[13px] leading-relaxed text-amber-50/95">
                {face.sections.map((s) => (
                  <section key={s.title}>
                    <h4 className="text-[11px] font-semibold tracking-wide text-amber-300">
                      {s.title}
                    </h4>
                    <p>{s.text}</p>
                  </section>
                ))}
              </div>
              <p className="mt-1 text-center text-[10px] text-amber-300/60">눌러서 앞면 보기</p>
            </div>
          </CardFrame>
        </motion.div>
      </button>
    </div>
  );
}

function CardFrame({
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
      className={`absolute inset-0 rounded-2xl p-[3px] shadow-xl ${
        highlighted ? "bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-500" : "bg-gradient-to-br from-amber-700/70 to-amber-900/70"
      } ${className}`}
    >
      <div className="h-full w-full rounded-[0.9rem] bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-950 p-4 ring-1 ring-inset ring-amber-300/30">
        {children}
      </div>
    </div>
  );
}
