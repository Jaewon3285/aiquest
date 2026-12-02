# 동물농장 × ABC 테스트 — 카드 일러스트 프롬프트

Claude 또는 ChatGPT 이미지 생성에 그대로 붙여 넣어 쓰는 프롬프트입니다.
만든 그림은 `public/farm/` 폴더에 아래 파일명으로 넣으면 카드에 자동으로 들어갑니다.
파일이 없으면 기존 SVG 그림이 대신 나옵니다.

## 규격

| 항목 | 값 |
|---|---|
| 형식 | PNG (배경 투명 권장, 아니면 크림색 `#FBF7EC`) |
| 크기 | 1024 × 1024 정사각형 |
| 구도 | 캐릭터 1개(양떼는 3마리) 가운데, 전신, 여백 넉넉히 |
| 금지 | 글자, 테두리, 그림자 배경, 그라데이션 |

| 파일명 | 카드 |
|---|---|
| `napoleon.png` | I 나폴레옹 |
| `snowball.png` | II 스노볼 |
| `squealer.png` | III 스퀼러 |
| `boxer.png` | IV 복서 |
| `benjamin.png` | V 벤자민 |
| `sheep.png` | VI 양떼 |
| `abc-a.png` | A형 (불꽃) |
| `abc-b.png` | B형 (동전) |
| `abc-c.png` | C형 (저울) |
| `compass.png` | 성향 지표 배지 (나침반) |

## 공통 스타일 문구

가스파드 작가의 『선천적 얼간이들』 화풍을 참고하되, 생존 작가 이름을 넣으면 거절되거나 결과가 들쭉날쭉할 수 있어 **화풍의 특징만 문장으로** 풀었습니다. 모든 프롬프트 끝에 이 문단을 붙이세요.

```
Style: minimalist Korean webtoon doodle. Thin, slightly wobbly black ink pen lines,
simple rounded bodies, tiny dot eyes or half-closed deadpan eyes, dry absurd humor,
small sweat drops and simple motion lines. Mostly black-and-white line art with one or
two flat muted accent colors, no shading, no gradients, no texture.
Single character, full body, centered, generous empty space around it.
Plain cream background (#FBF7EC) or transparent. No text, no letters, no border, no frame.
The character should look endearing and neutral — not evil, not heroic.
```

## 캐릭터별 프롬프트

### I 나폴레옹 — `napoleon.png`
```
A chubby pink pig standing upright, wearing a small slightly crooked golden crown and a
short red cape. One eyebrow raised, half-closed deadpan eyes, calmly pointing forward with
one hoof as if deciding where everyone should go. Tiny motion lines near the hoof.
```

### II 스노볼 — `snowball.png`
```
A light pink pig standing upright with big shiny earnest eyes, holding up a small flag with
a yellow star on it, mouth slightly open as if about to propose an idea. A few small
sparkle marks around its head.
```

### III 스퀼러 — `squealer.png`
```
A small round pink pig holding a white megaphone up to its snout, dot eyes, very
matter-of-fact expression. Three curved sound lines coming out of the megaphone.
```

### IV 복서 — `boxer.png`
```
A sturdy brown work horse walking forward, carrying a cardboard box tied on its back,
wearing a red headband. Determined straight eyebrows, two small sweat drops flying off
its head. Earnest, hard-working mood.
```

### V 벤자민 — `benjamin.png`
```
An old grey donkey with very long upright ears, sitting down calmly. Half-closed
expressionless eyes, mouth a flat line. A small speech bubble next to it containing only
three dots (…), drawn as dots not text.
```

### VI 양떼 — `sheep.png`
```
Three fluffy white sheep with black faces standing in a row, the front one larger and the
two behind smaller. All three have identical blank white dot eyes and look in the same
direction. A small wavy line near them suggesting they are bleating in unison.
```

### A형 — `abc-a.png`
```
A single orange flame character with a smaller yellow inner flame, two tiny black dot eyes
on the inner flame, calm and steady expression.
```

### B형 — `abc-b.png`
```
A single round gold coin character with half-closed deadpan eyes and a flat mouth, one
small sweat drop on its side.
```

### C형 — `abc-c.png`
```
A simple balance scale perfectly level, a small orange flame sitting on the left pan and a
small gold coin on the right pan, two tiny dot eyes at the top of the scale's pillar.
```

### 나침반 — `compass.png`
```
A simple round compass seen from the front, red-and-white needle, plain cream face,
small and iconic, no letters.
```

## 팁
- 한 대화에서 `napoleon.png`를 먼저 만들고 "같은 화풍으로 다음 캐릭터"라고 이어 가면 6장의 톤이 맞습니다.
- 배경이 크림색으로 나오면 그대로 써도 카드 배경과 자연스럽게 어울립니다.
- 넣은 뒤 `/farm-test` 결과 화면과 아래 "전체 카드 둘러보기"에서 바로 확인할 수 있습니다.
