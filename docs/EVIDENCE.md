# 근거 자료: 동물농장 × ABC 성격 테스트

이 문서는 테스트의 각 구성 요소가 어떤 학술 자료에 기대고 있는지, 그리고 근거가 어디까지 유효한지를 정리한 것입니다.
서지 정보(저자, 연도, 학술지, 권호, 쪽, DOI)는 2026-12-24에 PubMed, 학술지 사이트, 대학 저장소 등에서 대조해서 확인했습니다.
각 문헌의 **내용 요약은 초록과 2차 자료를 바탕으로 작성했습니다.** 공식 문서나 발표 자료에 인용하기 전에는 원문을 직접 확인해야 합니다.

---

## 1. 근거 등급

근거의 강도가 서로 다르기 때문에, 모든 자료에 등급을 붙여 구분합니다.

| 등급 | 의미 | 예시 |
|---|---|---|
| **A** | 동료 심사를 거쳐 신뢰도와 타당도가 검증된 측정 도구, 또는 반복 검증된 실증 연구 | Mini-IPIP, 한국어 BFI 타당화 연구 |
| **B** | 동료 심사를 거친 이론 연구나 개념 연구, 영향력이 큰 학술 모형 | 권력의 접근-억제 이론, 추종자 유형론, EVLN 모형 |
| **C** | 학계에서 고전으로 인정받는 저작이나 이론서 | 베버 『경제와 사회』, 허시먼 『이탈, 항의, 충성』 |
| **D** | 방송, 강연, 칼럼 | 유시민 작가의 새날·매불쇼 발언 |

**D등급 자료는 기획의 출발점으로만 쓰고, 테스트 결과의 근거로는 쓰지 않습니다.**

---

## 2. 구성 요소별 근거와 현재 상태

### 2.1 빅5 성격 5요인 (20문항) — 근거 등급 A

**현재 구현 상태:** Mini-IPIP 20문항을 제가 한국어로 옮겨서 쓰고 있습니다.

| 근거 | 등급 | 내용 |
|---|---|---|
| Donnellan et al. (2006) | A | 50문항 IPIP 5요인 척도를 20문항으로 줄인 Mini-IPIP를 개발했습니다. 다섯 편의 연구에서 요인별 4문항으로도 수용 가능한 내적 일관성과 타당도를 확인했습니다. |
| Goldberg et al. (2006) | A | IPIP 문항은 공공 영역(public domain)에 있으므로 허가나 비용 없이 복사, 수정, 번역, 사용할 수 있습니다. 이 테스트가 Mini-IPIP를 자유롭게 번역해 쓸 수 있는 법적 근거입니다. |
| 김지현, 김복환, 하문선 (2011) | A | 원본 BFI 44문항을 한국어로 번안해 청소년과 성인 720명에게 실시했습니다. 요인 구조가 영어판과 완전히 같지 않아서 요인별 3문항, 총 15문항의 간편형으로 축약했고, NEO-FFI와 모든 요인에서 의미 있는 상관을 확인했습니다. |
| Shin, Yoon 외 (2010) | A | 지역사회 노인 1,038명을 대상으로 한국어판 BFI(BFI-K)와 BFI-K-10의 신뢰도와 타당도를 검증했습니다. |

**한계와 권장 사항**
- Mini-IPIP의 **한국어 번역본은 이 프로젝트에서 처음 만든 것이며, 타당화 연구를 거치지 않았습니다.** 영어 원문의 신뢰도가 한국어 번역에도 그대로 유지된다고 보장할 수 없습니다.
- Mini-IPIP 원 논문에 대해서는 단축형과 원척도의 상관이 동일 문항을 공유하기 때문에 부풀려졌다는 비판이 있습니다(IPIP 공식 사이트의 Mini-IPIP 해설).
- 한국어 타당도를 우선한다면 두 가지 방법이 있습니다.
  1. 김지현 외(2011)의 간편형 한국어 BFI 15문항으로 바꿉니다. 다만 BFI는 IPIP와 달리 공공 영역 문항이 아니므로, 사용 조건(비상업 연구용 무료 여부 등)을 원저자 측에 확인해야 합니다.
  2. Mini-IPIP 번역본을 유지하면서 아래 4장의 절차로 자체 타당화를 진행합니다.

### 2.2 MBTI식 4지표 (16문항) — 근거 등급 C에서 D 사이 (자체 제작 문항)

**현재 구현 상태:** E/I, S/N, T/F, J/P 축마다 4문항을 제가 직접 만들었고, 결과를 네 글자 유형으로 나눕니다. 화면에는 공식 MBTI 검사가 아니라고 표기했습니다.

| 근거 | 등급 | 내용 |
|---|---|---|
| McCrae & Costa (1989) | A | 성인 468명의 자료로 MBTI를 5요인 모형과 비교했습니다. MBTI가 뚜렷하게 구분되는 **유형(type)**을 측정한다는 주장은 지지되지 않았고, 네 지표는 서로 비교적 독립적인 **연속 차원**으로 보는 것이 적절하다고 결론지었습니다. 네 지표는 각각 5요인 중 네 요인(외향성, 개방성, 친화성, 성실성)과 상관을 보였습니다. |
| Pittenger (2005) | B | MBTI의 재검사 안정성과 유형 이분법에 대한 문제를 정리한 비판적 검토입니다. 재검사에서 유형이 바뀌는 비율은 2차 자료마다 수치가 달라서, 수치를 인용하려면 원문을 확인해야 합니다. |

**한계와 권장 사항**
- 자체 제작 문항이므로 신뢰도와 타당도가 검증되지 않았습니다. 학술 근거가 가장 약한 구성 요소입니다.
- McCrae & Costa(1989)에 따르면 네 지표는 이분법 유형보다 연속 점수로 보여 주는 편이 근거에 맞습니다. 현재 결과 화면에 축별 막대를 함께 보여 주는 방식은 이 방향과 일치합니다.
- 문항 수는 줄이지 않는다는 원칙을 유지하면서도 근거를 보강할 수 있습니다. 4지표 점수를 빅5 점수와 함께 분석해서, McCrae & Costa(1989)가 보고한 대응 관계(E/I와 외향성, S/N과 개방성, T/F와 친화성, J/P와 성실성)가 이 테스트에서도 나타나는지 확인하면 수렴 타당도의 근거가 됩니다.

### 2.3 ABC 유형 (8문항) — 근거 등급 B와 C로 개념을 보강, 문항은 자체 제작

**현재 구현 상태:** 가치 문항 4개와 이익 문항 4개로 두 점수를 따로 계산하고, 둘 다 높으면 C(교집합)로 판정합니다.

**출발점:** 유시민 작가가 2026년 3월 매불쇼에서 제시한 ABC론(D등급)입니다. ABC론 자체는 학술적으로 검증된 이론이 아니며, 방송 직후 언론 분석 프로그램에서 "베버의 개념을 왜곡했다"는 비판도 나왔습니다.

**학술적으로 기댈 수 있는 개념**

| 근거 | 등급 | ABC와의 관계 |
|---|---|---|
| Weber, 『경제와 사회』 (1922) | C | 사회적 행위를 목적합리적(zweckrational), 가치합리적(wertrational), 감정적, 전통적 행위의 네 가지 이념형으로 나눴습니다. ABC의 A(가치)는 가치합리적 행위, B(이익)는 목적합리적 행위와 개념적으로 가깝습니다. 다만 베버의 이념형은 개인을 분류하는 성격 유형이 아니라 행위를 분석하는 개념이라는 차이가 있습니다. |
| Schwartz (1992) | A | 20개국 자료로 인간의 기본 가치 구조를 실증했습니다. 가치 체계는 두 개의 기본 차원으로 조직되며, 그중 하나가 **자기초월(타인과 공동체의 안녕)과 자기고양(개인의 성취와 이익)**의 대립입니다. ABC의 가치·이익 구분을 실증 연구에 연결할 수 있는 가장 강한 근거입니다. |

**한계와 권장 사항**
- Schwartz 모형에서 자기초월과 자기고양은 **서로 반대쪽에 놓인 가치**입니다. 반면 ABC론의 C는 두 가지를 모두 높게 가진 교집합입니다. 이 차이를 설명 문구에 반영하거나, C를 "두 동기를 함께 조율하는 유형"으로 정의해야 개념 충돌을 피할 수 있습니다.
- 문항 근거를 강화하려면 Schwartz 가치 측정 도구(PVQ 계열)에서 자기초월·자기고양 문항을 참고해 ABC 문항을 다시 설계하는 방법이 있습니다. 이 경우에도 도구의 사용 조건을 확인해야 합니다.

### 2.4 동물농장 캐릭터 6종 (9문항) — 문학적 비유, 행동 특성은 등급 B로 보강

**현재 구현 상태:** 상황형 4지선다 9문항으로, 동물 6종이 선택지에 각각 6번씩 나옵니다.

**출발점:** 조지 오웰의 『동물농장』(1945)과 유시민 작가의 2026년 12월 새날 인터뷰(D등급)입니다. 문학 작품의 인물은 측정 개념이 아니므로, **각 캐릭터가 나타내는 행동 특성을 조직행동론과 사회심리학의 개념에 대응시켜** 근거를 보강합니다.

| 캐릭터 | 대응하는 학술 개념 | 근거 | 등급 |
|---|---|---|---|
| 나폴레옹 (지휘형) | 권력을 가진 사람은 보상과 자유를 더 많이 경험하므로 접근 성향이 활성화되고, 행동이 더 주도적이 됩니다. | Keltner, Gruenfeld & Anderson (2003) | B |
| | 장기간 권력을 쥔 지도자에게 나타나는 후천적 행동 변화를 "오만 증후군"으로 제안했습니다. 다만 저자들도 멀리서 지도자에게 진단명을 붙이는 일을 경계했으므로, 테스트 문구에는 쓰지 않고 배경 근거로만 둡니다. | Owen & Davidson (2009) | B |
| 스노볼 (개혁형) | 불만족 상황에서 조직을 떠나지 않고 문제를 제기해 개선하려는 **항의(voice)** 반응입니다. | Hirschman (1970), Rusbult et al. (1988) | C, B |
| | 독립적이고 비판적으로 생각하면서 적극적으로 참여하는 **모범적 추종자(exemplary follower)** 유형과 가깝습니다. | Kelley (1988) | B |
| 스퀼러 (해설형) | 다른 사람들이 상황을 이해하는 방식에 영향을 주는 **의미 부여(sensegiving)** 활동입니다. | Gioia & Chittipeddi (1991) | B |
| 복서 (헌신형) | 불만이 있어도 조직을 믿고 기다리며 지지하는 **충성(loyalty)** 반응입니다. | Rusbult et al. (1988) | B |
| | 적극적으로 일하지만 비판적 사고는 덜 드러내는 **예스맨(yes-people)** 유형과 가깝습니다. | Kelley (1988) | B |
| 벤자민 (관찰형) | 독립적이고 비판적으로 생각하지만 참여는 소극적인 **소외형 추종자(alienated follower)** 유형과 가깝습니다. | Kelley (1988) | B |
| | 조직 문제에 대한 의견을 드러내지 않는 **조직 침묵(organizational silence)** 현상과 관련됩니다. | Morrison & Milliken (2000) | B |
| 양떼 (어울림형) | 다수 의견에 맞추는 **동조(conformity)** 경향입니다. | Asch (1956) | A |
| | 비판적 사고와 적극적 참여가 모두 낮은 **양형 추종자(sheep)** 유형과 가깝습니다. | Kelley (1988) | B |

**한계와 권장 사항**
- Kelley(1988)의 추종자 유형론은 **비판적 사고(독립적-의존적)**와 **참여(적극적-소극적)**라는 두 축으로 유형을 나눕니다. 동물 캐릭터를 이 두 축에 배치하면, 상황형 문항을 두 축의 점수로 다시 설계할 수 있어서 근거가 더 분명해집니다.
- Kelley의 원래 명칭에는 "양(sheep)"처럼 평가가 담긴 표현이 있습니다. 이 테스트는 선악과 우열을 배제하는 원칙을 따르므로, 개념만 빌리고 설명 문구는 지금처럼 중립적으로 유지합니다.
- EVLN 모형에서 "방관(neglect)"은 원래 관계를 해치는 반응으로 분류되므로 벤자민에 대응시키지 않았습니다. 대신 평가가 담기지 않은 "조직 침묵" 개념에 연결했습니다.

### 2.5 결과 해석과 타로카드 형식 — 주의해야 할 근거

| 근거 | 등급 | 내용 |
|---|---|---|
| Forer (1949) | A | 학생들에게 성격 검사를 한 뒤, 모두에게 같은 내용의 성격 묘사(점성술 책에서 가져온 문장)를 개인 결과처럼 주었더니 대부분이 자신과 잘 맞는다고 평가했습니다. 이른바 바넘 효과 또는 포러 효과입니다. |

**권장 사항**
- 타로카드 형식은 결과를 운세처럼 받아들이게 만들어 바넘 효과를 키울 수 있습니다. 결과 문구는 누구에게나 들어맞는 일반론을 피하고, 응답에 따라 실제로 달라지는 구체적 행동을 서술해야 합니다.
- 결과 화면에 "재미로 보는 테스트이며 진단 도구가 아니다"라는 안내를 유지합니다.

---

## 3. 원작 관련 1차 자료

- 조지 오웰은 1945년에 『동물농장』의 서문으로 「언론의 자유(The Freedom of the Press)」를 썼지만, 이 글은 초판에 실리지 않았습니다. 1971년에 원고에서 발견되어 1972년 9월 15일 『타임스 문학 부록(TLS)』에 처음 실렸습니다.
- 유시민 작가가 새날 인터뷰에서 인용한 문장 "자유라는 것이 어떤 의미를 갖는다면, 그것은 사람들이 듣고 싶어 하지 않는 말을 할 권리를 뜻한다(If liberty means anything at all, it means the right to tell people what they do not want to hear)"가 바로 이 서문에 나옵니다. 2017년 11월 런던 BBC 본사 앞에 세워진 오웰 동상 뒤 벽에 이 문장이 새겨져 있습니다.

---

## 4. 자체 타당화 계획

자체 제작 문항(동물 9개, ABC 8개, MBTI식 16개)과 번역 문항(빅5 20개)의 근거를 A등급에 가깝게 끌어올리려면, 실제 응답 자료로 검증해야 합니다.

1. **예비 조사:** 최소 200명, 가능하면 300명 이상에게 테스트를 실시합니다. 응답은 익명으로 수집하고, 연구 목적과 데이터 처리 방식을 사전에 고지해 동의를 받습니다.
2. **내적 일관성:** 척도별로 Cronbach의 α 또는 McDonald의 ω를 계산합니다. 일반적으로 0.70 이상을 기준으로 삼지만, 4문항짜리 단축 척도는 이보다 낮을 수 있으므로 Mini-IPIP 원 논문의 수치와 비교합니다.
3. **요인 구조:** 확인적 요인분석(CFA)으로 빅5 5요인, ABC 2요인(가치, 이익), MBTI식 4요인 구조가 자료에서 나타나는지 확인합니다.
4. **수렴 타당도:** 같은 응답자에게 검증된 한국어 척도(예: 김지현 외 2011의 간편형 한국어 BFI)를 함께 실시해 상관을 봅니다. MBTI식 4지표와 빅5 사이의 대응 관계도 이 단계에서 확인합니다.
5. **재검사 신뢰도:** 일부 응답자에게 2~4주 뒤 다시 실시해서 유형이 얼마나 안정적으로 유지되는지 확인합니다.
6. **결과 반영:** 신뢰도가 낮은 문항은 문구를 고칩니다. 문항 수를 줄이지 않는다는 원칙에 따라, 삭제 대신 교체를 우선합니다.

---

## 5. 참고문헌

APA 7판 형식에 맞췄습니다. DOI가 있는 문헌은 DOI를 함께 적었습니다.

**성격 측정**
- Donnellan, M. B., Oswald, F. L., Baird, B. M., & Lucas, R. E. (2006). The Mini-IPIP scales: Tiny-yet-effective measures of the Big Five factors of personality. *Psychological Assessment, 18*(2), 192–203. https://doi.org/10.1037/1040-3590.18.2.192
- Goldberg, L. R., Johnson, J. A., Eber, H. W., Hogan, R., Ashton, M. C., Cloninger, C. R., & Gough, H. G. (2006). The International Personality Item Pool and the future of public-domain personality measures. *Journal of Research in Personality, 40*(1), 84–96. https://doi.org/10.1016/j.jrp.2005.08.007
- 김지현, 김복환, 하문선 (2011). 간편형 한국어 BFI(Big Five Inventory) 타당화 연구. *인간이해, 32*(1), 47–65.
- Kim, S.-Y., Kim, J.-M., Yoo, J.-A., Bae, K.-Y., Kim, S.-W., Yang, S.-J., Shin, I.-S., & Yoon, J.-S. (2010). Standardization and validation of Big Five Inventory-Korean version (BFI-K) in elders. *Korean Journal of Biological Psychiatry, 17*(1), 15–25. (저자 목록은 원문으로 다시 확인해야 합니다.)
- McCrae, R. R., & Costa, P. T., Jr. (1989). Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. *Journal of Personality, 57*(1), 17–40. https://doi.org/10.1111/j.1467-6494.1989.tb00759.x
- Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type Indicator. *Consulting Psychology Journal: Practice and Research, 57*(3), 210–221. https://doi.org/10.1037/1065-9293.57.3.210
- Forer, B. R. (1949). The fallacy of personal validation: A classroom demonstration of gullibility. *Journal of Abnormal and Social Psychology, 44*(1), 118–123. https://doi.org/10.1037/h0059240

**가치와 동기**
- Schwartz, S. H. (1992). Universals in the content and structure of values: Theoretical advances and empirical tests in 20 countries. In M. P. Zanna (Ed.), *Advances in Experimental Social Psychology* (Vol. 25, pp. 1–65). Academic Press. https://doi.org/10.1016/S0065-2601(08)60281-6
- Weber, M. (1978). *Economy and society: An outline of interpretive sociology* (G. Roth & C. Wittich, Eds.). University of California Press. (원저 1922년 출판)

**권력과 조직 행동**
- Keltner, D., Gruenfeld, D. H., & Anderson, C. (2003). Power, approach, and inhibition. *Psychological Review, 110*(2), 265–284. https://doi.org/10.1037/0033-295X.110.2.265
- Owen, D., & Davidson, J. (2009). Hubris syndrome: An acquired personality disorder? A study of US Presidents and UK Prime Ministers over the last 100 years. *Brain, 132*(5), 1396–1406. https://doi.org/10.1093/brain/awp008
- Hirschman, A. O. (1970). *Exit, voice, and loyalty: Responses to decline in firms, organizations, and states*. Harvard University Press.
- Rusbult, C. E., Farrell, D., Rogers, G., & Mainous, A. G., III. (1988). Impact of exchange variables on exit, voice, loyalty, and neglect: An integrative model of responses to declining job satisfaction. *Academy of Management Journal, 31*(3), 599–627. https://doi.org/10.2307/256461
- Kelley, R. E. (1988). In praise of followers. *Harvard Business Review, 66*(6), 142–148.
- Morrison, E. W., & Milliken, F. J. (2000). Organizational silence: A barrier to change and development in a pluralistic world. *Academy of Management Review, 25*(4), 706–725. https://doi.org/10.2307/259200
- Gioia, D. A., & Chittipeddi, K. (1991). Sensemaking and sensegiving in strategic change initiation. *Strategic Management Journal, 12*(6), 433–448. https://doi.org/10.1002/smj.4250120604
- Asch, S. E. (1956). Studies of independence and conformity: I. A minority of one against a unanimous majority. *Psychological Monographs: General and Applied, 70*(9), 1–70. https://doi.org/10.1037/h0093718

**원작과 기획 출발점**
- Orwell, G. (1945). *Animal farm: A fairy story*. Secker & Warburg.
- Orwell, G. (1972, September 15). The freedom of the press. *The Times Literary Supplement*. (1945년 작성, 『동물농장』 초판에서 빠진 서문)
- 새날 (2026년 12월 1일). 유시민 작가 인터뷰 [유튜브 영상 ID: saqID66EBFI]. (D등급, 기획 출발점)
- 최욱의 매불쇼 (2026년 3월 18일). 유시민 작가 출연분 [유튜브 영상 ID: hujb1Z7HZ34]. (D등급, 기획 출발점)

### 서지 확인 메모
- **DOI 확인 범위:** Donnellan, Goldberg, Keltner, Owen, Rusbult, Morrison, Gioia, Asch, Pittenger의 DOI는 검색 결과에서 확인했습니다. McCrae & Costa(1989), Forer(1949), Schwartz(1992)의 DOI는 출판사 형식에 맞춰 적은 것이므로, 인용 전에 doi.org에서 열리는지 확인해야 합니다.
- **문헌별 확인 필요 사항:**
  - Forer(1949)의 쪽수 118–123은 한 출처에서만 확인했습니다.
  - Kelley(1988)의 다섯 유형 중 예스맨과 실용주의자(pragmatist)에 대한 정의는 원문으로 다시 확인해야 합니다.
  - Rusbult et al.(1988)의 논문 제목은 학술지 사이트에서 다시 확인해야 합니다.
