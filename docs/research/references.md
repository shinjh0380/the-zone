# 근거 장부와 조사 방법

[연구 개요](README.md) · [가설](09-research-hypotheses.md) · [실험](11-experiment-design.md)

**검색일 2026-12-30 한국 시간.** 개발자라는 대상은 고정하고 설명 기전과 비교 근거는 인접 분야에서 찾은 서술적 근거 검토다. 문헌 전체를 빠짐없이 선별한 체계적 고찰은 아니다. 본문 대괄호의 코드는 원문·저자 페이지·논문 등록 정보로 직접 연결한다. 이 장에서 같은 코드를 찾으면 무엇까지 확인했는지 알 수 있다.

## 검색과 선별

- 공개 웹 검색과 학술 전문 검색(literature search)을 병행했다. ACM CHI·ESEC/FSE·ICSE 관련 학회 및 연구자 페이지, Microsoft Research, Google 연구진 PDF, PubMed, Cochrane, 대학 저장소, 학술지, arXiv, 연구기관 보고서를 확인했다. 학술 전문 검색에서 찾은 후보는 원 논문에서 다시 확인한 경우만 채택했다.
- 연도 하한 없이 영어 중심으로 검색했다. AI는 2025~2026년 현장·무작위 연구를 별도 탐색했다. 검색일이 모든 색인의 최신 수록일을 뜻하지 않는다. 비공개 산업 자료, 유료 DB 전수 검색, 비영어권 문헌 및 국내 척도 검증은 포괄하지 못했다.
- 대표 검색어는 `flow experience in software engineering`, `flow operationalizations challenge skill meta-analysis`, `program comprehension field study`, `interrupted programming resumption cues`, `self interruptions`, `build time waiting`, `modern code review understanding`, `deep work distraction free`, `focus time wellbeing`, `flow short scale reliability`, `measurement reactivity ESM`, `office lighting noise temperature monitors systematic review` 관련 개별 요소명이다.
- AI는 `coding assistants flow experience`, `coding agents waiting parallel task switching`, `developer agency ownership`, `retrospective suggestion timing`, `randomized developer productivity`, `AI skill formation`을 조합했다. 상반된 결과, 한계, 후속 설계 변경과 같은 연구의 여러 판본을 추적했다.
- 우선순위는 개발자의 해당 경험 직접 측정, 개발 과제의 행동·품질, 타 집단의 기전 연구 순이다. 설계와 결과를 확인할 수 있고 대상이나 한계가 식별되는 문헌을 포함했다. 단순 제품 홍보, 출처 없는 복귀시간 상수, 검색 요약만 있고 원 연구를 식별할 수 없는 주장, 모델 벤치마크만으로 사람의 몰입을 논하는 자료는 제외했다. 업체 설문은 대기 문제의 존재를 탐색할 때만 썼다. 실천서 저자의 글과 WHO 설명은 개념 정의용으로만 채택했다.
- **본문**은 공개 본문 중 관련 절까지 읽은 경우, **초록**은 학회·저자·저장소·색인의 초록이나 연구 소개, **발췌**는 재접속 차단·구독 제한 등으로 검색에 노출된 원 출판처 문단만 확인한 경우다. 발췌에서 확인하지 못한 방법·통계는 추정하지 않았다. 연구명은 찾기 쉽게 약칭하거나 한국어로 줄였다. arXiv는 확인한 판본 기준이며 심사 여부를 추정하지 않는다.
- **재현성**은 각 행에서 다수 연구 종합, 독립 표본, 방법 간 수렴, 상충을 구별한다. 별도 표시가 없는 개별 연구는 동일 과제·측정·개입의 독립 재현을 이번 검색에서 확인하지 못했다. 복수 판본과 한 연구 내 반복은 한 건이다. 원자료 재분석과 효과량 재계산은 하지 않았다. 표본 단위가 사람, 응답, 세션 중 무엇인지 구분했고 누락 수치는 확인 불가 또는 연구별 단위가 달라 생략했다.

## 개발 과제와 현장

| 원문 | 확인 범위와 설계 | 관찰한 결과와 적용 한계 |
|---|---|---|
| [D14](https://2023.esec-fse.org/details/fse-2023-research-papers/22/Flow-experience-in-software-engineering) Ritonummi 등, Flow experience in software engineering, FSE 2023 | 초록 · 중요 사건 회상 설문 401명 | 적정 도전·동기·도구 경험·방해 부재, 흡수·수월한 통제·내적 보상·높은 수행이 서술됨. 기억에 남은 사례의 특징 |
| [D7](https://storage.googleapis.com/gweb-research2023-media/pubtools/7065.pdf) Brown 등, Using Logs Data…, CHI 2023 | 본문 · 초기 일지 18명, 75건. 후속 일지·분기 설문과 로그 비교 | 연결된 행동으로 집중 구간 추정. 서로 다른 앱에서 같은 목표를 추구할 수 있음. 몰입 고유의 판별 타당도는 별개 |
| [D1](https://chrisparnin.me/pdf/parnin-sqj11.pdf) Parnin & Rugaber, Resumption strategies, Software Quality Journal | 본문 · 86명 1만 세션과 설문 414명 | 편집 전 다른 곳으로 탐색하지 않은 세션은 7%. 사고 회복 시점은 직접 측정하지 않음 |
| [D17](https://chrisparnin.me/pdf/infoneeds.pdf) Parnin & Rugaber, Programmer Information Needs after Memory Failure | 본문 · 개념 모형과 프로토타입 | 기억 실패 유형과 정보 요구를 연결한다. D1·D2의 독립 재현으로 세지 않음 |
| [D2](https://www.microsoft.com/en-us/research/publication/evaluating-cues-for-resuming-interrupted-programming-tasks/) Parnin & DeLine, Evaluating Cues, CHI 2010 | 초록 · 설문 371명, 별도 통제 실험 | 활동 요약·시간순 기록 두 자동 단서 각각 메모만 쓴 조건 대비 과제 성공률 약 2배. 실험 인원은 초록에서 확인 불가. D1과 다른 질문 |
| [D3](https://arxiv.org/abs/1805.05508) Task Interruption in Software Development Projects | arXiv 초록 · 실무자 17명 4,910개 작업과 설문 132명 | 자발적 전환의 큰 방해 비용. 막힘이 전환을 유발했을 가능성 |
| [D4](https://www.microsoft.com/en-us/research/publication/today-was-a-good-day-the-daily-life-of-software-developers/) Meyer 등, Today was a Good Day | 초록 · Microsoft 개발자 응답 5,971건 | 회의·중단의 평가가 개발 단계와 계획·출시 단계에서 다름. 일별 평가 |
| [D5](https://xin-xia.github.io/publication/TSE17.pdf) Xia 등, Measuring Program Comprehension | 본문 · 7개 프로젝트 실무자 78명, 3,148시간 | 분류된 이해 활동 평균 약 58%, 시니어 비중이 더 낮음. 행동 분류 의존 |
| [D6](https://arxiv.org/abs/2005.13652) Alaboudi & LaToza, Using Hypotheses as a Debugging Aid | arXiv 초록 · 예비 연구와 20명 통제 실험 | 초기 가설의 정확성이 성공 예측. 후보 가설 제공 시 성공 가능성 약 6배로 보고, 위치 제공 효과는 확인 안 됨. 특정 결함 과제 |
| [D8](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) Bacchelli & Bird, Modern Code Review, ICSE 2013 | 초록 · Microsoft 관찰·면담·설문과 수백 개 의견 분류 | 변경 이해와 지식 전달. 리뷰 중 몰입은 미측정 |
| [D9](https://bop.unibe.ch/JEMR/article/view/2429/0) Syntax highlighting as an influencing factor | 초록 · 학생 프로그래머 시선 비교 | 색상 선호와 달리 응시·회귀 차이는 유의하지 않음. 숙련자 전이 제한 |
| [D10](https://www.sciencedirect.com/science/article/pii/S0950584920300045) Time pressure in software engineering | 본문 · 102편 체계적 고찰 | 고품질로 분류한 연구 다수에서 생산성 증가와 품질 감소. 압박 정의·과제 이질성 |
| [D11](https://www.microsoft.com/en-us/research/publication/using-psycho-physiological-measures-to-assess-task-difficulty-in-software-development/) Fritz 등, Using Psycho-Physiological Measures | 초록 · 전문 프로그래머 15명 코드 이해 | 시선·피부전도·EEG로 새 참여자의 명목 난이도 분류 정밀도 64.99%. 몰입 분류 정확도로 해석 금지 |
| [D12](https://christop.club/publications/pdfs/Zuger-etal_2017.pdf) Züger 등, FlowLight, CHI 2017 | 본문 · 다국적 한 기업 지식노동자 449명 설치, 중단 자기기록 36명, 설문 183명 | 중단 46% 감소 보고. 혼합 직군·하위 표본이며 전체의 객관적 기록이 아님 |
| [D15](https://www.incredibuild.com/wp-content/uploads/2023/09/incredibuild_big_dev_build_times.pdf) Big Dev Build Times Survey 2022 | 본문 · C++ 도입 대기업 대상 업체 의뢰 설문 300명, 관리자 중심 | 긴 빌드 대기 불편. 자기보고와 표집·판매 이해관계 때문에 시간 임계값 산정에서 제외 |
| [D16](https://gwern.net/doc/psychology/writing/2017-meyer.pdf) Meyer 등, The Work Life of Developers | 본문 · 4개사 개발자 컴퓨터 20대, 평균 11일 | 빈번한 전환과 주관적 생산성의 개인차. 관찰 자료 |

## AI를 쓰는 개발자

| 원문 | 확인 범위와 설계 | 관찰한 결과와 적용 한계 |
|---|---|---|
| [A1](https://arxiv.org/abs/2206.15000) Barke 등, Grounded Copilot | arXiv 초록 · 20명, 4개 언어, 근거이론 분석 | 가속과 탐색 모드. 고정된 사용자 유형으로 검증되지 않음 |
| [A2](https://glassmanlab.seas.harvard.edu/papers/copilot_lbw_chi22.pdf) Vaithilingam 등, Expectation vs. Experience, CHI 2022 부속 논문 | 본문 · 24명 개인 내 비교 | 다수 선호, 시간·성공률 유의차 없음. 초기 도구와 작은 과제 |
| [A7](https://www.microsoft.com/en-us/research/publication/when-to-show-a-suggestion-integrating-human-feedback-in-ai-assisted-programming/) When to Show a Suggestion? | 초록 · 535명 자료 후향 평가 | 거절 예상 제안의 일부를 숨길 수 있음. 수락 보상 최적화의 제안 품질 저하 위험. 실시간 몰입 효과 미검증 |
| [A4](https://www.microsoft.com/en-us/research/publication/the-effects-of-generative-ai-on-high-skilled-work-evidence-from-three-field-experiments-with-software-developers/) Cui 등, Three Field Experiments | 연구기관 초록 · 세 회사 무작위 접근권 실험, 4,867명 통합 | 완료 과제 +26.08% (보고 SE 10.3%). 개별 추정은 불확실, 경험 적은 층의 채택·증가폭 큼 |
| [A3](https://arxiv.org/abs/2507.09089) Becker 등, Early-2025 AI | arXiv 초록 · 숙련 오픈소스 개발자 16명, 246과제 허용 여부 무작위화 | 소요시간 +19%. 장기 기여한 저장소와 당시 모델로 한정 |
| [A10](https://metr.org/blog/2026-02-24-uplift-update/) METR, 실험 변경 공지 2026-02-24 | 본문 · A3 후속 모집과 편향 분석 | 원 추정 구간 +2~+39%, 후속 기존 참여자 −18% [−38, +9], 신규 −4% [−15, +9]. 비사용 조건 기피. 동일 효과 재현으로 집계하지 않음 |
| [A12](https://arxiv.org/abs/2601.20245) How AI Impacts Skill Formation · [A5](https://www.anthropic.com/research/AI-assistance-coding-skills) 연구팀 설명 | arXiv 초록과 기관 본문 · 같은 연구. 주 실험 모집 52명, 대체로 주니어, 새 Python 라이브러리 | 직후 평가 AI 50%, 직접 67%, 수행시간 유의차 없음. 사용 패턴별 비교는 무작위 배정 아님 |
| [A6](https://ieeexplore.ieee.org/document/11458664/) More Code, Less Understanding? | IEEE 원 초록 발췌 · 69명 개인 내 비교, 학생 47명·연구자 8명·실무자 14명 | 완성도 중앙값 2배 초과, 시간 근거 약함. 코드 질문 응답을 소유의 대리변수로 사용. 주관적 소유감 방향은 추정 보류 |
| [A14](https://arxiv.org/html/2509.12491v1) Good Vibrations? | arXiv 본문 · 실천자 면담 11건 및 온라인 게시물 | 몰입·즐거움이 분석 중 주제로 등장. 자발적 게시, 개발 경력 혼합 |
| [A15](https://yihungchou.com/research/2026-fse/) Chou 등, Building Software by Rolling the Dice, FSE 2026 | 저자 요약 · 방송 7건 약 16시간, 프롬프트 254개와 의견 영상 13건 | 방송 중 응답 대기 평균 20% 초과. 방송 선택 편향, 일상 업무 비율 미상 |
| [A16](https://arxiv.org/abs/2512.14012) Huang 등, Professional Software Developers Don't Vibe, They Control | arXiv v2 초록 · 관찰 13명, 질적 설문 99명 | 숙련자는 품질을 위해 계획·감독 권한 유지. 생산성 체감 |
| [A18](https://arxiv.org/abs/2605.23135) The Impact of AI Coding Assistants on Software Engineering | arXiv v2 초록 · 6개월 간격 두 차례 설문, 158명·101명 중 연결 95명 | 작성에서 검증으로 무게 이동, 긍정적 생산성 인식과 개발 경험 악화 공존. 자기보고이며 몰입 척도 결과로 변환 불가 |
| [A13](https://arxiv.org/html/2610.33588v1) Developers as Managers of AI Agents | arXiv v1 본문 · 실무자 11명 약 15시간 관찰, 프롬프트 255개 | 작성·응답 확인 평균 33.4%, 시간당 과제 전환 0~101.6회. 전환 단위·세션 길이 의존. A15와 분모·활동 정의가 다름 |

## 몰입·인지·동기와 연구 방법

아래는 타 집단의 결과를 개발자에게 옮겨 해석하거나 개념과 방법을 참조한 자료다. 척도를 개발자에게 번역·적용했을 때의 신뢰도까지 보장하지 않는다.

| 원문 | 확인 범위와 설계 | 결과와 한계 |
|---|---|---|
| [F1](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.00158/full) Abuhamdeh, Investigating the Flow Experience | 본문 · 42편 개념 검토 | 조작화 24가지. 선행조건과 상태 혼합 문제 |
| [F2](https://www.tandfonline.com/doi/full/10.1080/17439760.2014.967799) Fong 등, Challenge–skill balance | 출판사 초록 발췌 · 28편 메타분석 | 몰입과 중간 정도 관계. 직장·교육, 경험표집에서 더 약함 |
| [F3](https://www.tandfonline.com/doi/full/10.1080/1750984X.2021.1929402) Harris 등, Flow states and performance | 출판사 발췌 · 스포츠·게임 메타분석 | r=.31, 95% CI [.24, .38]. 인과 방향 미정 |
| [F4](https://pubmed.ncbi.nlm.nih.gov/35926367/) The brain in flow | 초록 · 25편 471명 체계적 고찰 | 주의·집행·보상 관련 영역, 활성 방향 불일치 |
| [F5](https://repository.tudelft.nl/record/uuid%3A2a70a853-e797-485e-a3af-d972fff41336) Antecedents and outcomes of work-related flow | 저장소 초록 · k=113, N=60,110 메타분석 | 작업 자원·행동·결과와의 관계를 종합. 개인별 처방 불가 |
| [F6](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1947914/full) Facilitating flow states in sport | 본문 · 독립 연구 30건 체계적 고찰 | 개입군별 확실성 매우 낮음. 스포츠에 한정 |
| [F7](https://www.researchgate.net/publication/373975862_FSS_Flow_Short_Scale_English_Version) Flow Short Scale 영어판 설명서 | 본문 · 원 도구의 측정 특성 보고 | 10문항 내적 일관성 α=.90, 유창성 .92, 흡수 .80. 한국어판 검증값 아님 |
| [F9](https://calnewport.com/deep-work-rules-for-focused-success-in-a-distracted-world/) Newport, Deep Work | 저자 글 · 실천서의 정의와 주장만 확인 | 방해 없이 인지적으로 어려운 과제에 집중하는 전략. 과학적 효과 추정에서 제외 |
| [F10](https://www.microsoft.com/en-us/research/wp-content/uploads/2023/07/Focus_Time__CHIWork_.pdf) Saha & Iqbal, Focus Time | 본문 · 정보노동자 6주 실험, 개입 15명·대조 10명 | 일정 보호 집단의 더 나은 웰빙 보고. 소표본으로 개발자 몰입 직접 검증 아님 |
| [F8](https://pubmed.ncbi.nlm.nih.gov/31279183/) Flow effects and the perception of time | PubMed 발췌 · 63편 종합 | 시간감 변화와 몰입의 여러 측면 검토. 단일 시간 단서의 진단력 미확인 |
| [T9](https://repub.eur.nl/pub/63839) Bakker, WOLF | 저장소 초록 · 7개 근로자 표본 총 1,346명 | 흡수·즐거움·내적 업무 동기 요인. 한 중단 직후 상태와 시간 단위 다름 |
| [T1](https://memory.psych.missouri.edu/assets/doc/articles/2001/cowan-bbs-2001.pdf) Cowan, The magical number 4 | 본문 · 기억 용량 이론 검토 | 통제 조건과 묶음 단위에 의존. 표시할 창 개수로 변환 불가 |
| [T14](https://pubmed.ncbi.nlm.nih.gov/23020641/) Diamond, Executive functions | PubMed 발췌 · 고찰 | 억제·작업 기억·유연성의 구분. 개발 경험 설명의 이론적 틀 |
| [T11](https://pubmed.ncbi.nlm.nih.gov/21443379/) The expertise reversal effect | 초록 · 학생 104명 실험 | 추가 설명의 효과가 사전 숙련에 따라 역전. 교수 자료 맥락 |
| [T2](https://selfdeterminationtheory.org/wp-content/uploads/2017/03/2017_DeciOlafsenRyan_annurev-orgpsych.pdf) Deci 등, Self-Determination Theory in Work Organizations | 본문 · 이론 및 직장 연구 검토 | 자율적 동기와 통제된 동기 구별. 몰입 진입 실험이 아님 |
| [T3](https://www.hms.harvard.edu/bss/neuro/bornlab/nb204/papers/Schultz_AnnRevPsych_2006.pdf) Schultz, Behavioral theories and the neurophysiology of reward | 본문 · 학습 모형·신경생리 검토 | 예측 오차와 강화 학습의 관계. 동물 근거 포함, 코딩 중 신경전달물질 미측정 |
| [T4](https://onlinelibrary.wiley.com/doi/10.1002/ejsp.674) Lally 등, How are habits formed? | 본문 · 96명 모집, 12주 자기보고, 분석 가능 82명 | 자동성 곡선의 개인차. 곡선 적합 62명 중 양호 39명. 생활 습관 과제 |
| [T5](https://pure-oai.bham.ac.uk/ws/files/81055948/Ashinoff_Abu_Akel_2019_Hyperfocus_the_forgotten_frontier_of_attention_Psychological_Research.pdf) Ashinoff & Abu-Akel, Hyperfocus | 본문 · 개념 고찰 | 과집중과 몰입의 중첩 가능성. 표준 감별 절차 미확립 |
| [T15](https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder) WHO, Gaming disorder | 기관 본문 · 게임이용장애 설명 | 통제 손상·부정적 결과·기능 손상의 경계를 비교하는 용도에 한정 |
| [T6](https://journals.sagepub.com/doi/10.2307/2666999) Edmondson, Psychological Safety | 출판사 초록 발췌 · 제조업 51팀 | 심리적 안전과 학습 행동 관련. 개발팀의 인과효과 미상 |
| [T12](https://pubmed.ncbi.nlm.nih.gov/22420506/) Does a third party observer affect… | PubMed 발췌 · 신경심리 과제 메타분석 | 관찰자 동석 d=−.24, 영역·가시성별 차이. 협력자가 아닌 관찰자 |
| [T13](https://pubmed.ncbi.nlm.nih.gov/19271902/) The influence of clutter on real-world scene search | PubMed 발췌 · 장면 탐색·시선 | 혼잡도가 탐색 집합 크기의 대리값 후보. 실제 IDE 검증 아님 |
| [M1](https://experts.umn.edu/en/publications/tasks-interrupted-how-anticipating-time-pressure-on-resumption-of/) Leroy & Glomb, Tasks interrupted | 대학 원 초록 발췌 | 복귀 압박 예상과 주의 잔여, 복귀 계획이 **끼어든 과제** 수행 저하 완화. 원 과제 복구 효과와 구분 |
| [M2](https://gregtrafton.com/papers/preparing.to.resume.pdf) Trafton 등, Preparing to resume | 본문 · 즉시 중단과 8초 예고 실험 | 예고 시 재개 단축, 즉시 조건도 연습 효과. 최적 예고 길이는 미상 |
| [M3](https://pubmed.ncbi.nlm.nih.gov/26121498/) Stothart 등, Attentional cost | 초록 · 주의 과제 실험 | 휴대전화에 응답하지 않아도 알림에 수행 저하. 업무 메신저 전이는 추론 |
| [M4](https://experts.illinois.edu/en/publications/effects-of-intelligent-notification-management-on-users-and-their/) Iqbal & Bailey, Intelligent notification management | 대학 초록 발췌 · 두 연구 | 경계 전달 시 답답함·반응시간 감소, 경계 종류 구별에 한계 |
| [M5](https://pubmed.ncbi.nlm.nih.gov/19210055/) Sio & Ormerod, Incubation | 초록 · 문제 해결 메타분석 | 발산적 사고에서 더 큰 이점, 고부하 동안 약화. 디버깅 직접 검증 필요 |
| [T8](https://pubmed.ncbi.nlm.nih.gov/36174163/) Measurement reactivity to experience sampling | 초록 · 학생 151명, 14일, 길이·빈도 무작위화, 50명 면담 | 시간에 따른 응답시간·개인 내 변산 변화, 행동 변화 드물고 조건별 효과 혼재 |
| [N1](https://www.bmj.com/content/350/bmj.h1793) CENT 2015 Explanation and elaboration | BMJ 발췌 · 개인 교차시험 보고 지침 | 순서 생성·은폐·이월·기간 효과 보고 참고. 임상 지침에서 형식만 차용 |

## 물리 환경과 회복

| 원문 | 확인 범위와 설계 | 결과와 한계 |
|---|---|---|
| [P1](https://www.cochrane.org/evidence/CD012243_workplace-lighting-improving-alertness-and-mood-daytime-workers) Cochrane, Workplace lighting | 본문 · 주간 근로 연구 5건 | 높은 색온도의 각성 이점 가능성. 낮거나 매우 낮은 확실성 |
| [P2](https://journals.sagepub.com/doi/10.1177/20592043221134392) Cheah 등, Background Music and Cognitive Task Performance | 본문 · 논문 95편, 실험 154건 | 기억·언어, 어려운 과제에서 방해 경향. 가사·개인차, 방법 이질성 |
| [P3](https://pubmed.ncbi.nlm.nih.gov/38428577/) White noise or pink noise | 초록 · 아동·대학생 연령 메타분석 | ADHD 또는 높은 증상군 13건 335명 g=.249, 비교군 11건 335명 g=−.212. 임상·성인 개발자 추천에 사용 불가 |
| [P4](https://dael.euracoustics.org/landing_pages/aaua/65106.html) Effects of Five Speech Masking Sounds | 초록 · 54명 7조건 | 말소리 대비 물소리 마스킹 이점. 침묵 대비 다수 조건에서 단기 기억 저하 |
| [P5](https://cbe.berkeley.edu/research/indoor-temperature-office-work-performance/) Berkeley CBE, Indoor Temperature and Office Work Performance | 연구팀 결과 요약 | 기존 최적 온도 곡선의 신뢰도 문제. 극한 온도까지 무관하다는 근거 없음 |
| [P6](https://pubmed.ncbi.nlm.nih.gov/26502459/) Allen 등, Associations of Cognitive Function Scores… | PubMed 발췌 · 24명 6일 통제 노출 | 사무실 조건별 인지 점수 차이. 특정 기체 단독의 몰입 효과로 전이 불가 |
| [P7](https://pubmed.ncbi.nlm.nih.gov/31809202/) Does Using Multiple Computer Monitors… | 초록 · 18편 체계적 고찰 | 선호 근거 강함, 실험실 효율 근거 중간, 목 자세 부담 가능성 |
| [P8](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0272460) Albulescu 등, Give me a break! | 본문 · 메타분석 | 활력 d=.36 (9건), 피로 감소 .35 (9건), 전체 수행 .16 (15건, p=.116). 장기 지속성 미상 |
| [P9](https://www.med.upenn.edu/uep/assets/user-content/documents/LimDinges2010MetaAnalysis.pdf) Lim & Dinges, Short-term sleep deprivation | 본문 · 70편 메타분석 | 단순 주의 누락 영향 큼, 추론 정확도 차이 불확실. 완전 수면 박탈 조건 |
| [P10](https://pubmed.ncbi.nlm.nih.gov/39883421/) Effects of acute exercise on cognitive function | PubMed 발췌 · 30개 종합 연구, 고유 연구 383건, 18,347명 | 주의 평균 표준화 차이 .37. 운동 형태와 집단 혼합 |
| [P11](https://pubmed.ncbi.nlm.nih.gov/40293205/) Chronotype and synchrony effects | 초록 · 65건 체계적 고찰 | 80% 넘는 연구에서 시간형 주효과 없음. 일부 시간대 일치 효과 |
| [P12](https://pubmed.ncbi.nlm.nih.gov/28368549/) Take a Stand! | PubMed 발췌 · 사무직 군집 무작위 시험의 이차 결과 | 한 달 목·어깨 통증 차이 미확인. 자세 변경의 몰입 효과는 측정 밖 |

## 해석 규칙

r은 상관, d와 g는 표준화 차이, CI는 신뢰구간, SE는 표준오차다. 서로 다른 결과의 수치를 합산하거나 순위화하지 않았다. 유의하지 않은 차이에는 표본 부족 가능성도 남는다. 다음 갱신에서는 차단된 원문 확보, 참여자 중복 확인, 효과량과 구간의 이중 추출, 한국어 측정 동등성 및 독립 재현 검색을 우선한다.
