# Runaway Laundry

우산으로 낙하 속도를 조절하는 2D 웹게임 프로토타입.

```sh
npm ci
npm run dev
```

`시작` 버튼으로 출발한다. `←`와 `→`로 이동하고, `Space`를 누르는 동안 우산을 편다. `R`로 처음 위치에서 다시 시작한다.

## 폴더 구조

| 경로 | 역할 |
| --- | --- |
| `src/router.tsx`, `src/pages/` | URL과 화면 연결 |
| `src/components/layout/` | 공통 레이아웃 |
| `src/components/ui/` | 템플릿의 재사용 UI |
| `src/components/only-page/fall-prototype/` | 낙하 테스트 화면과 SCSS Module |
| `src/hooks/useFallPrototype.ts` | 키보드 입력과 프레임 갱신 |
| `src/utils/fallPhysics.ts` | 이동, 우산 감속, 화면 경계와 착지 계산 |
| `src/types/fallPrototype.ts` | 플레이어 상태 타입 |
| `src/styles/` | 전역 스타일과 SCSS 변수 |
