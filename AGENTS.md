# AGENTS.md

에이전트(Codex, Claude 등)가 이 저장소에서 작업할 때 먼저 읽는 안내입니다.
**작업을 시작하기 전에 `docs/HANDOFF.md`를 반드시 읽으세요.** 기획 배경, 원칙, 코드 구조, 협업 규칙이 모두 들어 있습니다.

## 프로젝트
- React 18 + Vite + TypeScript + Tailwind, shadcn/ui 컴포넌트(`src/components/ui`)
- 성격 테스트: `/farm-test` → `src/components/farm-quiz/`, 데이터·채점은 `src/data/farmQuiz.ts`

## 명령
- 설치: `npm ci`
- 타입 검사: `npx tsc --noEmit -p .`
- 빌드: `npx vite build`
- 개발 서버: `npx vite`

## 진행 중인 작업
- 전체 맥락과 남은 작업: `docs/HANDOFF.md`
- 카드 일러스트 생성: `docs/codex-handoff-farm-images.md`를 따르세요.

## 원칙
- 근거는 논문과 검증된 측정 도구 같은 학술 자료로 둡니다. 근거 목록은 `docs/EVIDENCE.md`에 있습니다.
- 사용자가 요청하기 전에는 문항 수를 줄이지 않습니다.
- 테스트의 모든 유형 설명은 선악·우열 판단 없이 중립적으로 씁니다.
- 실존 정치인 이름·얼굴, 생존 작가 이름을 문구나 이미지 프롬프트에 넣지 않습니다.
- API 키 등 비밀 값은 파일에 쓰지 말고 환경 변수로만 다룹니다.
