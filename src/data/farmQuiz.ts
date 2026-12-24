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
  { id: "v1", axis: "value", text: "이익이 되더라도 내 신념과 맞지 않으면 하지 않는다." },
  { id: "i1", axis: "interest", text: "기회가 오면 내 몫을 챙기는 것이 먼저다." },
  { id: "v2", axis: "value", text: "손해를 보더라도 원칙을 지키는 선택에 마음이 끌린다." },
  { id: "i2", axis: "interest", text: "이상보다 현실적인 성과와 안정이 더 중요하다." },
  { id: "v3", axis: "value", text: "어떤 조직이든 내가 믿는 가치가 이어지는지가 가장 중요하다." },
  { id: "i3", axis: "interest", text: "선택할 때 나에게 돌아올 이익과 손해를 꼼꼼히 따진다." },
  { id: "v4", axis: "value", text: "나와 상관없는 일이어도 공동체의 가치가 흔들리면 신경이 쓰인다." },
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

export interface CardInfo {
  numeral: string; // 카드 번호 (로마 숫자)
  arcana: string; // 타로풍 카드 이름
  name: string;
  species?: string; // 원작에서의 동물 종류
  origin?: string; // 원작 속 모습
  role?: string; // 조직에서 맡는 기능
  strengths?: string[]; // 장점
  cautions?: string[]; // 조심하면 좋은 점 (성향이 지나치거나 환경이 맞지 않을 때)
  emoji: string;
  tagline: string;
  keywords: string[];
  description: string;
  style: string; // 행동 스타일
  shine: string; // 빛나는 순간
  rest: string; // 에너지가 닳는 순간
  together: string; // 잘 맞는 환경
}

export type AnimalInfo = CardInfo;

export const animals: Record<Animal, AnimalInfo> = {
  napoleon: {
    numeral: "I",
    arcana: "황제 · The Sovereign",
    name: "나폴레옹",
    species: "돼지",
    origin: "농장 동물들을 이끄는 덩치 큰 수퇘지입니다. 말수는 적지만 결정을 내리고 판을 정하는 자리에 섭니다.",
    role: "방향을 정하고 최종 결정을 내립니다.",
    strengths: ["모호한 상황에서도 빠르게 결정합니다", "책임과 결정권을 기꺼이 떠안습니다", "일의 구조를 잡고 역할을 나눕니다"],
    cautions: ["결정이 빠른 만큼 다른 사람의 의견을 들을 시간이 짧아질 수 있습니다", "주도권을 오래 쥐면 혼자 모든 것을 짊어지게 될 수 있습니다", "내 방식이 익숙해질수록 다른 방식이 낯설어질 수 있습니다"],
    emoji: "🐗",
    tagline: "판을 읽고 결정하는 지휘형",
    keywords: ["결단", "주도", "구조화"],
    description:
      "방향을 정하고 판을 짜는 데 익숙합니다. 모호한 상황에서도 기준을 세워 사람들이 움직일 수 있게 만듭니다.",
    style: "먼저 구조를 잡고, 역할을 나누고, 속도를 냅니다.",
    shine: "마감이 임박했거나 아무도 결정하지 못해 멈춰 있을 때",
    rest: "결정권이 없는 채로 오래 기다려야 할 때",
    together: "명확한 목표와 책임선이 있는 팀",
  },
  snowball: {
    numeral: "II",
    arcana: "별 · The Star",
    name: "스노볼",
    species: "돼지",
    origin: "나폴레옹과 함께 농장을 이끌던 돼지입니다. 풍차 건설 같은 새 계획을 내놓고 동물들 앞에서 연설하며 앞날을 그립니다.",
    role: "새 계획을 내고 변화를 제안합니다.",
    strengths: ["처음 세운 목표를 끝까지 붙듭니다", "문제를 먼저 알아차리고 공개적으로 꺼냅니다", "새로운 그림을 그려 사람들에게 보여 줍니다"],
    cautions: ["이상과 현실의 속도 차이 때문에 지칠 수 있습니다", "원칙을 강하게 말할수록 반대편과 거리가 생길 수 있습니다", "계획을 그리는 데 비해 실행을 챙길 사람이 부족할 수 있습니다"],
    emoji: "🐷",
    tagline: "처음 세운 뜻을 놓지 않는 개혁형",
    keywords: ["이상", "문제 제기", "원칙"],
    description:
      "왜 이 일을 하는지를 끝까지 묻습니다. 처음 세운 목표가 흐려지는 순간을 가장 먼저 알아차립니다.",
    style: "근거와 원칙을 들고 공개적으로 질문하고 제안합니다.",
    shine: "새 판을 설계하거나 방향을 다시 잡아야 할 때",
    rest: "취지에 대한 대화 없이 일이 흘러갈 때",
    together: "토론이 열려 있고 변화에 열린 조직",
  },
  squealer: {
    numeral: "III",
    arcana: "마법사 · The Magician",
    name: "스퀼러",
    species: "돼지",
    origin: "작고 통통한 돼지로, 말솜씨가 뛰어납니다. 어려운 결정을 동물들이 이해하기 쉬운 말로 풀어 전합니다.",
    role: "결정을 해석하고 구성원에게 전달합니다.",
    strengths: ["복잡한 내용을 쉬운 말로 풀어냅니다", "서로 다른 입장을 하나의 이야기로 잇습니다", "분위기를 읽고 상황에 맞게 말합니다"],
    cautions: ["전달하는 내용에 내 생각이 섞이지 않았는지 살필 필요가 있습니다", "상대에 맞춰 말하다 보면 내 입장이 흐려질 수 있습니다", "말로 풀어낸 만큼 행동으로 이어지는지도 함께 챙기면 좋습니다"],
    emoji: "📣",
    tagline: "말로 길을 열어 주는 해설형",
    keywords: ["설득", "언어", "연결"],
    description:
      "복잡한 상황을 이해하기 쉬운 이야기로 바꿔 전달합니다. 서로 다른 입장을 하나의 문장으로 묶어 내는 재주가 있습니다.",
    style: "정보를 모아 맥락을 붙이고 사람들 앞에서 정리합니다.",
    shine: "의견이 갈려 번역과 중재가 필요할 때",
    rest: "말할 기회 없이 지시만 전달해야 할 때",
    together: "소통과 발표, 기획이 많은 환경",
  },
  boxer: {
    numeral: "IV",
    arcana: "힘 · Strength",
    name: "복서",
    species: "말 (짐말)",
    origin: "농장에서 가장 힘센 짐말입니다. ‘내가 더 열심히 일하겠다’를 신조로 삼고 누구보다 오래 일합니다.",
    role: "실행을 책임지고 현장을 지탱합니다.",
    strengths: ["맡은 일을 끝까지 해냅니다", "꾸준함으로 동료의 신뢰를 얻습니다", "어려운 일도 불평 없이 먼저 나섭니다"],
    cautions: ["쉬지 않고 일하다 지칠 수 있으니 스스로 쉼을 챙기면 좋습니다", "열심히 하는 동안 방향이 맞는지 한 번씩 확인하면 좋습니다", "내 기여를 말하지 않으면 다른 사람이 모를 수 있습니다"],
    emoji: "🐴",
    tagline: "묵묵히 끝까지 해내는 헌신형",
    keywords: ["성실", "책임", "지구력"],
    description:
      "\"내가 더 하겠다\"가 입버릇입니다. 조직의 바닥을 단단하게 받치는 사람이며, 약속한 일은 끝까지 합니다.",
    style: "말보다 행동으로, 맡은 일을 꾸준히 해냅니다.",
    shine: "누군가 꾸준히 해야 하는 긴 레이스에서",
    rest: "노력의 몫이 보이지 않거나 쉴 틈이 없을 때",
    together: "역할이 분명하고 기여를 알아봐 주는 팀",
  },
  benjamin: {
    numeral: "V",
    arcana: "은둔자 · The Hermit",
    name: "벤자민",
    species: "당나귀",
    origin: "농장에서 가장 나이 많은 당나귀입니다. 말수가 적고, 한 걸음 떨어져서 농장에서 일어나는 일을 모두 지켜봅니다.",
    role: "흐름을 기록하고 기억하며, 앞날을 미리 읽습니다.",
    strengths: ["거리를 두고 흐름 전체를 봅니다", "쉽게 흔들리지 않고 차분하게 판단합니다", "지나간 일을 기억해 같은 실수를 막습니다"],
    cautions: ["지켜보기만 하면 참여하지 않는 사람으로 오해받을 수 있습니다", "알고 있는 것을 말할 때를 놓칠 수 있습니다", "신중함이 길어지면 기회가 지나갈 수 있습니다"],
    emoji: "🫏",
    tagline: "한 발 떨어져 읽어내는 관찰형",
    keywords: ["통찰", "거리 두기", "장기 시야"],
    description:
      "한 걸음 물러나 전체 흐름을 봅니다. 쉽게 흥분하지 않고 오래 지켜본 사람의 감각으로 판세를 읽습니다.",
    style: "많이 보고 적게 말하며, 필요한 순간에 짧게 짚습니다.",
    shine: "혼란 속에서 흐름과 패턴을 읽어야 할 때",
    rest: "즉각적인 입장 표명을 계속 요구받을 때",
    together: "각자의 속도를 존중하는 느슨하고 깊은 관계",
  },
  sheep: {
    numeral: "VI",
    arcana: "운명의 수레바퀴 · Wheel of Fortune",
    name: "양떼",
    species: "양",
    origin: "무리 지어 함께 움직이는 양들입니다. 다 함께 같은 목소리를 내며 농장의 분위기를 만듭니다.",
    role: "합의된 내용을 퍼뜨리고 공동체의 결속을 만듭니다.",
    strengths: ["공동체의 분위기에 빠르게 맞춥니다", "함께하는 사람들에게 안정감을 줍니다", "갈등을 줄이고 같은 속도로 움직이게 돕습니다"],
    cautions: ["다수의 흐름에 맞추다 보면 내 의견을 말할 기회를 놓칠 수 있습니다", "전해 들은 내용은 한 번 더 확인하면 좋습니다", "혼자 결정해야 할 때 부담을 크게 느낄 수 있습니다"],
    emoji: "🐑",
    tagline: "흐름과 함께 가는 어울림형",
    keywords: ["조화", "공감대", "안정"],
    description:
      "분위기와 다수의 방향을 잘 읽고 맞춰 갑니다. 공동체가 같은 속도로 움직일 수 있도록 완충 역할을 합니다.",
    style: "주변과 보조를 맞추며 합의된 방향으로 부드럽게 움직입니다.",
    shine: "함께 호흡을 맞춰야 하는 단체전과 행사",
    rest: "혼자 입장을 정해 홀로 서야 할 때",
    together: "소속감이 있고 서로를 챙기는 공동체",
  },
};

export type AbcInfo = CardInfo;

export const abcTypes: Record<Abc, AbcInfo> = {
  A: {
    numeral: "A",
    arcana: "불꽃 · Wands",
    name: "A형",
    role: "옳다고 믿는 방향을 지키고, 공동체의 기준을 세웁니다.",
    strengths: ["이익보다 원칙을 먼저 생각합니다", "공동체 전체의 이익을 함께 봅니다", "신념이 분명해서 쉽게 흔들리지 않습니다"],
    cautions: ["원칙을 강하게 지킬수록 현실적인 조건을 놓칠 수 있습니다", "나와 기준이 다른 사람을 이해하기 어려울 수 있습니다", "기대와 다른 결과에 크게 실망하고 지칠 수 있습니다"],
    emoji: "🔥",
    tagline: "가치를 앞세우는 신념형",
    keywords: ["의미", "신념", "일관성"],
    description:
      "행동의 기준이 의미와 가치입니다. 이익이 걸려 있어도 내 신념과 맞는지를 먼저 따집니다.",
    style: "이게 무엇을 위한 일인지 확인한 뒤 움직입니다.",
    shine: "가치가 분명한 일에 몰입할 때",
    rest: "의미 없이 결과만 요구받을 때",
    together: "미션과 방향이 분명한 조직",
  },
  B: {
    numeral: "B",
    arcana: "금화 · Pentacles",
    name: "B형",
    role: "현실적인 조건을 따져 일이 실제로 굴러가게 만듭니다.",
    strengths: ["현실을 빠르게 파악하고 실익을 계산합니다", "성과와 결과를 분명하게 챙깁니다", "상황이 바뀌면 유연하게 방향을 바꿉니다"],
    cautions: ["당장의 이익에 집중하다 장기적인 신뢰를 놓칠 수 있습니다", "계산이 앞서면 주변에서 진심을 오해할 수 있습니다", "유연하게 움직이는 만큼 일관성이 흐려 보일 수 있습니다"],
    emoji: "🪙",
    tagline: "이익을 앞세우는 현실형",
    keywords: ["생존", "성과", "안정"],
    description:
      "행동의 기준이 나와 내 쪽의 이익, 안정입니다. 사람이라면 누구나 가진 기본 동기이며 현실을 단단히 붙잡는 힘입니다.",
    style: "얻는 것과 드는 것을 따져 효율적으로 움직입니다.",
    shine: "자원을 배분하고 성과를 만들어야 할 때",
    rest: "이익의 기준 없이 모호하게 일이 흘러갈 때",
    together: "보상과 성장이 분명한 환경",
  },
  C: {
    numeral: "C",
    arcana: "절제 · Temperance",
    name: "C형",
    role: "가치와 이익 사이에서 균형을 잡고, 서로 다른 입장을 조율합니다.",
    strengths: ["명분과 실리를 함께 챙깁니다", "원칙을 지키면서도 현실적인 해법을 찾습니다", "서로 다른 입장 사이에서 접점을 만듭니다"],
    cautions: ["양쪽을 모두 챙기다 결정이 늦어질 수 있습니다", "두 기준 사이에서 스스로 갈등하며 지칠 수 있습니다", "양쪽 모두에게 애매한 입장으로 보일 수 있습니다"],
    emoji: "⚖️",
    tagline: "가치와 이익이 겹치는 교집합형",
    keywords: ["균형", "현실 감각", "조율"],
    description:
      "A와 B가 겹치는 교집합입니다. 뜻을 품으면서도 생존해야 한다는 현실 감각을 함께 갖고 있습니다.",
    style: "가치와 이익의 접점을 찾아 둘을 함께 만족시키는 길을 찾습니다.",
    shine: "서로 다른 입장 사이에서 접점을 만들 때",
    rest: "한쪽 입장을 선택하라고 요구받을 때",
    together: "다양한 입장이 공존하는 팀",
  },
};

export const mbtiLetters: Record<MbtiLetter, { name: string; text: string }> = {
  E: { name: "외향(E)", text: "사람들 속에서 에너지를 얻고 밖으로 표현하며 생각합니다." },
  I: { name: "내향(I)", text: "혼자만의 시간에 에너지를 채우고 안에서 생각을 정리합니다." },
  S: { name: "감각(S)", text: "구체적인 사실과 경험, 검증된 방식을 신뢰합니다." },
  N: { name: "직관(N)", text: "의미와 가능성, 흐름을 먼저 읽고 새로운 연결을 찾습니다." },
  T: { name: "사고(T)", text: "기준과 논리를 중심으로 판단하는 편입니다." },
  F: { name: "감정(F)", text: "사람과 관계, 마음의 결을 중심으로 판단하는 편입니다." },
  J: { name: "판단(J)", text: "계획과 마감을 정하고 정리된 상태에서 편안함을 느낍니다." },
  P: { name: "인식(P)", text: "상황에 맞게 유연하게 바꾸며 열어 둔 채로 움직입니다." },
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

/* ---------- 빅5 (Mini-IPIP 20문항, 공개 도메인 IPIP 문항의 자체 번역) ---------- */

export type Big5Trait = "O" | "C" | "E" | "A" | "N";

export interface Big5Statement {
  id: string;
  trait: Big5Trait;
  keyed: 1 | -1; // -1이면 역채점
  text: string;
}

export const big5Statements: Big5Statement[] = [
  { id: "b1", trait: "E", keyed: 1, text: "모임에서 분위기를 띄우는 편이다." },
  { id: "b2", trait: "A", keyed: 1, text: "다른 사람의 감정에 공감한다." },
  { id: "b3", trait: "C", keyed: 1, text: "해야 할 일은 바로 처리한다." },
  { id: "b4", trait: "N", keyed: 1, text: "기분 변화가 잦은 편이다." },
  { id: "b5", trait: "O", keyed: 1, text: "상상력이 풍부하다." },
  { id: "b6", trait: "E", keyed: -1, text: "말을 많이 하지 않는 편이다." },
  { id: "b7", trait: "A", keyed: -1, text: "다른 사람의 고민에는 크게 관심이 가지 않는다." },
  { id: "b8", trait: "C", keyed: -1, text: "물건을 제자리에 두는 것을 자주 잊는다." },
  { id: "b9", trait: "N", keyed: -1, text: "대부분의 시간 동안 느긋하다." },
  { id: "b10", trait: "O", keyed: -1, text: "추상적인 개념에는 관심이 가지 않는다." },
  { id: "b11", trait: "E", keyed: 1, text: "모임에서 여러 사람과 두루 이야기한다." },
  { id: "b12", trait: "A", keyed: 1, text: "다른 사람의 감정을 함께 느낀다." },
  { id: "b13", trait: "C", keyed: 1, text: "정돈된 상태를 좋아한다." },
  { id: "b14", trait: "N", keyed: 1, text: "작은 일에도 마음이 쉽게 흔들린다." },
  { id: "b15", trait: "O", keyed: -1, text: "추상적인 개념은 이해하기 어렵다." },
  { id: "b16", trait: "E", keyed: -1, text: "주로 뒤쪽에 조용히 머무는 편이다." },
  { id: "b17", trait: "A", keyed: -1, text: "다른 사람에게 별로 관심이 없는 편이다." },
  { id: "b18", trait: "C", keyed: -1, text: "일을 어수선하게 벌여 놓곤 한다." },
  { id: "b19", trait: "N", keyed: -1, text: "울적함을 느끼는 일이 드물다." },
  { id: "b20", trait: "O", keyed: -1, text: "상상력이 풍부한 편은 아니다." },
];

// 양 끝 모두 중립적으로 서술 (높고 낮음에 우열 없음)
export const big5Traits: Record<
  Big5Trait,
  { name: string; low: string; high: string; lowText: string; highText: string; midText: string }
> = {
  O: {
    name: "개방성",
    low: "익숙한 길",
    high: "새로운 길",
    lowText: "검증되고 익숙한 방식에서 안정감과 깊이를 찾습니다.",
    highText: "새로운 생각과 경험, 상상 속에서 에너지를 얻습니다.",
    midText: "익숙함과 새로움 사이를 상황에 맞게 오갑니다.",
  },
  C: {
    name: "성실성",
    low: "즉흥과 유연",
    high: "계획과 정돈",
    lowText: "계획에 묶이기보다 흐름에 맞춰 유연하게 움직입니다.",
    highText: "계획을 세우고 정돈된 상태로 차근차근 해 나갑니다.",
    midText: "필요할 때는 계획적으로, 평소에는 유연하게 움직입니다.",
  },
  E: {
    name: "외향성",
    low: "조용한 집중",
    high: "활발한 교류",
    lowText: "조용한 환경에서 깊이 집중하며 에너지를 채웁니다.",
    highText: "사람들과 어울리고 교류하며 에너지를 얻습니다.",
    midText: "혼자의 시간과 함께하는 시간을 고르게 즐깁니다.",
  },
  A: {
    name: "친화성",
    low: "독립적 판단",
    high: "공감과 협력",
    lowText: "분위기에 휩쓸리기보다 스스로의 기준으로 판단합니다.",
    highText: "다른 사람의 마음을 살피며 함께 가는 길을 찾습니다.",
    midText: "공감과 독립적인 판단 사이에서 균형을 잡습니다.",
  },
  N: {
    name: "정서 민감성",
    low: "차분한 안정",
    high: "섬세한 반응",
    lowText: "감정의 파도가 잔잔해 흔들림 없이 상황을 받아들입니다.",
    highText: "작은 변화도 섬세하게 감지하고 깊이 느낍니다.",
    midText: "상황에 따라 차분하기도, 섬세하게 반응하기도 합니다.",
  },
};

export const big5Order: Big5Trait[] = ["O", "C", "E", "A", "N"];

export interface Big5Result {
  trait: Big5Trait;
  score: number; // 0~1
  level: "low" | "mid" | "high";
}

export function calcBig5(answers: Record<string, number>): Big5Result[] {
  return big5Order.map((trait) => {
    const items = big5Statements.filter((s) => s.trait === trait);
    const raw = items.reduce((acc, s) => {
      const v = answers[s.id] ?? 3;
      return acc + (s.keyed === 1 ? v : 6 - v);
    }, 0); // 4~20
    const score = (raw - items.length) / (items.length * 4);
    const level = score >= 0.6 ? "high" : score <= 0.4 ? "low" : "mid";
    return { trait, score, level };
  });
}

export function big5Text(r: Big5Result) {
  const t = big5Traits[r.trait];
  return r.level === "high" ? t.highText : r.level === "low" ? t.lowText : t.midText;
}

export function big5Pole(r: Big5Result) {
  const t = big5Traits[r.trait];
  return r.level === "high" ? t.high : r.level === "low" ? t.low : `${t.low}·${t.high} 균형`;
}
