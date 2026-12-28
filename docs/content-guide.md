# 콘텐츠 작성

## 원칙

- 실제로 확인한 사실만 씁니다. 수치에는 측정 조건을 함께 적습니다.
- 확인하지 못한 개선, 목표, 추정은 결과처럼 쓰지 않습니다.
- 비공개 저장소의 내용, 계정 정보, 내부 주소, 로그 원문은 넣지 않습니다.

## 지표 추가

1. `src/data/measurements`에 원자료를 넣습니다.
2. `src/data/metrics.ts`에 지표를 정의합니다. 단위, 조건, 근거 ID가 필요합니다.
3. 본문에서는 ID로만 참조합니다.

## 근거 자료

`src/data/evidence.ts`의 `visibility`는 네 가지입니다.

| 값           | 뜻                               | 링크 |
| ------------ | -------------------------------- | ---- |
| `public`     | 로그아웃 상태에서도 열린다       | 필수 |
| `private`    | 비공개 저장소                    | 금지 |
| `lab-record` | 교육 실습 기록. 원시 로그는 없다 | 금지 |
| `pending`    | 공개용 자료 준비가 필요하다      | 금지 |

## 연락처와 이력서 PDF

`src/data/profile.ts`의 `email`과 `resumePdf`가 `null`이면 화면에 나타나지 않습니다. PDF는 `public/resume/`에 넣고 경로를 적습니다. PDF 안의 전화번호와 주소도 공개된다는 점을 먼저 확인합니다.

## 사례 추가

`src/content/troubleshooting`에 MDX를 만들고 `src/lib/routes.ts`의 `caseIds`에 추가합니다. 본문 순서는 요약과 영향, 재현, 조사, 원인, 해결, 검증, 한계입니다. 추가한 뒤 `npm run validate:content`를 실행합니다.
