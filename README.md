# 작은 걸음

> 잊지 않기 위한 발버둥 — 공부한 내용을 기록하는 개인 블로그와 포트폴리오

- 블로그: <https://pwsusc10.github.io>
- 포트폴리오: <https://pwsusc10.github.io/portpolio/>

## 구성

이 저장소는 두 부분으로 되어 있습니다.

| 경로 | 내용 | 빌드 |
| --- | --- | --- |
| `/` | Jekyll 기반 TIL 블로그 | Jekyll (YAT 테마) |
| `/portpolio/` | 프로젝트 포트폴리오 | 정적 HTML/CSS/JS (Jekyll이 그대로 복사) |

### 블로그

공부하면서 정리한 내용을 글로 남깁니다. 글은 `_posts/`에 `YYYY-MM-DD-제목.md` 형식으로 작성합니다.

| 주제 | 글 |
| --- | --- |
| Git | git 정리 |
| 자료구조·알고리즘 | 이진 탐색, 자료구조, 리스트(1–5), Stack(배열·리스트·계산기), 알고리즘 |
| Node.js | Node 소개, NPM·NVM, Express.js, 렌더링, Node 실수 정리, Socket 실수 정리 |
| 네트워크·웹 | HTTP(1–3), RESTful API |

글 머리말(front matter) 예시:

```yaml
---
layout: post
title: 글 제목
subtitle: 부제목 (선택)
categories: TIL
tags: [태그]
---
```

댓글은 [utterances](https://utteranc.es/)로 이 저장소의 GitHub Issues에 저장됩니다.

### 포트폴리오

Embedded / Software 개발 프로젝트를 정리한 페이지입니다. 메인(`portpolio/index.html`)에서 각 프로젝트 상세 페이지로 이동합니다.

| 프로젝트 | 상세 페이지 |
| --- | --- |
| 휴대용 드론 탐지기 개발 | `projects/drone-detector.html` |
| 유독가스 탐지 센서 개발 | `projects/toxic-gas.html` |
| LoRa 워키토키 | `projects/lora-walkie-talkie.html` |
| RC Car 기반 군집 제어 시스템 | `projects/rc-car-platoon.html` |
| CISCO Innovation Challenge | `projects/cisco-challenge.html` |
| SSOKDAK(쏙닥) | `projects/ssokdak.html` |
| ClassConnect | `projects/classconnect.html` |
| TravelMate | `projects/travelmate.html` |

프로젝트별 아키텍처 다이어그램은 `projects/arch/*.svg`에, 공통 스타일과 스크립트는 `assets/style.css`, `assets/site.js`에 있습니다.

## 디렉터리 구조

```text
.
├── _config.yml          # 사이트 설정 (제목, URL, 댓글, 플러그인)
├── _data/               # 테마 기본값, 번역 언어 목록
├── _includes/           # 테마 부분 템플릿 (헤더, 푸터, 사이드바, 확장 기능)
├── _layouts/            # 페이지 레이아웃 (home, post, about, archives …)
├── _posts/              # 블로그 글
├── _sass/               # 테마 스타일
├── assets/              # 블로그 CSS, JS, 이미지
├── portpolio/           # 포트폴리오 (정적 페이지)
│   ├── index.html
│   ├── profile.jpg
│   ├── assets/          # style.css, site.js
│   └── projects/        # 프로젝트 상세 페이지, arch/ 다이어그램
├── index.html           # 블로그 홈
├── about.html           # 소개
├── archives.html        # 연도별 글 목록
├── categories.html      # 카테고리별 글 목록
├── tags.html            # 태그별 글 목록
└── 404.html
```

## 로컬 실행

Ruby와 Bundler가 필요합니다.

```bash
bundle install
bundle exec jekyll serve
```

브라우저에서 <http://localhost:4000>(블로그)과 <http://localhost:4000/portpolio/>(포트폴리오)를 열어 확인합니다. `_config.yml`을 바꾼 경우에는 서버를 다시 시작해야 반영됩니다.

## 배포

`main` 브랜치에 push하면 GitHub Pages가 사이트를 빌드해 배포합니다.

## 크레딧

블로그는 [jekyll-theme-yat](https://github.com/jeffreytse/jekyll-theme-yat)(MIT, © JeffreyTse) 테마를 기반으로 합니다. 라이선스 전문은 [LICENSE.txt](LICENSE.txt)에 있습니다.
