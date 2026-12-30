# README 작성 기준과 이미지

[프로젝트 README](../../README.md)는 개발자가 디버깅을 잠깐 멈췄다가 돌아오는 순서에 맞춰 썼어요. 확장 화면에 적용한 기준은 [0.2.5 UI·UX 설계 근거](../../extension/UX-0.2.5.md)에 정리했어요.

## 글을 쓸 때

| 기준 | README에 적용한 방법 | 참고한 자료 |
| --- | --- | --- |
| 사용 장면부터 보여주기 | 설치 전에 캐시 문제를 조사하다가 회의에 들어가는 상황과 돌아왔을 때 보이는 카드를 보여줘요. | 토스 [가치를 먼저 제공하기](https://technical-writing.dev/architecture/value-first-cost-later.html) · [es-hangul](https://github.com/toss/es-hangul#사용-예시) |
| 필요한 정보만 먼저 보여주기 | 설치와 사용법을 앞에 두고 선택 사항인 실험 기록, 연구 근거, 개발 안내를 분리했어요. | 토스 [정보 구조 만들기](https://technical-writing.dev/architecture/index.html) · [es-toolkit 한국어 README](https://github.com/toss/es-toolkit/blob/main/README-ko_kr.md) |
| 다음 행동을 구체적으로 쓰기 | 단축키와 화면에 표시되는 명령 이름을 나란히 적고, 저장과 취소 후 어디로 돌아가는지 설명해요. | 토스 [구체적으로 쓰기](https://technical-writing.dev/sentence/concreteness.html) · [토스의 8가지 라이팅 원칙들](https://toss.tech/article/8-writing-principles-of-toss) |
| 이미지 없이도 따라 할 수 있게 쓰기 | 조작 방법은 본문에 적어요. 화면에는 핵심 내용을 설명하는 대체 텍스트를 붙이고 장식용 그림은 대체 텍스트를 비워요. | 토스 [이미지 대체 텍스트](https://frontend-fundamentals.com/a11y/alt-text/image-alt.html) · [GitHub 테마별 이미지와 대체 텍스트 안내](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github#adding-an-image-to-suit-your-visitors) |

## 화면을 갱신할 때

VS Code의 별도 프로필에서 복귀 카드 `0.2.5`를 열고 예시를 입력해 캡처했어요. 실제 작업 기록이나 실험 응답은 사용하지 않았어요.

| 화면 | 재현 방법 | Light Modern | Dark Modern |
| --- | --- | --- | --- |
| 잠시 멈추기 | 아래 두 줄을 각각 입력해요. | [밝은 화면](pause-light.png) | [어두운 화면](pause-dark.png) |
| 이어 보기 | 카드를 저장하고 같은 폴더에서 다시 열어요. | [밝은 화면](resume-light.png) | [어두운 화면](resume-dark.png) |
| 실험 기록 | 첫 회차에서 `2`, `1`을 차례로 눌러요. 캡처한 뒤에는 `Esc`로 취소해요. | [밝은 화면](experiment-light.png) | [어두운 화면](experiment-dark.png) |

```text
캐시를 비우니 테스트가 통과했다.
캐시 키에 사용자 ID가 들어가는지 확인한다.
```

같은 화면의 두 이미지는 같은 크기로 맞춰요. GitHub에서 어두운 테마용 이미지를 선택할 수 있도록 `<picture>`의 `<source>`에 어두운 이미지를, `<img>`에 밝은 이미지를 연결해요.

## 표지 그림

[the-zone.png](the-zone.png)는 기본 이미지 생성 도구 `image_gen`으로 만든 투명 배경의 책갈피 그림이에요. 아래 프롬프트로 만들었어요.

```text
An original 3D illustration for The Zone, a coding bookmark. A small white ceramic code card with two short, debossed blue lines and a single vivid cobalt-blue satin bookmark ribbon folded over its upper-right edge, its tail a sharp V notch. Soft rounded corners, slight three-quarter tilt, clean playful industrial design, soft studio light, bold silhouette legible at 100 px. Center this single object on a square transparent background with a little breathing room. No lettering, no logos, no scenery, no extra objects.
```
