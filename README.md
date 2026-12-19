# 대장간의 전설 — 랜딩 페이지

도트 감성 대장간 경영 시뮬레이션 **대장간의 전설**의 소개 페이지. 빌드 도구 없는 정적 사이트(HTML + CSS + ES Modules)입니다.

## 실행

```bash
python3 -m http.server 8080   # 저장소 루트에서
# http://localhost:8080
```

ES Modules를 쓰므로 `file://` 이 아닌 HTTP 서버로 열어야 합니다.

## 구조

```
index.html              마크업 골격 (섹션별 빈 컨테이너)
css/
  base.css              디자인 토큰(색·폰트), 리셋, 타이포
  layout.css            컨테이너, 내비, 히어로, 그리드
  components.css        버튼·카드·탭·표 등 재사용 컴포넌트
js/
  main.js               진입점: 모듈 조립만 담당
  data/content.js       ★ 문구·수치 데이터 (내용 수정은 여기만)
  lib/dom.js            DOM 헬퍼, 영상 지연 로딩
  sections/render.js    데이터 → 카드·표·목록 렌더링
  sections/craft.js     4공정 탭 + 견습/장인 토글
  sections/ui.js        내비, 등장 애니메이션
scripts/optimize-media.sh  원본 GIF → mp4/포스터 변환
assets/media, assets/posters  변환 결과 (아래 참고)
```

## 미디어 준비 (필수)

게임 플레이 GIF(960×540, 합계 약 37MB)는 `mp4`로 변환해 씁니다. 변환 결과는 약 1.5MB입니다.

```bash
scripts/optimize-media.sh <GIF가 있는 폴더>   # ffmpeg 필요
```

`assets/media/<이름>.mp4`, `assets/posters/<이름>.jpg` 가 생성됩니다.
사용하는 이름: `title walk tutorial opening sale return dungeon review craft-0..3 craft-engrave master-0..3 master-engrave`.
파일이 없어도 페이지는 깨지지 않고 어두운 배경만 보입니다. 생성한 파일을 커밋하면 GitHub Pages 등으로 바로 배포할 수 있습니다.

## 수정 가이드

| 하고 싶은 일 | 고칠 곳 |
|---|---|
| 문구·표·캐릭터·크레딧 변경 | `js/data/content.js` |
| 색·폰트 변경 | `css/base.css` 의 `:root` |
| 새 섹션 추가 | `index.html` 에 컨테이너 → `render.js` 에 렌더러 → `components.css` 에 스타일 |

## 협업 규칙

- 브랜치: `feature/<주제>` → PR → 리뷰 후 병합
- 내용(데이터)과 표현(CSS)과 동작(JS)을 섞지 않습니다.
- 개인 정보(이름·학번 등)는 문구에 넣지 않습니다.

## 라이선스 · 크레딧

게임에 쓰인 외부 리소스의 출처와 라이선스는 페이지 하단 *CREDITS* 섹션(`js/data/content.js`)에 있습니다.
