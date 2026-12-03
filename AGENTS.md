# AGENTS.md

에이전트(Codex, Claude 등)가 이 저장소에서 작업할 때 먼저 읽는 안내입니다.

## 프로젝트
- React 18 + Vite + TypeScript + Tailwind, shadcn/ui 컴포넌트(`src/components/ui`)
- 성격 테스트: `/farm-test` → `src/components/farm-quiz/`, 데이터·채점은 `src/data/farmQuiz.ts`

## 명령
- 설치: `npm ci`
- 타입 검사: `npx tsc --noEmit -p .`
- 빌드: `npx vite build`
- 개발 서버: `npx vite`

## 진행 중인 작업
- 카드 일러스트 생성: `docs/codex-handoff-farm-images.md`를 따르세요.

## 원칙
- 테스트의 모든 유형 설명은 선악·우열 판단 없이 중립적으로 씁니다.
- 실존 정치인 이름·얼굴, 생존 작가 이름을 문구나 이미지 프롬프트에 넣지 않습니다.
- API 키 등 비밀 값은 파일에 쓰지 말고 환경 변수로만 다룹니다.
