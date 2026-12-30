# 복귀 카드와 실험 기록 · 0.2.5

## 공개 자료와 적용 범위

| 토스 공식 자료 | 확인한 내용과 The Zone의 결정 |
| --- | --- |
| [라이팅 원칙](https://toss.tech/article/8-writing-principles-of-toss) · [오류 메시지 사례](https://toss.tech/article/21021) | 먼저 결과를 예측할 수 있게 쓴다. VS Code에서는 ‘저장하고 닫기’, 탭이 유지되는 브라우저에서는 ‘기록 저장’으로 구분한다. 빈칸, 줄바꿈, 초과 글자 수에 따라 고칠 방법을 해당 칸 아래에 보여 준다. |
| [앱인토스 UX 가이드](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md) · [컴포넌트 사용 범위](https://developers-apps-in-toss.toss.im/design/components.md) | 이탈을 막지 않고 행동을 명확히 설명한다. 미니앱 전용 배치 규칙과 리소스는 가져오지 않았다. 실험은 직접 열며 Esc로 회차를 유지한다. |
| [TDS Mobile TextField](https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-field/) · [Button](https://tossmini-docs.toss.im/tds-mobile/components/button/) | 오류 도움말과 처리 중 상태를 보여 주는 컴포넌트 사례다. 카드 입력에 설명과 오류를 연결하고 저장·삭제 중에는 버튼에 aria-busy를 표시한다. |
| [웹 접근성](https://toss.tech/article/A11y_Fundamentals) · [색상 체계](https://toss.tech/article/tds-color-system-update) | 기본 폼 조작을 살리고 배경과 글자의 조합을 확인한다. VS Code 테마 색을 쓰고 현재 문항은 세로선, 선택한 답은 안쪽 테두리로도 구분한다. |
| [VoiceOver 사례](https://toss.tech/article/voiceover_usability) · [TDS 가이드 제작](https://toss.tech/article/toss-design-system-guide) | iOS 발화 순서와 컴포넌트 문서화 사례다. 웹뷰의 탭 순서나 화면 구성에 대한 의무 규칙으로 해석하지 않았다. |

공개 문서에서 확인한 범위만 반영했다. 다음 확인 항목 강조, 숫자 키 표시, 폭별 열 수와 단축키 묶음은 이 확장에 맞춘 판단이다.

## 다음에 확인할 가설

실패한 테스트를 디버깅하다가 쉬고 돌아온 개발자가 다음 검증을 빨리 찾으면 생각을 되찾는 시간이 짧아질 수 있다. 기존 카드와 새 카드를 비슷한 중단 상황에서 한 번씩 번갈아 써 보고, 첫 20분의 생각 복구 시간대와 재몰입 시간대, 직접 평가한 몰입 깊이, 추가 중단 횟수와 기록 부담을 비교한다. 복구가 빨라지지 않거나 중단·부담이 늘면 강조 방식과 안내량을 재검토한다. 이 비교는 기존 평소 방식 대 카드 실험과 분리한다. 화면 시험만으로 몰입 효과를 판단할 수 없다.
