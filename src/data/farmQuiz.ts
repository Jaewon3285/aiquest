// 동물농장 캐릭터 × ABC 유형 테스트 데이터와 채점 로직.
// ABC 유형: A = 가치 중시, B = 이익 중시, C = 가치와 이익의 교집합 (유시민 'ABC론' 차용, 자체 해석)

export type Animal = "napoleon" | "snowball" | "squealer" | "boxer" | "benjamin" | "sheep";
export type Abc = "A" | "B" | "C";

export interface AnimalChoice {
  text: string;
  animal: Animal;
}

export interface AnimalQuestion {
  id: string;
  prompt: string;
  choices: AnimalChoice[];
}

export interface AbcStatement {
  id: string;
  text: string;
  axis: "value" | "interest";
}

export const animalQuestions: AnimalQuestion[] = [
  {
    id: "q1",
    prompt: "단체 대화방에서 의견이 팽팽하게 갈립니다. 나는?",
    choices: [
      { text: "결론을 정리해서 이렇게 가자고 밀고 나간다", animal: "napoleon" },
      { text: "원래 취지에 맞는 안을 끝까지 주장한다", animal: "snowball" },
      { text: "모두가 납득할 만한 말로 분위기를 정리한다", animal: "squealer" },
      { text: "한 발 떨어져 지켜보다 필요할 때만 한마디 한다", animal: "benjamin" },
    ],
  },
  {
    id: "q2",
    prompt: "팀에 새 프로젝트가 떨어졌습니다. 나는?",
    choices: [
      { text: "일단 내가 더 하겠다며 먼저 시작한다", animal: "boxer" },
      { text: "리더가 정한 방향을 따르고 주변에도 전한다", animal: "sheep" },
      { text: "왜 이 일을 하는지부터 따져 묻는다", animal: "snowball" },
      { text: "역할부터 내가 나눠서 정한다", animal: "napoleon" },
    ],
  },
  {
    id: "q3",
    prompt: "조직에 오래된 불합리한 관행이 있습니다. 나는?",
    choices: [
      { text: "원래 그런 거라며 지켜본다", animal: "benjamin" },
      { text: "내가 더 열심히 하면 해결될 거라고 믿는다", animal: "boxer" },
      { text: "그 관행이 왜 필요한지 그럴듯하게 설명한다", animal: "squealer" },
      { text: "문제를 공개적으로 제기한다", animal: "snowball" },
    ],
  },
  {
    id: "q4",
    prompt: "모임에서 내가 자연스럽게 맡게 되는 역할은?",
    choices: [
      { text: "다수 의견에 맞춰 함께 움직이는 사람", animal: "sheep" },
      { text: "최종 결정을 쥐고 있는 사람", animal: "napoleon" },
      { text: "소식과 분위기를 전달하고 해석하는 사람", animal: "squealer" },
      { text: "궂은일을 가장 많이 하는 사람", animal: "boxer" },
    ],
  },
  {
    id: "q5",
    prompt: "내가 믿고 따르던 사람이 흔들릴 때 나는?",
    choices: [
      { text: "어떻게 되는지 끝까지 지켜본다", animal: "benjamin" },
      { text: "여전히 믿는다며 같은 말을 반복해서 힘을 보탠다", animal: "sheep" },
      { text: "틀린 점은 분명하게 말한다", animal: "snowball" },
      { text: "상황을 유리하게 해석해 주변을 설득한다", animal: "squealer" },
    ],
  },
  {
    id: "q6",
    prompt: "열심히 했는데 성과를 인정받지 못했습니다. 나는?",
    choices: [
      { text: "묵묵히 더 하면 언젠가 알아주겠지 생각한다", animal: "boxer" },
      { text: "내 몫을 분명히 챙기고 존재를 알린다", animal: "napoleon" },
      { text: "원래 세상이 그런 거라며 넘긴다", animal: "benjamin" },
      { text: "분위기를 살피며 크게 문제 삼지 않는다", animal: "sheep" },
    ],
  },
  {
    id: "q7",
    prompt: "규칙이 갑자기 바뀌었습니다. 나는?",
    choices: [
      { text: "이유를 묻고 원래 취지로 돌려놓자고 한다", animal: "snowball" },
      { text: "바뀐 규칙의 장점을 정리해서 알린다", animal: "squealer" },
      { text: "일단 바뀐 대로 따른다", animal: "sheep" },
      { text: "내가 정한 것이면 설명 없이도 밀고 간다", animal: "napoleon" },
    ],
  },
  {
    id: "q8",
    prompt: "주변에서 갈등이 터졌습니다. 나는?",
    choices: [
      { text: "한 발 떨어져 상황을 읽는다", animal: "benjamin" },
      { text: "몸으로 먼저 나서서 수습한다", animal: "boxer" },
      { text: "말로 풀어 양쪽을 정리한다", animal: "squealer" },
      { text: "원칙을 기준으로 누가 맞는지 가린다", animal: "snowball" },
    ],
  },
  {
    id: "q9",
    prompt: "내가 되고 싶은 모습에 가장 가까운 것은?",
    choices: [
      { text: "판을 짜고 결정하는 사람", animal: "napoleon" },
      { text: "모두와 같은 방향으로 함께 가는 사람", animal: "sheep" },
      { text: "끝까지 지켜보며 오래 살아남는 사람", animal: "benjamin" },
      { text: "맡은 일에 끝까지 책임지는 사람", animal: "boxer" },
    ],
  },
];

export const abcStatements: AbcStatement[] = [
  { id: "v1", axis: "value", text: "이익이 되더라도 옳지 않은 일이면 하지 않는다." },
  { id: "i1", axis: "interest", text: "기회가 오면 내 몫을 챙기는 것이 먼저다." },
  { id: "v2", axis: "value", text: "손해를 보더라도 원칙을 지키는 사람이 존경스럽다." },
  { id: "i2", axis: "interest", text: "이상보다 현실적인 성과와 안정이 더 중요하다." },
  { id: "v3", axis: "value", text: "어떤 조직이든 내가 믿는 가치가 지켜지는지가 가장 중요하다." },
  { id: "i3", axis: "interest", text: "선택할 때 나에게 돌아올 이익과 손해를 꼼꼼히 따진다." },
  { id: "v4", axis: "value", text: "나와 상관없는 일이어도 불의를 보면 마음이 불편하다." },
  { id: "i4", axis: "interest", text: "내가 속한 쪽의 이익이 걸렸다면 원칙보다 결과가 중요하다." },
];

export type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface MbtiStatement {
  id: string;
  text: string;
  pole: MbtiLetter;
}

// 공식 MBTI 검사가 아닌, 4개 지표를 참고한 자체 간이 문항입니다.
export const mbtiStatements: MbtiStatement[] = [
  { id: "e1", pole: "E", text: "사람들과 어울리고 나면 에너지가 충전된다." },
  { id: "s1", pole: "S", text: "추상적인 이야기보다 구체적인 사실과 경험이 편하다." },
  { id: "t1", pole: "T", text: "결정할 때 감정보다 논리와 기준을 우선한다." },
  { id: "j1", pole: "J", text: "계획을 세우고 그대로 진행해야 마음이 편하다." },
  { id: "i1", pole: "I", text: "혼자 있는 시간이 있어야 에너지가 회복된다." },
  { id: "n1", pole: "N", text: "일의 의미와 가능성을 먼저 떠올린다." },
  { id: "f1", pole: "F", text: "결정할 때 사람들의 감정과 관계를 먼저 살핀다." },
  { id: "p1", pole: "P", text: "상황에 따라 유연하게 바꾸는 것이 편하다." },
  { id: "e2", pole: "E", text: "처음 보는 사람에게도 먼저 말을 거는 편이다." },
  { id: "s2", pole: "S", text: "검증된 방법을 따르는 편이 안심된다." },
  { id: "t2", pole: "T", text: "옳고 그름을 따지는 데 주저하지 않는다." },
  { id: "j2", pole: "J", text: "할 일은 미리 끝내 두는 편이다." },
  { id: "i2", pole: "I", text: "말하기 전에 생각을 정리한 뒤 입을 여는 편이다." },
  { id: "n2", pole: "N", text: "새로운 아이디어를 떠올리는 일이 즐겁다." },
  { id: "f2", pole: "F", text: "상대가 상처받을 말은 사실이어도 돌려서 말한다." },
  { id: "p2", pole: "P", text: "마감이 가까워질수록 집중이 잘 된다." },
];

export const mbtiTypes: Record<string, string> = {
  INTJ: "전략가", INTP: "사색가", ENTJ: "지휘관", ENTP: "토론가",
  INFJ: "조언자", INFP: "이상가", ENFJ: "선도자", ENFP: "활동가",
  ISTJ: "현실주의자", ISFJ: "수호자", ESTJ: "관리자", ESFJ: "사교가",
  ISTP: "해결사", ISFP: "예술가", ESTP: "모험가", ESFP: "분위기 메이커",
};

export const mbtiAxes: { first: MbtiLetter; second: MbtiLetter; name: string }[] = [
  { first: "E", second: "I", name: "에너지" },
  { first: "S", second: "N", name: "인식" },
  { first: "T", second: "F", name: "판단" },
  { first: "J", second: "P", name: "생활" },
];

export function calcMbti(answers: Record<string, number>) {
  const axes = mbtiAxes.map((ax) => {
    // 첫 번째 지표 쪽 문항은 +, 두 번째 지표 쪽 문항은 -로 합산 (범위 -8 ~ +8)
    const raw = mbtiStatements.reduce((acc, st) => {
      const v = (answers[st.id] ?? 3) - 3;
      if (st.pole === ax.first) return acc + v;
      if (st.pole === ax.second) return acc - v;
      return acc;
    }, 0);
    // 동점이면 I, N, F, P 쪽으로 둔다.
    const letter = raw > 0 ? ax.first : ax.second;
    return { ...ax, letter, firstRatio: (raw + 8) / 16 };
  });
  return { code: axes.map((a) => a.letter).join(""), axes };
}

export const LIKERT_LABELS = ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"];

export interface AnimalInfo {
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  strength: string;
  weakness: string;
}

export const animals: Record<Animal, AnimalInfo> = {
  napoleon: {
    name: "나폴레옹",
    emoji: "🐖",
    tagline: "판을 쥐고 결정하는 권력형",
    description:
      "방향을 정하고 밀어붙이는 데 거리낌이 없습니다. 자리가 사람을 바꾼다는 점에서 가장 조심해야 하는 유형이기도 합니다.",
    strength: "결단력과 추진력",
    weakness: "권력에 익숙해질수록 비판이 들리지 않게 됩니다",
  },
  snowball: {
    name: "스노볼",
    emoji: "🐷",
    tagline: "원칙을 말하는 이상주의 개혁가",
    description:
      "처음 세운 목표를 잊지 않고 문제를 공개적으로 제기합니다. 옳은 말을 하다 조직에서 밀려나기 쉽습니다.",
    strength: "원칙과 문제의식",
    weakness: "현실적인 힘의 균형을 놓치기 쉽습니다",
  },
  squealer: {
    name: "스퀼러",
    emoji: "📣",
    tagline: "말로 분위기를 만드는 해설가",
    description:
      "복잡한 상황을 그럴듯하게 정리해 설명하고 사람들을 설득합니다. 말의 힘이 큰 만큼 무엇을 위해 쓰는지가 중요합니다.",
    strength: "설득력과 정보 전달력",
    weakness: "설명이 어느새 변명이 되기도 합니다",
  },
  boxer: {
    name: "복서",
    emoji: "🐴",
    tagline: "묵묵히 일하는 헌신형",
    description:
      "\"내가 더 열심히 하겠다\"가 입버릇입니다. 조직이 가장 믿고 맡기는 사람이지만 가장 쉽게 소진되기도 합니다.",
    strength: "성실함과 책임감",
    weakness: "자신의 몫을 요구하는 데 서툽니다",
  },
  benjamin: {
    name: "벤자민",
    emoji: "🫏",
    tagline: "한 발 떨어져 지켜보는 관찰자",
    description:
      "모든 것을 보고 있지만 쉽게 나서지 않습니다. 통찰은 깊지만 때로는 침묵이 방관으로 읽힙니다.",
    strength: "통찰과 거리 두기",
    weakness: "정작 필요한 순간에 움직이지 않습니다",
  },
  sheep: {
    name: "양떼",
    emoji: "🐑",
    tagline: "흐름을 따라 함께 가는 동조형",
    description:
      "분위기와 다수의 방향에 잘 맞추고 공동체를 부드럽게 유지합니다. 구호를 따라 하다 보면 생각이 멈출 수 있습니다.",
    strength: "협조성과 안정감",
    weakness: "흐름이 틀렸을 때도 따라가기 쉽습니다",
  },
};

export interface AbcInfo {
  label: string;
  title: string;
  description: string;
  advice: string;
}

export const abcTypes: Record<Abc, AbcInfo> = {
  A: {
    label: "A형",
    title: "가치를 앞세우는",
    description:
      "행동의 기준이 옳음과 가치입니다. 이익이 걸려 있어도 원칙에 어긋나면 마음이 불편합니다.",
    advice: "가치를 지키되 현실의 이해관계도 외면하지 않을 때 더 멀리 갑니다.",
  },
  B: {
    label: "B형",
    title: "이익을 앞세우는",
    description:
      "행동의 기준이 나와 내 쪽의 이익, 생존입니다. 선악의 문제가 아니라 대부분의 사람에게 자연스러운 기본 성향입니다.",
    advice: "이익을 따지되 옳은지 한 번 더 생각하는 습관이 오래 신뢰를 쌓습니다.",
  },
  C: {
    label: "C형",
    title: "가치와 이익을 함께 보는",
    description:
      "A와 B의 교집합입니다. 가치를 추구하면서도 생존해야 한다는 현실 감각을 함께 갖고 있습니다.",
    advice: "균형이 강점이지만, 어느 쪽도 선택하지 못하는 모호함으로 흐르지 않도록 주의하세요.",
  },
};

export interface Scores {
  animal: Record<Animal, number>;
  value: number; // 0~1
  interest: number; // 0~1
}

export function calcScores(
  animalAnswers: Record<string, Animal>,
  abcAnswers: Record<string, number>,
): Scores {
  const animal: Record<Animal, number> = {
    napoleon: 0,
    snowball: 0,
    squealer: 0,
    boxer: 0,
    benjamin: 0,
    sheep: 0,
  };
  Object.values(animalAnswers).forEach((a) => {
    animal[a] += 1;
  });

  const sum = (axis: "value" | "interest") => {
    const items = abcStatements.filter((s) => s.axis === axis);
    const total = items.reduce((acc, s) => acc + ((abcAnswers[s.id] ?? 3) - 1), 0);
    return total / (items.length * 4);
  };

  return { animal, value: sum("value"), interest: sum("interest") };
}

// 동점이면 질문 순서상 먼저 고른 동물을 우선한다.
export function pickAnimal(
  animalAnswers: Record<string, Animal>,
  scores: Scores,
): Animal {
  const order = animalQuestions.map((q) => animalAnswers[q.id]).filter(Boolean);
  let best: Animal = order[0];
  (Object.keys(scores.animal) as Animal[]).forEach((a) => {
    if (
      scores.animal[a] > scores.animal[best] ||
      (scores.animal[a] === scores.animal[best] && order.indexOf(a) < order.indexOf(best))
    ) {
      best = a;
    }
  });
  return best;
}

export function pickAbc({ value, interest }: Pick<Scores, "value" | "interest">): Abc {
  if (value >= 0.5 && interest >= 0.5) return "C";
  return value >= interest ? "A" : "B";
}
