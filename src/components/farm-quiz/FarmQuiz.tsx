import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Animal,
  LIKERT_LABELS,
  abcStatements,
  abcTypes,
  animalQuestions,
  animals,
  calcMbti,
  calcScores,
  mbtiLetters,
  mbtiStatements,
  mbtiTypes,
  type Abc,
  type CardInfo,
  pickAbc,
  pickAnimal,
} from "@/data/farmQuiz";
import TarotCard, { TarotFace } from "./TarotCard";
import { AbcArt, AnimalArt, CompassArt, SketchDefs } from "./Illustrations";

type Step =
  | { kind: "intro" }
  | { kind: "animal"; index: number }
  | { kind: "abc"; index: number }
  | { kind: "mbti"; index: number }
  | { kind: "result" };

const ABC_END = animalQuestions.length + abcStatements.length;
const TOTAL = ABC_END + mbtiStatements.length;

export default function FarmQuiz() {
  const [step, setStep] = useState<Step>({ kind: "intro" });
  const [animalAnswers, setAnimalAnswers] = useState<Record<string, Animal>>({});
  const [abcAnswers, setAbcAnswers] = useState<Record<string, number>>({});
  const [mbtiAnswers, setMbtiAnswers] = useState<Record<string, number>>({});

  const answered =
    step.kind === "animal"
      ? step.index
      : step.kind === "abc"
        ? animalQuestions.length + step.index
        : step.kind === "mbti"
          ? ABC_END + step.index
          : step.kind === "result"
          ? TOTAL
          : 0;

  const result = useMemo(() => {
    if (step.kind !== "result") return null;
    const scores = calcScores(animalAnswers, abcAnswers);
    return {
      scores,
      animal: pickAnimal(animalAnswers, scores),
      abc: pickAbc(scores),
      mbti: calcMbti(mbtiAnswers),
    };
  }, [step, animalAnswers, abcAnswers, mbtiAnswers]);

  const restart = () => {
    setAnimalAnswers({});
    setAbcAnswers({});
    setMbtiAnswers({});
    setStep({ kind: "intro" });
  };

  const chooseAnimal = (qid: string, animal: Animal, index: number) => {
    setAnimalAnswers((prev) => ({ ...prev, [qid]: animal }));
    if (index + 1 < animalQuestions.length) setStep({ kind: "animal", index: index + 1 });
    else setStep({ kind: "abc", index: 0 });
  };

  const chooseAbc = (sid: string, score: number, index: number) => {
    setAbcAnswers((prev) => ({ ...prev, [sid]: score }));
    if (index + 1 < abcStatements.length) setStep({ kind: "abc", index: index + 1 });
    else setStep({ kind: "mbti", index: 0 });
  };

  const chooseMbti = (sid: string, score: number, index: number) => {
    setMbtiAnswers((prev) => ({ ...prev, [sid]: score }));
    if (index + 1 < mbtiStatements.length) setStep({ kind: "mbti", index: index + 1 });
    else setStep({ kind: "result" });
  };

  return (
    <div className="min-h-screen bg-[#f3eee1] flex items-start justify-center p-4 sm:p-8">
      <SketchDefs />
      <div className={`w-full space-y-4 ${step.kind === "result" ? "max-w-4xl" : "max-w-xl"}`}>
        {step.kind === "intro" && (
          <Card>
            <CardContent className="p-8 space-y-5 text-center">
              <div className="mx-auto flex h-24 w-72 justify-center">
                <AnimalArt animal="napoleon" />
                <AnimalArt animal="boxer" />
                <AnimalArt animal="benjamin" />
              </div>
              <h1 className="text-2xl font-bold">동물농장 × ABC 유형 테스트</h1>
              <p className="text-gray-600 leading-relaxed">
                어느 조직에서든 우리는 『동물농장』의 누군가를 닮아 있습니다.
                <br />
                나는 어떤 동물이고, 가치와 이익 중 무엇으로 움직이는 사람일까요?
              </p>
              <p className="text-sm text-gray-500">총 {TOTAL}문항 · 약 5분</p>
              <Button size="lg" onClick={() => setStep({ kind: "animal", index: 0 })}>
                시작하기
              </Button>
              <p className="text-xs text-gray-400 leading-relaxed">
                재미로 보는 테스트이며 특정 인물이나 정당과 무관합니다. 어떤 유형도 우열이나 선악을 뜻하지 않습니다. 유형 분류는 조지 오웰의
                『동물농장』 등장인물과 유시민 작가가 소개한 ABC론을 참고해 만든 자체 해석입니다.
              </p>
            </CardContent>
          </Card>
        )}

        {(step.kind === "animal" || step.kind === "abc" || step.kind === "mbti") && (
          <>
            <Progress value={(answered / TOTAL) * 100} />
            <p className="text-sm text-gray-500 text-right">
              {answered + 1} / {TOTAL}
            </p>
          </>
        )}

        {step.kind === "animal" && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">
                {animalQuestions[step.index].prompt}
              </h2>
              <div className="space-y-2">
                {animalQuestions[step.index].choices.map((c) => (
                  <Button
                    key={c.text}
                    variant="outline"
                    className="w-full h-auto justify-start whitespace-normal text-left py-3"
                    onClick={() =>
                      chooseAnimal(animalQuestions[step.index].id, c.animal, step.index)
                    }
                  >
                    {c.text}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {step.kind === "abc" && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-gray-500">얼마나 공감하시나요?</p>
              <h2 className="text-lg font-semibold">{abcStatements[step.index].text}</h2>
              <div className="grid grid-cols-5 gap-2">
                {LIKERT_LABELS.map((label, i) => (
                  <Button
                    key={label}
                    variant="outline"
                    className="h-auto whitespace-normal px-1 py-3 text-xs"
                    onClick={() => chooseAbc(abcStatements[step.index].id, i + 1, step.index)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {step.kind === "mbti" && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs text-gray-500">얼마나 공감하시나요? (성향 문항)</p>
              <h2 className="text-lg font-semibold">{mbtiStatements[step.index].text}</h2>
              <div className="grid grid-cols-5 gap-2">
                {LIKERT_LABELS.map((label, i) => (
                  <Button
                    key={label}
                    variant="outline"
                    className="h-auto whitespace-normal px-1 py-3 text-xs"
                    onClick={() => chooseMbti(mbtiStatements[step.index].id, i + 1, step.index)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {step.kind === "result" && result && <ResultView result={result} onRestart={restart} />}
      </div>
    </div>
  );
}

type ResultData = {
  scores: ReturnType<typeof calcScores>;
  animal: Animal;
  abc: Abc;
  mbti: ReturnType<typeof calcMbti>;
};

function cardFace(info: CardInfo, art: React.ReactNode): TarotFace {
  return {
    numeral: info.numeral,
    arcana: info.arcana,
    art,
    name: info.name,
    tagline: info.tagline,
    keywords: info.keywords,
    sections: [
      { title: "성향", text: info.description },
      { title: "스타일", text: info.style },
      { title: "빛나는 순간", text: info.shine },
      { title: "에너지가 닳는 순간", text: info.rest },
      { title: "잘 맞는 환경", text: info.together },
    ],
  };
}

const ABC_MODIFIER: Record<Abc, string> = {
  A: "가치를 앞세우는",
  B: "이익을 앞세우는",
  C: "가치와 이익을 함께 보는",
};

function ResultView({ result, onRestart }: { result: ResultData; onRestart: () => void }) {
  const animalInfo = animals[result.animal];
  const abcInfo = abcTypes[result.abc];
  const code = result.mbti.code;

  // 동물 일러스트를 메인으로, ABC와 성향 지표를 한 장에 담은 통합 카드
  const mainFace: TarotFace = {
    numeral: animalInfo.numeral,
    arcana: animalInfo.arcana,
    art: <AnimalArt animal={result.animal} />,
    name: `${abcInfo.name} ${animalInfo.name}`,
    tagline: `${ABC_MODIFIER[result.abc]} ${animalInfo.tagline}`,
    keywords: [...animalInfo.keywords, ...abcInfo.keywords.slice(0, 1)],
    badges: [
      { icon: <AbcArt abc={result.abc} />, text: `${abcInfo.name} · ${abcInfo.tagline}` },
      { icon: <CompassArt />, text: `${code} · ${mbtiTypes[code]} 성향` },
    ],
    sections: [
      { title: `${animalInfo.name} 성향`, text: animalInfo.description },
      { title: "스타일", text: animalInfo.style },
      { title: `${abcInfo.name} 성향`, text: `${abcInfo.description} ${abcInfo.style}` },
      {
        title: `${code} 성향 지표`,
        text: result.mbti.axes.map((a) => mbtiLetters[a.letter].text).join(" "),
      },
      { title: "빛나는 순간", text: `${animalInfo.shine}, 그리고 ${abcInfo.shine}` },
      { title: "에너지가 닳는 순간", text: `${animalInfo.rest}, 또는 ${abcInfo.rest}` },
      { title: "잘 맞는 환경", text: `${animalInfo.together}. ${abcInfo.together}.` },
    ],
  };

  return (
    <div className="space-y-8">
      <header className="text-center space-y-1">
        <p className="text-sm text-stone-500">당신의 카드가 펼쳐졌습니다</p>
        <h2 className="text-2xl font-bold">
          {code} · {abcInfo.name} {animalInfo.name}
        </h2>
        <p className="text-sm text-gray-600">카드를 눌러 뒤집으면 자세한 내용이 나옵니다.</p>
      </header>

      <TarotCard face={mainFace} highlighted size="lg" />

      <section className="rounded-xl bg-white/70 p-5 space-y-2">
        <h3 className="font-semibold">내 점수</h3>
        <ScoreBar label="가치" value={result.scores.value} />
        <ScoreBar label="이익" value={result.scores.interest} />
        {result.mbti.axes.map((ax) => (
          <div key={ax.name} className="flex items-center gap-2 text-sm">
            <span className="w-8 text-right font-medium">{ax.first}</span>
            <div className="flex-1">
              <Progress value={ax.firstRatio * 100} />
            </div>
            <span className="w-8 font-medium">{ax.second}</span>
          </div>
        ))}
        <p className="text-xs text-gray-400">
          성향 지표는 공식 MBTI 검사와 무관한 간이 문항(16개) 결과이며 참고용입니다. 어떤 유형도
          우열이나 선악을 뜻하지 않습니다.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-center font-semibold">전체 카드 둘러보기</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(animals) as Animal[]).map((a) => (
            <TarotCard key={a} face={cardFace(animals[a], <AnimalArt animal={a} />)} highlighted={a === result.animal} />
          ))}
          {(Object.keys(abcTypes) as Abc[]).map((k) => (
            <TarotCard key={k} face={cardFace(abcTypes[k], <AbcArt abc={k} />)} highlighted={k === result.abc} />
          ))}
        </div>
      </section>

      <Button className="w-full" onClick={onRestart}>
        다시 하기
      </Button>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-8">{label}</span>
      <div className="flex-1">
        <Progress value={value * 100} />
      </div>
      <span className="w-10 text-right text-gray-500">{Math.round(value * 100)}</span>
    </div>
  );
}
