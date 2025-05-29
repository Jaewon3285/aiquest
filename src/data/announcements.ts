import { Announcement, Banner, AICombination } from "@/types/announcement";

// 초기 공지사항 데이터
export const initialAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "AI Quest Hub에 오신 것을 환영합니다",
    content: `# AI Quest Hub에 오신 것을 환영합니다!

안녕하세요! AI Quest Hub는 다양한 AI 서비스를 탐색하고 자신에게 맞는 AI 조합을 찾을 수 있는 플랫폼입니다.

## 주요 기능

### 🤖 AI 서비스 탐색
- 50개 이상의 다양한 AI 서비스 정보
- 카테고리별 분류 및 검색 기능
- 실시간 업데이트 정보

### 🔗 AI 조합 워크플로우
- 여러 AI 서비스를 연결한 효율적인 워크플로우
- 단계별 가이드 제공
- 실제 사용 사례 및 팁

### 🎮 게임화 요소
- 퀘스트 시스템으로 재미있게 학습
- 레벨업과 뱃지 수집
- 개인 맞춤형 추천

지금 바로 AI의 세계를 탐험해보세요!`,
    author: "AI Quest Hub 팀",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
    published: true,
    slug: "welcome",
  },
  {
    id: "2",
    title: "직무별 AI 도구 추천",
    content: `# 직무별 AI 도구 추천

각 직무에 맞는 AI 도구를 소개합니다.

## 📈 마케터를 위한 AI 도구

### 콘텐츠 제작
- **ChatGPT**: 블로그 글, 광고 문구 작성
- **Jasper**: 마케팅 콘텐츠 전문 생성
- **Copy.ai**: 다양한 마케팅 문구 템플릿

### 이미지 제작
- **Midjourney**: 고품질 마케팅 이미지
- **DALL-E 3**: 브랜드에 맞는 이미지 생성
- **Canva AI**: 소셜미디어용 디자인

## 🎨 디자이너를 위한 AI 도구

### 디자인 생성
- **Adobe Firefly**: 전문적인 그래픽 디자인
- **Uizard**: UI/UX 디자인 자동 생성
- **Microsoft Designer**: 빠른 디자인 프로토타입

### 3D 및 고급 디자인
- **NVIDIA Omniverse**: 3D 디자인 및 협업
- **Stable Diffusion**: 커스터마이징 가능한 이미지 생성

## 💻 개발자를 위한 AI 도구

### 코드 생성 및 지원
- **GitHub Copilot**: 실시간 코드 자동완성
- **ChatGPT**: 코드 리뷰 및 디버깅
- **AutoGPT**: 자율적인 개발 작업

### 클라우드 및 MLOps
- **Google AI Platform**: 머신러닝 개발 및 배포
- **AWS SageMaker**: 엔드투엔드 ML 플랫폼

각 도구의 자세한 정보는 서비스 페이지에서 확인하실 수 있습니다.`,
    author: "AI Quest Hub 팀",
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z",
    published: true,
    slug: "job-tools",
  },
  {
    id: "3",
    title: "소상공인을 위한 AI 활용법",
    content: `# 소상공인을 위한 AI 활용법

작은 비즈니스도 AI로 큰 변화를 만들 수 있습니다.

## 🏪 매장 운영 최적화

### 고객 서비스 개선
- **ChatGPT**: 고객 문의 자동 응답 시스템
- **Character.AI**: 브랜드 맞춤형 챗봇 캐릭터
- **Grammarly**: 전문적인 고객 소통 문구

### 마케팅 자동화
- **Jasper**: 소셜미디어 게시물 자동 생성
- **Copy.ai**: 이벤트 및 프로모션 문구
- **Canva AI**: 매장 홍보 이미지 제작

## 📊 비즈니스 분석

### 데이터 활용
- **ChatGPT Data Analyst**: 매출 데이터 분석
- **Browse AI**: 경쟁사 정보 모니터링
- **Zapier AI**: 업무 프로세스 자동화

## 💰 비용 절약 팁

### 무료 도구 활용
1. **Google Translate**: 다국어 고객 대응
2. **Adobe Podcast AI**: 매장 홍보 오디오 제작
3. **Character.AI**: 무료 고객 상담 봇

### 저비용 고효율 조합
- ChatGPT + Canva AI: 완전한 마케팅 솔루션
- DeepL + Copy.ai: 다국어 마케팅 자료
- Notion AI + Zapier: 업무 관리 자동화

## 🚀 시작하기

1. **1단계**: 가장 시급한 업무 영역 파악
2. **2단계**: 해당 영역의 AI 도구 선택
3. **3단계**: 무료 버전으로 테스트
4. **4단계**: 효과 확인 후 유료 전환 고려

작은 시작이 큰 변화를 만듭니다. 지금 바로 AI로 비즈니스를 성장시켜보세요!`,
    author: "AI Quest Hub 팀",
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z",
    published: true,
    slug: "small-business",
  },
];

// 초기 배너 데이터
export const initialBanners: Banner[] = [
  {
    id: "1",
    title: "AI Quest Hub에 오신 것을 환영합니다",
    description:
      "다양한 AI 서비스를 탐색하고 자신에게 맞는 AI 조합을 찾아보세요",
    bgColor: "from-blue-500 to-purple-600",
    link: "/announcements/welcome",
    announcement_id: "1",
    order: 1,
    active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "직무별 AI 도구 추천",
    description:
      "마케터, 디자이너, 개발자 등 직무에 맞는 AI 도구를 확인해보세요",
    bgColor: "from-green-500 to-teal-600",
    link: "/announcements/job-tools",
    announcement_id: "2",
    order: 2,
    active: true,
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z",
  },
  {
    id: "3",
    title: "소상공인을 위한 AI 활용법",
    description: "매장 홍보부터 고객 관리까지 AI로 비즈니스를 성장시키세요",
    bgColor: "from-orange-500 to-red-600",
    link: "/announcements/small-business",
    announcement_id: "3",
    order: 3,
    active: true,
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z",
  },
];

// 초기 AI 조합 데이터
export const initialAICombinations: AICombination[] = [
  {
    id: "1",
    name: "블로그 콘텐츠 제작 워크플로우",
    description:
      "아이디어 발상부터 SEO 최적화된 블로그 게시물 작성까지 완전 자동화",
    category: "콘텐츠 제작",
    services: ["ChatGPT", "Midjourney", "Grammarly AI"],
    workflow_steps: [
      {
        step_number: 1,
        service_name: "ChatGPT",
        action: "주제 및 키워드 발굴",
        description:
          "특정 분야의 트렌딩 주제와 SEO 키워드를 분석하여 블로그 주제 아이디어를 생성합니다.",
        output_to: "step2",
        tips: "'2024년 [분야] 트렌드 분석 및 블로그 주제 10개 추천해줘'와 같이 구체적으로 요청하세요.",
      },
      {
        step_number: 2,
        service_name: "ChatGPT",
        action: "블로그 글 구조 및 초안 작성",
        description: "선택한 주제에 대한 상세한 개요와 초안을 작성합니다.",
        input_from: "step1",
        output_to: "step3",
        tips: "목차, 소제목, 핵심 내용을 포함한 완전한 구조를 요청하세요.",
      },
      {
        step_number: 3,
        service_name: "Midjourney",
        action: "블로그 썸네일 및 삽입 이미지 생성",
        description: "블로그 내용에 어울리는 고품질 이미지를 생성합니다.",
        input_from: "step2",
        output_to: "step4",
        tips: "블로그 주제와 톤앤매너에 맞는 스타일을 지정하여 일관성 있는 이미지를 생성하세요.",
      },
      {
        step_number: 4,
        service_name: "Grammarly AI",
        action: "문법 검토 및 글쓰기 개선",
        description: "작성된 블로그 글의 문법, 스타일, 가독성을 개선합니다.",
        input_from: "step2",
        tips: "전문적인 톤으로 설정하고 SEO 최적화 제안도 함께 받으세요.",
      },
    ],
    difficulty: "beginner",
    estimated_time: "2-3시간",
    output_type: "완성된 블로그 게시물",
    tags: ["블로그", "콘텐츠", "SEO", "마케팅"],
    rating: 4.8,
    reviews_count: 156,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
    creator: "AI 콘텐츠 전문가",
  },
  {
    id: "2",
    name: "다국어 마케팅 자료 제작",
    description:
      "하나의 마케팅 메시지를 여러 언어와 문화에 맞게 현지화하는 완전한 워크플로우",
    category: "마케팅",
    services: ["ChatGPT", "DeepL Translator", "DALL-E 3", "Copy.ai"],
    workflow_steps: [
      {
        step_number: 1,
        service_name: "ChatGPT",
        action: "마케팅 메시지 전략 수립",
        description:
          "타겟 고객과 브랜드 포지셔닝을 분석하여 핵심 마케팅 메시지를 개발합니다.",
        output_to: "step2",
        tips: "브랜드 가치, 타겟 고객, 경쟁사 분석을 포함한 종합적인 전략을 요청하세요.",
      },
      {
        step_number: 2,
        service_name: "Copy.ai",
        action: "원본 마케팅 콘텐츠 작성",
        description:
          "다양한 채널용 마케팅 콘텐츠를 작성합니다 (광고, 소셜미디어, 이메일 등).",
        input_from: "step1",
        output_to: "step3",
        tips: "각 채널별 특성에 맞는 톤앤매너와 길이로 콘텐츠를 생성하세요.",
      },
      {
        step_number: 3,
        service_name: "DeepL Translator",
        action: "다국어 번역",
        description: "원본 콘텐츠를 타겟 시장의 언어로 정확하게 번역합니다.",
        input_from: "step2",
        output_to: "step4",
        tips: "문맥과 뉘앙스를 고려한 자연스러운 번역을 위해 문단 단위로 번역하세요.",
      },
      {
        step_number: 4,
        service_name: "ChatGPT",
        action: "문화적 현지화 검토",
        description:
          "번역된 콘텐츠가 현지 문화와 관습에 적합한지 검토하고 수정합니다.",
        input_from: "step3",
        output_to: "step5",
        tips: "각 국가의 문화적 민감성, 법적 규제, 마케팅 관습을 고려한 검토를 요청하세요.",
      },
      {
        step_number: 5,
        service_name: "DALL-E 3",
        action: "현지화된 비주얼 콘텐츠 생성",
        description:
          "각 시장에 맞는 문화적으로 적절한 이미지와 그래픽을 생성합니다.",
        input_from: "step4",
        tips: "현지 문화의 색상, 상징, 인물 등을 고려한 이미지를 생성하세요.",
      },
    ],
    difficulty: "intermediate",
    estimated_time: "4-6시간",
    output_type: "다국어 마케팅 캠페인 패키지",
    tags: ["마케팅", "번역", "현지화", "글로벌"],
    rating: 4.6,
    reviews_count: 89,
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z",
    creator: "글로벌 마케팅 전문가",
  },
  {
    id: "3",
    name: "팟캐스트 제작 완전 자동화",
    description:
      "대본 작성부터 음성 생성, 편집까지 팟캐스트 제작의 모든 과정을 자동화",
    category: "오디오 콘텐츠",
    services: ["ChatGPT", "ElevenLabs", "Adobe Podcast AI", "Descript"],
    workflow_steps: [
      {
        step_number: 1,
        service_name: "ChatGPT",
        action: "팟캐스트 기획 및 대본 작성",
        description: "주제 선정, 에피소드 구성, 상세 대본을 작성합니다.",
        output_to: "step2",
        tips: "타겟 청취자, 에피소드 길이, 톤앤매너를 명확히 지정하여 대본을 요청하세요.",
      },
      {
        step_number: 2,
        service_name: "ElevenLabs",
        action: "AI 음성 생성",
        description: "작성된 대본을 자연스러운 AI 음성으로 변환합니다.",
        input_from: "step1",
        output_to: "step3",
        tips: "브랜드 이미지에 맞는 음성 톤을 선택하고, 감정 표현을 적절히 조절하세요.",
      },
      {
        step_number: 3,
        service_name: "Adobe Podcast AI",
        action: "오디오 품질 향상",
        description:
          "생성된 음성의 품질을 향상시키고 배경 노이즈를 제거합니다.",
        input_from: "step2",
        output_to: "step4",
        tips: "스튜디오 품질의 사운드를 위해 노이즈 제거와 음성 개선을 모두 적용하세요.",
      },
      {
        step_number: 4,
        service_name: "Descript",
        action: "팟캐스트 편집 및 마무리",
        description: "인트로/아웃트로 추가, 음악 삽입, 최종 편집을 수행합니다.",
        input_from: "step3",
        tips: "브랜드 음악과 일관된 포맷을 사용하여 전문적인 팟캐스트를 완성하세요.",
      },
    ],
    difficulty: "advanced",
    estimated_time: "3-4시간",
    output_type: "완성된 팟캐스트 에피소드",
    tags: ["팟캐스트", "오디오", "콘텐츠", "자동화"],
    rating: 4.7,
    reviews_count: 67,
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z",
    creator: "오디오 콘텐츠 전문가",
  },
  {
    id: "4",
    name: "소셜미디어 콘텐츠 대량 생산",
    description:
      "하나의 아이디어로 인스타그램, 페이스북, 트위터 등 모든 플랫폼용 콘텐츠를 동시 생성",
    category: "소셜미디어",
    services: ["ChatGPT", "Midjourney", "Canva AI", "Copy.ai"],
    workflow_steps: [
      {
        step_number: 1,
        service_name: "ChatGPT",
        action: "콘텐츠 전략 및 캘린더 수립",
        description:
          "브랜드 목표에 맞는 콘텐츠 전략과 월간 콘텐츠 캘린더를 작성합니다.",
        output_to: "step2",
        tips: "타겟 고객의 관심사와 각 플랫폼의 특성을 고려한 전략을 요청하세요.",
      },
      {
        step_number: 2,
        service_name: "Copy.ai",
        action: "플랫폼별 텍스트 콘텐츠 생성",
        description:
          "각 소셜미디어 플랫폼의 특성에 맞는 텍스트 콘텐츠를 대량 생성합니다.",
        input_from: "step1",
        output_to: "step3",
        tips: "인스타그램용 캡션, 트위터용 짧은 글, 페이스북용 긴 글 등을 구분하여 생성하세요.",
      },
      {
        step_number: 3,
        service_name: "Midjourney",
        action: "브랜드 일관성 있는 이미지 생성",
        description:
          "브랜드 가이드라인에 맞는 일관된 스타일의 이미지를 대량 생성합니다.",
        input_from: "step2",
        output_to: "step4",
        tips: "브랜드 컬러와 스타일을 프롬프트에 포함하여 일관성 있는 비주얼을 만드세요.",
      },
      {
        step_number: 4,
        service_name: "Canva AI",
        action: "플랫폼별 포맷 최적화",
        description:
          "생성된 이미지를 각 플랫폼의 최적 크기와 형태로 변환합니다.",
        input_from: "step3",
        tips: "인스타그램 스토리, 피드, 페이스북 커버 등 각 용도에 맞는 크기로 조정하세요.",
      },
    ],
    difficulty: "intermediate",
    estimated_time: "2-3시간",
    output_type: "한 달치 소셜미디어 콘텐츠 패키지",
    tags: ["소셜미디어", "마케팅", "콘텐츠", "브랜딩"],
    rating: 4.5,
    reviews_count: 134,
    created_at: "2024-01-04T00:00:00Z",
    updated_at: "2024-01-04T00:00:00Z",
    creator: "소셜미디어 전문가",
  },
  {
    id: "5",
    name: "온라인 강의 제작 자동화",
    description:
      "강의 기획부터 영상 제작, 자료 생성까지 온라인 강의 제작의 전 과정을 자동화",
    category: "교육 콘텐츠",
    services: ["ChatGPT", "Gamma", "Synthesia", "ElevenLabs"],
    workflow_steps: [
      {
        step_number: 1,
        service_name: "ChatGPT",
        action: "강의 커리큘럼 및 상세 내용 기획",
        description:
          "학습 목표에 맞는 체계적인 커리큘럼과 각 챕터별 상세 내용을 기획합니다.",
        output_to: "step2",
        tips: "학습자 수준, 학습 목표, 예상 학습 시간을 명확히 하여 커리큘럼을 요청하세요.",
      },
      {
        step_number: 2,
        service_name: "Gamma",
        action: "강의 슬라이드 및 자료 생성",
        description:
          "기획된 내용을 바탕으로 전문적인 강의 슬라이드와 학습 자료를 생성합니다.",
        input_from: "step1",
        output_to: "step3",
        tips: "시각적 요소와 인포그래픽을 활용하여 이해하기 쉬운 슬라이드를 만드세요.",
      },
      {
        step_number: 3,
        service_name: "ChatGPT",
        action: "강의 스크립트 작성",
        description: "각 슬라이드에 맞는 상세한 강의 스크립트를 작성합니다.",
        input_from: "step2",
        output_to: "step4",
        tips: "자연스러운 말투와 적절한 예시를 포함한 스크립트를 요청하세요.",
      },
      {
        step_number: 4,
        service_name: "Synthesia",
        action: "AI 강사 영상 생성",
        description:
          "작성된 스크립트를 바탕으로 AI 아바타가 진행하는 강의 영상을 생성합니다.",
        input_from: "step3",
        output_to: "step5",
        tips: "전문적이고 친근한 아바타를 선택하여 학습자의 집중도를 높이세요.",
      },
      {
        step_number: 5,
        service_name: "ElevenLabs",
        action: "고품질 내레이션 생성",
        description:
          "필요시 추가 내레이션이나 오디오 콘텐츠를 고품질로 생성합니다.",
        input_from: "step3",
        tips: "강의 주제에 맞는 전문적인 음성 톤을 선택하세요.",
      },
    ],
    difficulty: "advanced",
    estimated_time: "6-8시간",
    output_type: "완성된 온라인 강의 패키지",
    tags: ["교육", "강의", "영상", "자동화"],
    rating: 4.9,
    reviews_count: 78,
    created_at: "2024-01-05T00:00:00Z",
    updated_at: "2024-01-05T00:00:00Z",
    creator: "교육 콘텐츠 전문가",
  },
];
