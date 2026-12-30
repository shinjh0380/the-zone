<p align="center">
  <img src="docs/images/the-zone.png" width="120" alt="">
</p>

<h1 align="center">The Zone</h1>

<p align="center">
  <strong>디버깅을 멈출 때 두 줄을 남기고, 돌아오면 다음에 확인할 일부터 보세요.</strong><br>
  VS Code에서 폴더마다 복귀 카드 한 장을 쓸 수 있어요.
</p>

<p align="center">
  <a href="#설치하기">설치하기</a> ·
  <a href="#복귀-카드-쓰기">복귀 카드 쓰기</a> ·
  <a href="#실험-기록하기">실험 기록하기</a> ·
  <a href="docs/research/README.md">연구 읽기</a>
</p>

캐시를 비우자 실패하던 테스트가 통과했어요. 회의에 들어가기 전에 테스트 결과와 다음에 확인할 일을 적어 뒀어요. 회의가 끝나고 **이어 보기**를 열면 이렇게 보여요.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/resume-dark.png">
    <img src="docs/images/resume-light.png" width="680" alt="이어 보기 화면. 캐시를 비우니 테스트가 통과했다는 근거 아래에 ‘캐시 키에 사용자 ID가 들어가는지 확인한다’가 강조돼 있어요.">
  </picture>
</p>

## 설치하기

**Windows x64 · VS Code Desktop 1.100.0 이상**에서 사용할 수 있어요. 복귀 카드를 쓰려면 신뢰할 수 있는 로컬 폴더 하나를 여세요.

**설치 파일이 있다면** VS Code 확장 보기에서 **… → VSIX에서 설치**를 선택하고 `the-zone-return-card-0.2.5.vsix`를 여세요.

**소스에서 설치하려면** 저장소 전체를 내려받고 최상위 폴더에서 PowerShell로 다음 명령을 실행하세요. Node.js 22.23.2와 npm 10.9.8로 확인했어요.

```powershell
Set-Location .\extension
npm.cmd ci
npm.cmd run package
code --install-extension .\the-zone-return-card-0.2.5.vsix
```

`code` 명령을 찾을 수 없다면 위 메뉴에서 `extension` 폴더에 만들어진 VSIX를 여세요.

## 복귀 카드 쓰기

코드 편집기에 커서를 두고 단축키를 누르세요. 명령 팔레트에서도 같은 기능을 열 수 있어요.

| 언제 | 단축키 | 명령 팔레트 |
| --- | --- | --- |
| 작업을 멈출 때 | `Ctrl+Alt+Shift+M` | The Zone: 잠시 멈추기 |
| 작업을 이어갈 때 | `Ctrl+Alt+Shift+R` | The Zone: 이어 보기 |
| 실험에 참여할 때만 | `Ctrl+Alt+Shift+E` | The Zone: 실험 기록 |

1. **멈출 때** 첫 칸에 판단과 근거를 적고 `Enter`를 누르세요. 두 번째 칸에는 돌아오자마자 해 볼 일 하나를 적으세요.
2. **저장할 때** `Ctrl+Enter`를 누르세요. 저장하지 않고 닫으려면 `Esc`를 누르세요.
3. **돌아왔을 때** 같은 폴더에서 **이어 보기**를 열고 강조된 일을 확인하세요. `Esc`로 편집기에 돌아갈 수 있어요.

<details>
<summary>두 줄을 입력한 화면 보기</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/pause-dark.png">
    <img src="docs/images/pause-light.png" width="680" alt="잠시 멈추기 화면. 첫 칸에 테스트 결과를, 두 번째 칸에 캐시 키에서 확인할 항목을 입력한 예시예요.">
  </picture>
</p>
</details>

**카드는 폴더마다 한 장씩 로컬에 저장돼요.** 같은 폴더에서 브랜치를 바꿔도 같은 카드가 보여요. 민감한 코드나 토큰은 적지 마세요.

[카드 수정·삭제](extension/README.md#돌아왔을-때) · [카드 저장 범위](extension/README.md#카드-저장-범위)

## 실험 기록하기

복귀 카드가 몰입을 되찾는 데 도움이 되는지는 아직 검증 중이에요. 카드만 사용해도 돼요. **실험 기록은 직접 열 때만 나타나고 작업 시간을 자동으로 재지 않아요.**

비교해 보고 싶다면 하루에 한 번, 비슷한 작업이 끊긴 상황에서 12회 동안 기록하세요.

- **작업 전**에 `Ctrl+Alt+Shift+E`로 차례를 확인하세요. A일 때는 평소처럼 메모하되 복귀 카드를 쓰거나 열지 않아요. B일 때는 멈출 때 카드를 쓰고 돌아오면 읽어요.
- **돌아온 뒤** 첫 20분이 지나고 일이 자연스럽게 멈췄을 때, 다시 몰입하기까지 걸린 시간과 생각을 되찾기까지 걸린 시간, 몰입 깊이, 추가로 끊긴 횟수를 답하세요.
- **숫자키**로 답하면 다음 문항으로 넘어가요. `Ctrl+Enter`로 저장하거나 `Esc`로 취소하면 기록 탭이 닫혀요. 원래 편집기가 열려 있으면 작업하던 위치로 돌아가요. 취소하면 회차가 그대로예요.

<details>
<summary>두 문항에 답한 화면 보기</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/experiment-dark.png">
    <img src="docs/images/experiment-light.png" width="720" alt="실험 기록 화면. 재몰입은 2~5분, 생각 복구는 1분 이내로 답했고 세 번째 문항인 몰입 깊이에 포커스가 있어요.">
  </picture>
</p>
</details>

기록 때문에 작업이 두 번 이상 끊기면 실험을 멈추세요. [기록 방법과 CSV 저장](extension/README.md#실험-기록) · [12회 실험 계획과 결과 해석](docs/research/return-card-pilot.md)

## 더 알아보기

| 궁금한 점 | 문서 |
| --- | --- |
| 개발자의 몰입을 어떤 조건에서 연구했나요? | [연구 요약](docs/research/README.md) · [근거와 한계](docs/research/references.md) · [인터뷰 질문 30개](docs/research/interview-questions.md) |
| 왜 복귀 카드부터 만들었나요? | [개발 환경 제안](docs/product/development-environment.md) · [초기 MVP 명세](docs/product/return-card-mvp.md) |
| 화면과 문구는 어떻게 정했나요? | [0.2.5 UI·UX 설계 근거](extension/UX-0.2.5.md) · [README 작성 기준과 이미지](docs/images/README.md) |
| 직접 빌드하고 테스트하려면 어떻게 하나요? | [확장 개발 안내](extension/README.md#개발) |
