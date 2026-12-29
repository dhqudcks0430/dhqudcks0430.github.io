# 오병찬 성장 일지

Astro로 만든 개인 블로그. `master`에 push하면 GitHub Actions가 빌드해서 GitHub Pages에 올린다.

## 글 쓰기

```bash
npm install
npm run new -- writeup dreamhack-cookie "Dreamhack cookie 풀이"
npm run dev
```

첫 번째 값은 `writeup`(문제 풀이), `opencheck`, `activity`(활동) 중 하나이고, 두 번째 값이 주소가 된다.
글은 `src/content/<종류>/<주소>.mdx`에 만들어진다. 필수 항목은 `title`과 `date`이고, 문제 풀이는 `field`, 활동은 `event`가 더 필요하다. 나머지는 비워 둬도 된다.

`draft: true`인 글은 `npm run dev`에서만 보인다. 다 쓰면 그 줄을 지운다.
**이 레포는 공개라서 초안도 push하면 GitHub에서 보인다.** 아직 공개하면 안 되는 내용은 커밋하지 않는다.

## 고민한 흔적 남기기

- 틀린 가설: `~~이렇게 줄을 긋는다~~`
- 나중에 든 생각: 해당 문단 바로 앞에 `<Note date="2027-01-10">지금 보면 이 가정부터 틀렸다.</Note>`
- 글 목록 옆에 붙일 한 줄: 글 머리에 `note: 한 줄`

## 주의

MDX는 본문의 `{`와 `<`를 코드로 읽는다. `DH{...}` 같은 문자열은 백틱으로 감싼다.

## 폴더

- `src/content/` 글
- `templates/` 글 종류별 틀
- `src/styles/global.css` 디자인 전체
- `archive/old-writeups/` 예전 영문 풀이. 사이트에는 나오지 않는다.
