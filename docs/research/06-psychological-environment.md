# 06 · 심리적·사회적 환경

[개요](README.md) · [근거 장부](references.md) · [다음 장](07-flow-measurement.md)

리뷰어가 “이 재시도는 안전한가요?”라고 묻는다. 지금 바로 답하면 잘못된 계약을 조기에 고칠 수도 있다. 반대로 로그 두 줄을 대조하던 사람이 평가받는 기분에 빠져 근거를 잊을 수도 있다. 메시지 수를 최소화하는 규칙만으로는 둘을 구분하기 어렵다.

## 근거와 구체적인 비교

| 문제 | 근거의 수준 | 팀이 시도할 최소 비교 · 자체 가설 |
|---|---|---|
| 작업 순서와 통제감 | 자기결정성이론은 자율성·유능감·관계성을 구분한다. 직장 몰입 관련 메타분석은 개인 행동과 환경 자원을 함께 다룬다. [T2](https://selfdeterminationtheory.org/wp-content/uploads/2017/03/2017_DeciOlafsenRyan_annurev-orgpsych.pdf) [F5](https://repository.tudelft.nl/record/uuid%3A2a70a853-e797-485e-a3af-d972fff41336) | 비슷한 우선순위의 이슈 둘 중 순서를 고르는 날과 정해진 날을 비교한다. 난도·관심·기대 성공을 먼저 묻는다. 쉬운 일을 고른 효과를 분리한다. |
| 목표와 성취감 | 개발자 회상 연구에서는 동기·도전·수행이 함께 등장했다. 성공이 회상을 바꿀 수 있다. [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) | “오류 수정”과 “동일 키 두 건에서 저장 한 번 확인”을 비교한다. 가설 하나를 버린 경우도 근거가 있으면 진척으로 적는다. 체크 수만 늘면 철회한다. |
| 실패 공개와 심리적 안전 | 제조업 51팀에서 학습 행동과 관련됐다. 개발팀의 몰입 인과 근거는 부족하다. [T6](https://journals.sagepub.com/doi/10.2307/2666999) | 자발적 회고에서 개인 이름 없이 틀린 가설과 교정 증거를 공유할 수 있게 한다. 질문을 숨겼는지 익명으로 묻는다. 불안이 커지면 공유를 중단한다. |
| 마감과 압박 | 소프트웨어 공학 고찰에서 산출 증가와 품질 악화가 함께 보고됐다. [D10](https://www.sciencedirect.com/science/article/pii/S0950584920300045) | 실제 마감까지 남은 시간과 체감 압박을 분리한다. 압박을 만들지 않고 기존 일정 안에서 범위 축소 전후의 결함·피로를 본다. |
| 동석·짝 작업 | 관찰자 동석 실험 종합과 개발 리뷰 연구는 관찰과 협력이 다를 수 있음을 시사한다. [T12](https://pubmed.ncbi.nlm.nih.gov/22420506/) [D8](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) | 익숙한 구현과 막힌 설계를 나눠 혼자 작업과 동의한 짝의 반례 검토를 비교한다. 평가자 동석은 따로 표시한다. |
| 회의와 비동기 요청 | Microsoft 일별 응답에서 계획·출시와 구현 단계의 회의 평가가 달랐다. [D4](https://www.microsoft.com/en-us/research/publication/today-was-a-good-day-the-daily-life-of-software-developers/) | 결정이 필요한 사항은 짧은 동시 논의, 진행 공유는 비동기 묶음을 시도한다. 응답 시각과 막힌 동료의 대기까지 본다. |
| 의미와 정서적 애착 | 직무 동기·즐거움과 몰입의 관계는 종합·척도 연구에서 다룬다. 과도한 애착의 개발자별 경계는 미확인이다. [T2](https://selfdeterminationtheory.org/wp-content/uploads/2017/03/2017_DeciOlafsenRyan_annurev-orgpsych.pdf) [T9](https://repub.eur.nl/pub/63839) | 실제 사용자에게 생기는 차이를 한 문장 읽은 뒤 시작한다. 보람, 자발적 지속, 멈추기 어려움을 각각 묻는다. 보람과 피로가 동반 상승하면 연장 근거로 쓰지 않는다. |

## 공동 작업에서의 중단 합의

**제안.** 보호 시간을 요청하는 사람이 끝 시각, 긴급 연락 경로, 다음 확인 시점을 선택한다. 동료는 막힌 일의 기한과 필요한 결정 한 가지를 남길 수 있다. 단순히 상대가 바빠 보인다는 이유로 중요한 질문을 포기하지 않게 한다. 자리를 비운 이유·추정 몰입 점수는 공개하지 않는다. 상태 표시의 현장 근거는 혼합 직군이며, 이 합의 자체의 효과는 미검증이다. [D12](https://christop.club/publications/pdfs/Zuger-etal_2017.pdf)

- **유지**는 새 증거가 계속 생기고, 본인이 원하며, 약속한 결정이나 긴급 대응이 밀리지 않을 때 선택한다.
- **잠깐 중단**은 같은 실패를 새 관측 없이 반복하거나 체감 피로·불안이 올라갈 때 제안한다. 마지막 증거와 다음 질문을 남기고 쉬거나 동료에게 반례를 부탁한다. 휴식의 이점은 피로에서 더 분명하다. [M5](https://pubmed.ncbi.nlm.nih.gov/19210055/) [P8](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0272460)
- **즉시 종료·인계**는 사고 대응, 품질 위험, 불편, 본인의 중지 요청이 있을 때 허용한다. 보호 시간의 달성률을 보상하지 않는다.

**판단 예시.** 구현자 중단이 한 번 줄어도 리뷰어 두 명이 답을 기다려 검증이 다음 날로 밀렸다면 개인 이득과 팀 손실을 따로 보고한다. 팀 전체를 대상으로 실험할 때에는 같은 팀원끼리 영향이 섞이므로 팀·기간 단위로 순서를 바꾸고 개인 점수는 공유하지 않는다. [H16·H17·H20](09-research-hypotheses.md)
