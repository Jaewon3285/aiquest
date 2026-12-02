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
  calcScores,
  pickAbc,
  pickAnimal,
} from "@/data/farmQuiz";

type Step =
  | { kind: "intro" }
  | { kind: "animal"; index: number }
  | { kind: "abc"; index: number }
  | { kind: "result" };

const TOTAL = animalQuestions.length + abcStatements.length;

export default function FarmQuiz() {
  const [step, setStep] = useState<Step>({ kind: "intro" });
  const [animalAnswers, setAnimalAnswers] = useState<Record<string, Animal>>({});
  const [abcAnswers, setAbcAnswers] = useState<Record<string, number>>({});

  const answered =
    step.kind === "animal"
      ? step.index
      : step.kind === "abc"
        ? animalQuestions.length + step.index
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
    };
  }, [step, animalAnswers, abcAnswers]);

  const restart = () => {
    setAnimalAnswers({});
    setAbcAnswers({});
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
    else setStep({ kind: "result" });
  };

  return (
    <div className="min-h-screen bg-amber-50 flex items-start justify-center p-4 sm:p-8">
      <div className="w-full max-w-xl space-y-4">
        {step.kind === "intro" && (
          <Card>
            <CardContent className="p-8 space-y-5 text-center">
              <div className="text-5xl">🐖🐴🫏</div>
              <h1 className="text-2xl font-bold">동물농장 × ABC 유형 테스트</h1>
              <p className="text-gray-600 leading-relaxed">
                권력이 있는 어느 조직에서든 우리는 『동물농장』의 누군가를 닮아 있습니다.
                <br />
                나는 어떤 동물이고, 가치와 이익 중 무엇으로 움직이는 사람일까요?
              </p>
              <p className="text-sm text-gray-500">총 {TOTAL}문항 · 약 3분</p>
              <Button size="lg" onClick={() => setStep({ kind: "animal", index: 0 })}>
                시작하기
              </Button>
              <p className="text-xs text-gray-400 leading-relaxed">
                재미로 보는 테스트이며 특정 인물이나 정당과 무관합니다. 유형 분류는 조지 오웰의
                『동물농장』 등장인물과 유시민 작가가 소개한 ABC론을 참고해 만든 자체 해석입니다.
              </p>
            </CardContent>
          </Card>
        )}

        {(step.kind === "animal" || step.kind === "abc") && (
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

        {step.kind === "result" && result && (
          <Card>
            <CardContent className="p-8 space-y-5">
              <div className="text-center space-y-1">
                <div className="text-6xl">{animals[result.animal].emoji}</div>
                <p className="text-sm text-gray-500">당신의 유형은</p>
                <h2 className="text-2xl font-bold">
                  {abcTypes[result.abc].label} {animals[result.animal].name}
                </h2>
                <p className="text-gray-600">
                  {abcTypes[result.abc].title} {animals[result.animal].tagline}
                </p>
              </div>

              <section className="space-y-1">
                <h3 className="font-semibold">{animals[result.animal].name} 성향</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {animals[result.animal].description}
                </p>
                <p className="text-sm">
                  <span className="font-medium">강점</span> {animals[result.animal].strength}
                </p>
                <p className="text-sm">
                  <span className="font-medium">주의</span> {animals[result.animal].weakness}
                </p>
              </section>

              <section className="space-y-1">
                <h3 className="font-semibold">{abcTypes[result.abc].label} 성향</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {abcTypes[result.abc].description}
                </p>
                <p className="text-sm text-gray-700">{abcTypes[result.abc].advice}</p>
              </section>

              <section className="space-y-2">
                <h3 className="font-semibold">내 점수</h3>
                <ScoreBar label="가치" value={result.scores.value} />
                <ScoreBar label="이익" value={result.scores.interest} />
              </section>

              <Button className="w-full" onClick={restart}>
                다시 하기
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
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
