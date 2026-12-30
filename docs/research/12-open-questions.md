# 12 · 무엇을 의심하고 무엇을 더 조사할까

[개요](README.md) · [근거 장부](references.md) · [가설](09-research-hypotheses.md) · [실험](11-experiment-design.md)

## 아홉 가지 상식의 반증 조건

반례에는 직접 관찰과 간접 추론이 섞여 있다. 타 집단에서 반례가 있다고 개발자의 반대 효과가 확정되는 것은 아니다.

| 기존 가정 | 성립할 수 있는 범위 | 무너지는 조건과 근거의 한계 | 다음 판별 |
|---|---|---|---|
| 방해가 적을수록 좋다 | 복잡한 호출 경로를 기억하는 중 무관한 알림이 올 때 [M3](https://pubmed.ncbi.nlm.nih.gov/26121498/) [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) | 계획·출시 단계에는 질문과 회의가 건설적일 수 있다. 좋은 날에 대한 개발자 회상이다. [D4](https://www.microsoft.com/en-us/research/publication/today-was-a-good-day-the-daily-life-of-software-developers/) | H02·H20에서 본인 I와 팀 대기 동시 비교 |
| 조용할수록 좋다 | 읽기와 단기 기억에 말소리가 섞일 때 [P2](https://journals.sagepub.com/doi/10.1177/20592043221134392) [P4](https://dael.euracoustics.org/landing_pages/aaua/65106.html) | 이미 말이 들리는 상황에서 물소리가 나을 수 있다. 소음의 방향이 다른 표본도 있다. 성인 개발자가 무음보다 낫다는 직접 근거는 미확인이다. [P3](https://pubmed.ncbi.nlm.nih.gov/38428577/) [P4](https://dael.euracoustics.org/landing_pages/aaua/65106.html) | H14·H15, 무음과 기존 대화 환경을 따로 대조 |
| 몰입이 길수록 좋다 | 새 증거가 쌓이고 중지 선택권과 품질이 유지될 때 | 피로 회복과 부화 효과는 연장의 기회비용을 시사한다. 길어진 몰입 자체의 해악을 입증한 연구는 아니다. [P8](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0272460) [M5](https://pubmed.ncbi.nlm.nih.gov/19210055/) | H12·H25에서 다음 구간 피로와 지연 결함 확인 |
| 전환은 항상 해롭다 | 무관한 목표로 옮기며 가설을 잃을 때 [D3](https://arxiv.org/abs/1805.05508) | 같은 문제를 위해 문서와 코드를 오가거나 잠깐 거리를 두는 경우가 있다. [D5](https://xin-xia.github.io/publication/TSE17.pdf) [D7](https://storage.googleapis.com/gweb-research2023-media/pubtools/7065.pdf) [M5](https://pubmed.ncbi.nlm.nih.gov/19210055/) | H06·H13, 목표 전환과 앱 전환을 교차 분류 |
| 빠른 피드백은 항상 좋다 | 예측을 끝내고 결과를 기다리며 다음 판단이 막혔을 때 | 즉시 알림보다 경계 전달이 유리했던 일반 과제가 있다. 도구 계산 속도와 화면에 끼어드는 시점은 다른 변수다. [M4](https://experts.illinois.edu/en/publications/effects-of-intelligent-notification-management-on-users-and-their/) [A7](https://www.microsoft.com/en-us/research/publication/when-to-show-a-suggestion-integrating-human-feedback-in-ai-assisted-programming/) | H03·H22, 결과 생성시간을 고정하고 노출만 조절 |
| AI가 어려움을 없앨수록 좋다 | 답이 정해진 반복 구현과 검증 비용이 낮은 일 [A1](https://arxiv.org/abs/2206.15000) [A4](https://www.microsoft.com/en-us/research/publication/the-effects-of-generative-ai-on-high-skilled-work-evidence-from-three-field-experiments-with-software-developers/) | 새 라이브러리 사용 후 직후 이해 점수가 낮았다. 몰입 저하의 직접 증거는 아니다. [A5](https://www.anthropic.com/research/AI-assistance-coding-skills) | H04·H05, 다음 날 단독 변형 문제 |
| 생산성이 높으면 몰입도 높다 | 잘 맞는 도전에서 진척과 즐거움이 동반될 때 [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) | 스포츠·게임에서 상관은 .31이었다. 개발자의 체감 속도와 실측도 어긋났다. 개발자 몰입과 생산성의 직접 상관은 별도 추정해야 한다. [F3](https://www.tandfonline.com/doi/full/10.1080/1750984X.2021.1929402) [A3](https://arxiv.org/abs/2507.09089) | H18에서 F, 시간, 설명 점수를 분리 |
| 공통 최적 환경이 있다 | 무리한 방해를 줄이고 기본적인 접근성을 보장하는 출발 원칙 | 시간대·학습 설명·과제 단계에 따라 결과가 이질적이다. 개인화 알고리즘이 항상 우월하다는 근거도 없다. [P11](https://pubmed.ncbi.nlm.nih.gov/40293205/) [T11](https://pubmed.ncbi.nlm.nih.gov/21443379/) [D4](https://www.microsoft.com/en-us/research/publication/today-was-a-good-day-the-daily-life-of-software-developers/) | H10·H24, 보류 기간에서 공통 규칙과 대결 |
| 측정하면 개선된다 | 결과가 구체적 행동을 바꾸고 비용보다 이득이 큰 경우 | 반복 표집 자체가 응답 특성을 바꿀 수 있다. 로그상 집중은 몰입을 특정하지 못한다. [T8](https://pubmed.ncbi.nlm.nih.gov/36174163/) [D7](https://storage.googleapis.com/gweb-research2023-media/pubtools/7065.pdf) | H19 후 기록만/기록과 피드백/최소 종료 질문 비교 |

## 후속 연구에서 판별할 문제

| 질문 | 아직 구별되지 않은 설명 | 결론을 바꿀 자료 |
|---|---|---|
| 복귀 메모의 유효 성분은 무엇인가 | 쓰는 동안의 숙고, 외부 기억, 위치 단서 | 총 준비시간을 맞추고 메모를 복귀 때 볼 수 있는지 교차한다. 보지 않아도 같으면 작성 과정에 집중한다. |
| 안정된 진입 시간은 존재하는가 | 과제 난도·익숙함 차이, 진입한 사례만 회상하는 편향 | 미진입과 관찰 종료를 포함한 개인별 분포를 낸다. 날짜별 변동이 크면 고정 타이머를 보류한다. |
| 틀린 설명에 깊이 빠질 수 있는가 | 즐거운 유창성, 실제로 새 근거가 생긴 진척 | 사전에 답이 정해진 디버깅 사본에서 F와 가설 교정률을 함께 본다. 높은 F에서 오답이 반복되면 중지 단서가 우선이다. |
| 실무에서 자기보고의 기준이 바뀌는가 | 숙련에 따른 기대 상승, 질문 번역, 측정 적응 | 역할별 인지 면담과 동일 장면 평정 후 한·영 척도와 개인 내 변화의 일치도를 확인한다. |
| AI를 기다리는 동안 인간의 일은 어디까지인가 | 원래 문제에 대한 숙고, 수동 대기, 다른 과제 조율 | 기다림 직후 활동 범주를 표집하고 실제 검토 오류와 연결한다. 총 대기보다 검토 동시 도착이 중요하면 큐 설계를 우선한다. |
| AI와의 몰입이 장기적으로 남기는 것은 무엇인가 | 제품을 빨리 보는 즐거움, 코드 이해, 소유감, 실제 학습 | 즉시·다음 날·수주 뒤 독립 유지보수와 설명·책임 수용을 함께 묻는다. 역할·경력에 따라 따로 판단한다. |
| 어떤 중단이 팀에 이익인가 | 응답자의 비용을 요청자의 대기로 전가, 잘못된 전제 조기 교정 | 연결된 두 사람의 동의하에 같은 요청의 대기와 재작업을 합산한다. 개인별 비용 분포도 유지한다. |
| 재개 시점의 코드 변경은 어떻게 다룰까 | 오래된 단서에 대한 고착, 새 코드 자체의 난도 | 휴식 중 계약만 달라진 사본과 변경 없는 사본을 비교한다. 오래된 근거의 오류가 크면 요약보다 변경 경고를 우선한다. |

## 회의적 검토에서 반영한 수정과 남은 한계

1. **결과 대체 오류.** 재개 성공률이 두 배라는 연구에서 복구 시간 절반을 예측할 수 없다. [02장](02-developer-cognition.md)과 [11장](11-experiment-design.md)에서 성공·R·F·J를 갈랐다. R은 여전히 본인 판단이므로 독립 행동 평가가 필요하다.
2. **자료 단위 오류.** 설치자와 중단 일지 제공자, 응답과 응답자, 동영상과 개발자, 같은 실험의 논문과 연구팀 소개를 [장부](references.md)에서 구분했다. 제3자가 원자료를 확인한 재분석은 아니다.
3. **효과가 커 보이는 설계.** 메모 작성 비용과 미복구를 빼면 좋은 사례만 남는다. W를 주 결과에 포함하고 검열·결측과 배정 뒤 이탈을 보고한다. 고정 휴식은 실제 긴급 호출보다 예측 가능하다.
4. **인과 방향과 기대.** 좋은 진척이 흡수 보고를 만들 수도 있다. 사전 난도·진척과 순서를 남긴다. 개인 실험의 비맹검과 학습 이월을 제거할 수는 없다.
5. **선택 편향과 최신성.** AI를 끄고 싶지 않은 숙련자가 연구 참여를 거절할 수 있다. 도구 버전과 모집 거절을 기록하고, 관찰 연구의 역할 구분을 인과적 성과로 승격하지 않는다. [A10](https://metr.org/blog/2026-02-24-uplift-update/) [A13](https://arxiv.org/html/2610.33588v1)
6. **탐색을 확증으로 읽는 위험.** 26개 가설 중 첫 4주에 결정할 것은 H01의 실행 가능성과 해당 개인의 후속 비교 가치뿐이다. 다인 연구는 독립 표본과 사전 등록을 거쳐야 한다.

가장 큰 공백은 **같은 개발자·같은 문제에서 직접 몰입, 주의 단절, 판단 복원, 지연된 코드 품질을 함께 비교한 자료**다. 후속 연구의 가치는 이 네 가지가 엇갈리는 순간을 설명하는 데 있다.
