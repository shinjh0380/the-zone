# 04 · 디지털 환경에서 무엇을 계속 보이게 할까

[개요](README.md) · [근거 장부](references.md) · [다음 장](05-ai-assisted-development.md)

중복 요청 버그의 호출 경로를 추적하다가 에디터에서 API 문서로, 다시 로그로 이동한다. 앱은 바뀌어도 질문은 같다. 반대로 같은 에디터 안에서 다른 이슈의 파일을 열면 목표는 달라진다. **작업 단위는 창보다 해결하려는 질문으로 정한다.** 여러 앱에 걸친 이해 활동과 관련 행동을 묶은 집중 연구에서 도출한 설계 선택이다. [D5](https://xin-xia.github.io/publication/TSE17.pdf) [D7](https://storage.googleapis.com/gweb-research2023-media/pubtools/7065.pdf)

## 작업 중 선택표

| 장면 | 관찰 근거와 한계 | 가장 작은 변경 · 실패 신호 |
|---|---|---|
| 구현 중 주변 패널이 계속 갱신됨 | 시각 탐색에 혼잡이 관여할 수 있다. 코드 화면의 최적 밀도는 미확인이다. [T13](https://pubmed.ncbi.nlm.nih.gov/19271902/) | 비관련 갱신만 접는다. 오류·테스트 상태를 찾으려 다시 열거나 실패를 놓치면 유지하지 않는다. |
| 낯선 코드를 읽음 | 학생이 색을 선호했지만 시선 지표의 차이는 불명확했다. [D9](https://bop.unibe.ch/JEMR/article/view/2429/0) | 글꼴 크기, 글자 구별, 줄 길이, 명암, 강조를 하나씩 비교한다. 어두운 테마 선호와 잘못 읽은 식별자 수를 따로 본다. 색 외의 표시도 유지한다. |
| 집중 구현과 사양 대조 | 다중 화면의 일부 실험실 효율과 자세 부담이 공존한다. [P7](https://pubmed.ncbi.nlm.nih.gov/31809202/) | 구현에서는 전체 화면과 평소 배치, 리뷰에서는 문서·diff 병렬과 전환을 비교한다. 대조 누락·불편이 늘면 접기를 해제한다. |
| 반복 명령을 찾음 | 초보와 숙련자에게 같은 추가 정보의 가치가 다를 수 있다. 단축키에 대한 직접 효과는 미확인이다. [T11](https://pubmed.ncbi.nlm.nih.gov/21443379/) | 숙련자에게 직전 명령 재사용, 초보에게 검색 가능한 메뉴를 남긴다. 키보드만 강제하지 않는다. 실행 오류와 되돌리기가 늘면 철회한다. |
| 문서·정의·사용처를 찾음 | 이해 활동과 리뷰에 넓은 정보가 필요하다. [D5](https://xin-xia.github.io/publication/TSE17.pdf) [D8](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) | 한 번에 현재 질문과 관련된 한 예제와 원문 위치를 제공한다. 다른 버전 문서이거나 의존 관계 탐색이 막히면 원래 목록으로 돌아간다. |
| 테스트·빌드·검색이 늦음 | 업체 설문과 전환 관찰은 지연의 인과 임계값을 주지 않는다. [D15](https://www.incredibuild.com/wp-content/uploads/2023/09/incredibuild_big_dev_build_times.pdf) [D3](https://arxiv.org/abs/1805.05508) | 시작·준비·열람을 구분한다. 결과 위치를 고정하고 상시 팝업은 비교 조건으로 둔다. 준비 후 확인 지연과 실패 누락을 살핀다. |
| 재개 시 탭이 수십 개 열림 | 탐색과 복구 단서의 가치는 개발 과제에서 관찰됐다. [D1](https://chrisparnin.me/pdf/parnin-sqj11.pdf) [D2](https://www.microsoft.com/en-us/research/publication/evaluating-cues-for-resuming-interrupted-programming-tasks/) | 전체 탭 복원과 최근 근거·다음 질문 한 쌍을 비교한다. 코드가 바뀌었으면 시점과 불일치를 알린다. 옛 가설을 반복하면 단서에 반증을 추가한다. |
| 할 일과 선택지가 너무 많음 | 적정 도전과 좋은 도구 경험은 회상된 조건이다. [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) | 지금 검증할 것 하나와 방금 확인한 증거만 고정한다. 목록 숨김으로 더 중요한 일을 놓치거나 선택권이 줄면 펼칠 수 있게 한다. |

## 알림 정책의 최소 실험

**전이 근거.** 휴대전화를 열지 않아도 알림만으로 주의 과제 수행이 낮아졌다. 일반 HCI 실험에서는 작업 경계에 맞춘 전달이 즉시 전달보다 답답함과 반응시간을 줄였지만 경계의 종류를 정확히 구별하기 어려웠다. 직장 상태등 사례에서 중단 감소가 보고됐으나 지식노동자 혼합 표본이고 자기기록 참여자는 일부였다. [M3](https://pubmed.ncbi.nlm.nih.gov/26121498/) [M4](https://experts.illinois.edu/en/publications/effects-of-intelligent-notification-management-on-users-and-their/) [D12](https://christop.club/publications/pdfs/Zuger-etal_2017.pdf)

**제안 H02.** 한 개발자의 비긴급 메시지만 평소 즉시 표시와 본인이 지정한 테스트 묶음 종료 시 확인으로 교차한다. 사용자가 직접 표식을 해제할 수 있게 한다. 알림을 모은 시간이 길어져도 확인할 수 있는 합의된 최종 시각을 둔다. 장애·당번·접근성 알림은 두 조건에서 동일하게 통과시킨다.

- 표시된 알림 수, 실제로 생각이 끊긴 횟수, 자발적으로 받은편지함을 연 횟수를 구별한다. 기다리다 직접 확인하면 억제 정책의 이점이 사라질 수 있다. [D3](https://arxiv.org/abs/1805.05508)
- 메시지를 읽었어도 같은 오류를 푸는 대화라면 목표 전환과 구분한다. 다만 당사자가 맥락을 잃었다면 중단으로 기록한다.
- 몰입과 복구 외에 상대의 대기와 합의 시각 위반을 함께 센다. 긴급 대응을 놓치면 실험을 즉시 중지한다. [측정 규약](07-flow-measurement.md) · [선택 기준](10-ideal-development-environment.md)

**반증.** 패널 수와 창 전환은 줄었는데 관련 문서를 찾는 시간이 늘고 몰입은 그대로라면, 단순화의 목표를 화면 수 감소에서 필요한 근거의 접근 비용 감소로 수정한다. 사용자에게 드러나지 않는 자동 숨김은 검증 전 기본값으로 삼지 않는다.
