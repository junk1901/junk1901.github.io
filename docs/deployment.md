# 배포

`main`에 push하면 `deploy.yml`이 `ci.yml`의 검사를 모두 실행하고, 통과한 결과물만 GitHub Pages에 올립니다. Pull Request에서는 검사만 하고 배포하지 않습니다.

## 처음 배포하기 전

1. 저장소 Settings > Pages의 Source를 **GitHub Actions**로 바꿉니다. 지금은 브랜치에서 바로 게시하는 방식이라, 바꾸지 않고 `main`에 병합하면 Astro 원본이 그대로 게시될 수 있습니다.
2. 공개해도 되는 내용인지 확인합니다. 저장소가 공개 상태라 브랜치를 push하는 것만으로도 소스와 본문이 공개됩니다.
3. Pull Request의 CI가 통과한 뒤 병합합니다.

## 배포 후 확인

- `https://junk1901.github.io/`와 상세 페이지를 직접 열고 새로고침합니다.
- 없는 주소에서 404 페이지가 나오는지 봅니다.
- 검색, 테마, 필터와 근거 링크를 로그아웃 상태에서 확인합니다.

## 되돌리기

문제가 된 커밋을 `git revert`하고 `main`에 병합하면 이전 내용이 다시 배포됩니다. 급하면 Actions에서 마지막으로 성공한 Deploy 실행을 다시 실행합니다.

## 권한

CI는 `contents: read`만 씁니다. `pages: write`와 `id-token: write`는 배포 작업에만 있습니다. 액션은 커밋 SHA로 고정했습니다.
