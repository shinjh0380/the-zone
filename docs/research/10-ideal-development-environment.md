# 10 · 작업 환경 설계안

[개요](README.md) · [상태 모델](08-flow-model.md) · [가설 장부](09-research-hypotheses.md) · [첫 실험](11-experiment-design.md)

**설계 목표.** 개발자가 지금 풀고 있는 문제와 다음 판단을 놓치지 않고, 필요할 때 멈추고, 돌아와 자기 판단을 검증할 수 있어야 한다. 특정 제품·센서·스택을 전제로 하지 않는다. 아래는 검증할 선택지다. 각 후보의 비용을 다른 후보의 효과와 섞지 않도록 한 번에 하나씩 도입한다.

## 한 작업의 시작부터 끝까지

오전 작업은 중복 저장 원인을 확인하는 일이다. 개발자는 평소 편한 자리에서 로그와 코드만 나란히 놓는다. “동일 키가 두 번 처리됐나”를 질문으로 고른다. 자동 제안은 필요할 때 부른다. 첫 재현이 끝나면 동료의 답이 필요한지 확인한다. 대기 중에는 예상 관측을 적거나 쉰다. 회의 전에 마지막 근거와 다음 확인을 남긴다. 돌아와 변경된 코드를 확인한 뒤 같은 가설을 계속 추적할지 결정한다. 실패가 반복되면 다른 사람에게 반례를 요청하거나 작업을 보류한다.

이 예에서 반드시 필요한 것은 질문과 확인할 근거를 사람이 다시 찾을 수 있다는 점이다. 종이 한 장, 기존 도구의 북마크, 작업 기록 등 구현은 열어 둔다.

## 결정표

| 상황과 설계 요소 | 출발 근거 → 가설 | 선택 기준과 대가 | 자율성·지속성·방해 방지 |
|---|---|---|---|
| 시작 · 시간대와 시작 절차 선택 | [T4](https://onlinelibrary.wiley.com/doi/10.1002/ejsp.674) [P11](https://pubmed.ncbi.nlm.nih.gov/40293205/) [D16](https://gwern.net/doc/psychology/writing/2017-meyer.pdf) → H24·H26 | 반복 착수가 늦으면 시도. 준비만 빨라지고 E가 같으면 선택 기능으로 한정 | 추천 이유를 보이고 일정이 바뀐 주에는 해제 |
| 물리 · 말소리·반사·자세 조절 | [P2](https://journals.sagepub.com/doi/10.1177/20592043221134392) [P4](https://dael.euracoustics.org/landing_pages/aaua/65106.html) [P1](https://www.cochrane.org/evidence/CD012243_workplace-lighting-improving-alertness-and-mood-daytime-workers) [P7](https://pubmed.ncbi.nlm.nih.gov/31809202/) → H13~15·H23 | 독해 시 말소리와 가사 간섭부터 확인. 병렬 화면은 대조 누락과 몸 부담을 비교 | 개인 선택, 공유 공간 강제 변경 없음. 불편하면 즉시 원복 |
| 목표 · 한 번에 확인할 주장과 예제 | [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) [D6](https://arxiv.org/abs/2005.13652) → H16·H25 | 구현은 구체적 예제, 탐색은 열린 질문. 너무 잘게 나눠 전체 제약을 잊으면 합침 | 진척 표시를 접을 수 있게 하고 연속 기록 보상은 제외 |
| 이해 · 문서·코드·이력 배치 | [D5](https://xin-xia.github.io/publication/TSE17.pdf) [D8](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) [T11](https://pubmed.ncbi.nlm.nih.gov/21443379/) → H10·H13 | 낯선 경로는 원문과 설명 병렬, 익숙한 구현은 보조 정보 최소화 | 필요할 때 즉시 전체 원문 복구. 수동 정리에 걸린 시간도 비용 |
| 유지 · 알림과 팀 연락 | [M4](https://experts.illinois.edu/en/publications/effects-of-intelligent-notification-management-on-users-and-their/) [D4](https://www.microsoft.com/en-us/research/publication/today-was-a-good-day-the-daily-life-of-software-developers/) [D12](https://christop.club/publications/pdfs/Zuger-etal_2017.pdf) → H02·H20 | 구현 중 비긴급 묶음, 결정이 막힌 계획 단계는 빠른 질의 | 당번·긴급 예외와 종료 시각 보장. 동료 대기를 함께 평가 |
| AI · 입력과 탐색 | [A1](https://arxiv.org/abs/2206.15000) [A7](https://www.microsoft.com/en-us/research/publication/when-to-show-a-suggestion-integrating-human-feedback-in-ai-assisted-programming/) [D6](https://arxiv.org/abs/2005.13652) → H03·H08 | 반복 입력은 짧은 완성, 탐색은 요청 시 구별 가능한 가설 | 끄기·거절·직접 작성 허용. 거절 직후 다시 띄우지 않음 |
| AI · 위임과 학습 | [A5](https://www.anthropic.com/research/AI-assistance-coding-skills) [A16](https://arxiv.org/abs/2512.14012) → H04·H05·H11·H18 | 새 개념은 먼저 예측, 검증 쉬운 반복 작업은 위임. 학습 비용과 납기를 함께 고려 | 목표·권한·수용 기준을 사람이 바꾸거나 철회 가능 |
| 빌드와 AI 대기 · 검토 순서 | [D3](https://arxiv.org/abs/1805.05508) [A13](https://arxiv.org/html/2610.33588v1) [A15](https://yihungchou.com/research/2026-fse/) [D8](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) → H06·H07·H22 | 확인 의존성이 크면 순차, 독립 과제는 병렬 시험. 속도와 검토 누락 비교 | 준비 표시만 제공. 결과 대기열이 부담이면 새 위임을 중지 |
| 중단과 복구 · 마지막 근거와 다음 판단 | [D1](https://chrisparnin.me/pdf/parnin-sqj11.pdf) [D2](https://www.microsoft.com/en-us/research/publication/evaluating-cues-for-resuming-interrupted-programming-tasks/) [M2](https://gregtrafton.com/papers/preparing.to.resume.pdf) → H01·H09·H21 | 예정 중단은 짧은 메모, 갑작스러운 호출은 사후 확인. 작성비가 크면 생략 | 기록은 본인이 수정·삭제. 낡은 단서에 시점 표시, 자동 실행 금지 |
| 회복과 지원 · 휴식 또는 동료 도움 | [P8](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0272460) [M5](https://pubmed.ncbi.nlm.nih.gov/19210055/) [T6](https://journals.sagepub.com/doi/10.2307/2666999) → H12·H17 | 반복 실패·피로 시 선택. 사용자가 진전 중이면 자율 유지 | 쉬거나 그만두는 데 불이익 없음. 도움 요청 내용은 본인이 선택 |
| 측정 · 경계 설문과 개인 비교 | [D7](https://storage.googleapis.com/gweb-research2023-media/pubtools/7065.pdf) [T8](https://pubmed.ncbi.nlm.nih.gov/36174163/) → H19·H24 | F·I·R과 결함이 판단을 바꿀 때만 유지 | 기본 로컬 기록, 무응답 허용, 점수 공개·순위화 배제 |

환기·온도·수면은 개인이 안전하고 편안하게 일하기 위한 배경 조건으로 기록한다. 계측한 인지 점수에 맞춰 시설을 자동 조정하거나 수면을 제한하는 설계는 제안하지 않는다. [P5](https://cbe.berkeley.edu/research/indoor-temperature-office-work-performance/) [P6](https://pubmed.ncbi.nlm.nih.gov/26502459/) [P9](https://www.med.upenn.edu/uep/assets/user-content/documents/LimDinges2010MetaAnalysis.pdf)

## 상충할 때의 규칙

1. **중지와 책임.** 본인 중지, 불편, 서비스 사고, 명시한 검증·권한 경계가 우선이다. 보안·품질 판단을 미뤄야만 얻는 집중 시간은 채택하지 않는다.
2. **같은 목표인가.** 관련 문서와 반례는 열어 두고 다른 목표의 저긴급 자극만 보류한다. 주의 이탈을 감지했다는 이유로 새 팝업을 띄우지 않는다.
3. **누구의 시간인가.** 개발자의 중단 감소와 검토자 대기 증가를 따로 산출한다. 응답 약속을 지키지 못하면 묶음 길이 또는 적용 단계를 수정한다.
4. **내일도 가능한가.** 오늘 F가 높아도 내일 이해·피로·재작업이 악화되면 채택을 멈춘다. 유지비에는 설정, 기록, 재확인 시간도 넣는다.
5. **차이가 불명확한가.** 사용자가 선호하는 단순한 기존 방식을 남긴다. 불확실성을 숨기고 자동 변경하지 않는다.

## 개인화가 틀렸음을 발견하는 방법

한 사람 안에서 과제 유형과 모듈 친숙도를 먼저 나눈다. 예를 들어 “오전이면 좋다”를 발견한 기간과 시험할 기간을 분리한다. 다음 주에는 같은 난도의 새 리뷰를 오전·오후에 무작위로 배정하고 수면·회의 밀도를 남긴다. 앞선 차이가 반복되고 품질과 피로에 손해가 없을 때만 적용 범위를 그 사람의 해당 리뷰로 한정한다. 팀·도구·당번이 바뀌면 원래 조건과 다시 교차한다. 표본이 드문 조합은 미정으로 남긴다. [H24](09-research-hypotheses.md)

## 구현 전 통과해야 할 시험

- **종이로 가능한가.** H01에서 사람이 직접 만든 단서가 이득인지 본다. 실패하면 자동 요약 기능의 근거로 삼지 않는다.
- **내용의 가치인가.** 메모가 유망하면 동일 시간 멈추기, 위치만 남기기, 판단을 남기기를 비교한다. 자동화 후보는 사람이 쓴 단서와 같은 비용·오류 기준으로 재시험한다.
- **실제 제약에서도 유효한가.** 예정 휴식, 갑작스러운 메시지, 다음 날 재개를 구별하고 다른 개발자와 반복한다. 일정·개인정보·동료 비용이 감당될 때만 다음 단계로 간다.
