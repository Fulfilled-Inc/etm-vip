# 서비스 설계 문서 (System Design)

> 프로젝트: ETM VIP  
> 버전: v0.1 (초기 설계)  
> 작성일: 2026-03-26

---

## 1. 프로젝트 개요

벤치마킹 사이트의 IT 구조를 참고하여, **도시 기반 카테고리형 콘텐츠 플랫폼**을 자체 구축합니다.  
Wix의 한계를 극복하고 높은 성능, SEO, 확장성을 갖춘 독립 플랫폼을 목표로 합니다.

### 핵심 목표
- **고성능**: SSR/SSG 기반 빠른 로딩
- **SEO 최적화**: 완전한 메타 태그/OG/구조화 데이터 제어
- **다국어 지원**: 한국어/영어 (추후 확장 가능)
- **CMS 기능**: 관리자가 직접 콘텐츠를 관리할 수 있는 어드민
- **메신저 통합**: 카카오톡/텔레그램 상담 연동
- **반응형 디자인**: 모바일 최적화

---

## 2. 권장 기술 스택

### Frontend
| 항목 | 기술 | 선정 근거 |
|------|------|-----------|
| 프레임워크 | **Next.js 15 (App Router)** | SSR/SSG 하이브리드, 강력한 SEO, React 생태계 |
| 언어 | **TypeScript** | 타입 안정성, 유지보수성 |
| 스타일링 | **Tailwind CSS** | 유틸리티 퍼스트, 빠른 UI 개발, 반응형 용이 |
| UI 컴포넌트 | **Radix UI + shadcn/ui** | 접근성 내장, 커스터마이징 자유도 |
| 다국어 | **next-intl** | Next.js App Router 네이티브 지원 |
| 이미지 최적화 | **Next.js Image** | 자동 WebP 변환, lazy loading, CDN |
| 애니메이션 | **Framer Motion** | 부드러운 전환 효과 |

### Backend / CMS
| 항목 | 기술 | 선정 근거 |
|------|------|-----------|
| CMS | **Payload CMS 3.0** | 오픈소스, Next.js 네이티브 통합, 자체 호스팅 |
| DB | **PostgreSQL** | 관계형 데이터에 최적, Payload 공식 지원 |
| 파일 스토리지 | **AWS S3 / Cloudflare R2** | 이미지/미디어 저장, CDN 연계 |
| 인증 | **Payload Auth (내장)** | 관리자 인증, 역할 기반 접근 제어 |

### 인프라
| 항목 | 기술 | 선정 근거 |
|------|------|-----------|
| 호스팅 | **Vercel** (프론트) + **Railway/Fly.io** (CMS) | Next.js 최적화, 글로벌 Edge |
| CDN | **Vercel Edge / Cloudflare** | 정적 자산 캐싱 |
| 도메인/DNS | **Cloudflare** | DDoS 방어, DNS 관리 |
| 모니터링 | **Vercel Analytics + Sentry** | 성능/에러 모니터링 |

### 대안 (경량 옵션)
> 초기에 빠르게 MVP를 출시하고 싶다면:

| 항목 | 경량 대안 | 비고 |
|------|-----------|------|
| CMS | **MDX 파일 기반** | DB 없이 Git 기반 콘텐츠 관리 |
| DB | **SQLite (Turso)** | 서버리스 엣지 DB |
| 호스팅 | **Vercel 단일 배포** | 프론트+API 통합 |

---

## 3. 데이터 모델

### 3.1 ER 다이어그램 (핵심 엔티티)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    City      │     │   Category   │     │    Post      │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │──┐  │ id           │──┐  │ id           │
│ name         │  │  │ name         │  │  │ title        │
│ slug         │  │  │ slug         │  │  │ slug         │
│ description  │  │  │ icon         │  │  │ content      │
│ heroImage    │  │  │ description  │  │  │ excerpt      │
│ order        │  │  │ order        │  │  │ thumbnail    │
│ isActive     │  │  │ isActive     │  │  │ viewCount    │
│ locale       │  │  │ locale       │  │  │ cityId (FK)  │
│ createdAt    │  │  │ createdAt    │  │  │ categoryId   │
│ updatedAt    │  │  │ updatedAt    │  │  │ author       │
└──────────────┘  │  └──────────────┘  │  │ status       │
                  │                    │  │ locale       │
                  │  ┌──────────────┐  │  │ publishedAt  │
                  │  │ CityCategory │  │  │ seo (json)   │
                  │  ├──────────────┤  │  │ createdAt    │
                  └──│ cityId (FK)  │  │  │ updatedAt    │
                     │ categoryId   │──┘  └──────────────┘
                     │ isActive     │
                     └──────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   FAQ        │     │   Page       │     │   Setting    │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │     │ id           │     │ id           │
│ question     │     │ title        │     │ siteName     │
│ answer       │     │ slug         │     │ logo         │
│ order        │     │ content      │     │ contact      │
│ locale       │     │ locale       │     │ socialLinks  │
│ createdAt    │     │ createdAt    │     │ messengerCTA │
└──────────────┘     └──────────────┘     │ footerInfo   │
                                          │ seoDefaults  │
┌──────────────┐                          └──────────────┘
│   Media      │
├──────────────┤
│ id           │
│ url          │
│ alt          │
│ width        │
│ height       │
│ mimeType     │
│ createdAt    │
└──────────────┘
```

### 3.2 주요 관계
- **City ↔ Category**: 다대다 (CityCategory 중간 테이블)
- **Post → City**: 다대일 (하나의 포스트는 하나의 도시에 속함)
- **Post → Category**: 다대일 (하나의 포스트는 하나의 카테고리에 속함)
- **FAQ**: 독립 엔티티, 순서(order) 관리
- **Setting**: 싱글톤 (사이트 전역 설정)

---

## 4. URL 구조 설계

```
/{locale}                           # 홈페이지
/{locale}/{citySlug}                # 도시별 랜딩 페이지
/{locale}/{citySlug}/{categorySlug} # 도시+카테고리 포스트 리스트
/{locale}/post/{postSlug}           # 블로그 상세 페이지
/{locale}/blog                      # 전체 블로그 리스트
/{locale}/guide                     # 가이드 페이지

예시:
/ko                     → 한국어 홈
/en                     → 영문 홈
/en/ho-chi-minh         → 호치민 랜딩
/en/ho-chi-minh/massage → 호치민 마사지 리스트
/en/post/best-spa-hcmc  → 개별 포스트
```

---

## 5. 페이지별 상세 설계

### 5.1 홈페이지 (`/{locale}`)
```
┌─────────────────────────────────────────────┐
│  Header (로고 | 네비게이션 | 언어 선택)        │
├─────────────────────────────────────────────┤
│  Hero Section                               │
│  - 풀 와이드 배경 이미지/영상                   │
│  - 메인 카피 + 서브 카피                       │
│  - CTA 버튼 (상담하기)                         │
├─────────────────────────────────────────────┤
│  서비스 소개 섹션                               │
│  - 서비스 개요 텍스트                           │
├─────────────────────────────────────────────┤
│  서비스 카테고리 그리드 (4x2)                   │
│  - [카테고리1] [카테고리2] [카테고리3] [카테고리4]│
│  - [카테고리5] [카테고리6] [카테고리7] [카테고리8]│
│  - 각각: 이미지 + 라벨                         │
├─────────────────────────────────────────────┤
│  도시 선택 섹션                                │
│  - 도시별 카드 (이미지 + 도시명 + 간략 소개)     │
│  - [호치민] [다낭] [...]                       │
├─────────────────────────────────────────────┤
│  최근 포스트 섹션                               │
│  - 포스트 카드 슬라이더/그리드 (최대 6개)        │
│  - 사이드 네비게이션 도트                        │
│  - "전체보기" 링크                              │
├─────────────────────────────────────────────┤
│  상담 CTA 섹션                                 │
│  - "어떻게 예약하나요?" 텍스트                   │
│  - 카카오톡 버튼 | 텔레그램 버튼                 │
├─────────────────────────────────────────────┤
│  FAQ 아코디언 섹션                              │
│  - Q&A 접기/펼치기 리스트                       │
├─────────────────────────────────────────────┤
│  Footer                                      │
│  - 주소, 연락처, 이메일                          │
│  - SNS 링크 (Facebook, Instagram, YouTube)     │
│  - RSS | 메신저 QR | 저작권                      │
└─────────────────────────────────────────────┘
```

### 5.2 도시별 랜딩 페이지 (`/{locale}/{citySlug}`)
```
┌─────────────────────────────────────────────┐
│  Header                                      │
├─────────────────────────────────────────────┤
│  Hero Banner (도시 이미지 + 도시명)             │
├─────────────────────────────────────────────┤
│  도시 소개 텍스트                               │
├─────────────────────────────────────────────┤
│  메신저 CTA (카카오톡/텔레그램)                  │
├─────────────────────────────────────────────┤
│  [카테고리 A] 섹션                              │
│  - "전체보기" 링크                              │
│  - 포스트 카드 리스트 (가로 스크롤/그리드)        │
├─────────────────────────────────────────────┤
│  [카테고리 B] 섹션 (반복 구조)                   │
├─────────────────────────────────────────────┤
│  ... (도시에 활성화된 카테고리만큼 반복)           │
├─────────────────────────────────────────────┤
│  Footer                                      │
└─────────────────────────────────────────────┘
```

### 5.3 블로그 상세 (`/{locale}/post/{slug}`)
```
┌─────────────────────────────────────────────┐
│  Header                                      │
├─────────────────────────────────────────────┤
│  포스트 Hero 이미지                             │
├─────────────────────────────────────────────┤
│  제목 | 작성자 | 날짜 | 조회수                   │
├─────────────────────────────────────────────┤
│  리치 텍스트 본문 (Rich Text)                   │
│  - 이미지, 텍스트, 임베드 등                     │
├─────────────────────────────────────────────┤
│  관련 포스트 추천                                │
├─────────────────────────────────────────────┤
│  CTA 섹션                                     │
├─────────────────────────────────────────────┤
│  Footer                                      │
└─────────────────────────────────────────────┘
```

---

## 6. Next.js App Router 디렉토리 구조

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # 공통 레이아웃 (Header + Footer)
│   │   ├── page.tsx                # 홈페이지
│   │   ├── [citySlug]/
│   │   │   ├── page.tsx            # 도시별 랜딩 페이지
│   │   │   └── [categorySlug]/
│   │   │       └── page.tsx        # 카테고리별 포스트 리스트
│   │   ├── post/
│   │   │   └── [postSlug]/
│   │   │       └── page.tsx        # 블로그 상세
│   │   ├── blog/
│   │   │   └── page.tsx            # 전체 블로그 리스트
│   │   └── guide/
│   │       └── page.tsx            # 가이드 페이지
│   ├── api/                        # API Routes (필요 시)
│   ├── globals.css
│   └── layout.tsx                  # Root Layout
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── ServiceGrid.tsx
│   │   ├── CitySelector.tsx
│   │   ├── RecentPosts.tsx
│   │   ├── CTASection.tsx
│   │   └── FAQAccordion.tsx
│   ├── city/
│   │   ├── CityHero.tsx
│   │   └── CategoryPostSection.tsx
│   ├── post/
│   │   ├── PostCard.tsx
│   │   ├── PostDetail.tsx
│   │   └── RelatedPosts.tsx
│   └── ui/                         # shadcn/ui 공통 컴포넌트
│       ├── Button.tsx
│       ├── Accordion.tsx
│       ├── Card.tsx
│       └── ...
├── lib/
│   ├── api.ts                      # CMS API 호출 함수
│   ├── utils.ts                    # 유틸리티 함수
│   └── constants.ts                # 상수 정의
├── i18n/
│   ├── config.ts                   # next-intl 설정
│   └── messages/
│       ├── ko.json                 # 한국어 번역
│       └── en.json                 # 영어 번역
├── types/
│   ├── city.ts
│   ├── category.ts
│   ├── post.ts
│   └── index.ts
└── payload/                        # Payload CMS (모노레포 시)
    ├── collections/
    │   ├── Cities.ts
    │   ├── Categories.ts
    │   ├── Posts.ts
    │   ├── FAQs.ts
    │   ├── Pages.ts
    │   ├── Media.ts
    │   └── Users.ts
    ├── globals/
    │   └── Settings.ts
    └── payload.config.ts
```

---

## 7. 핵심 기능 명세

### 7.1 콘텐츠 관리 (CMS)
| 기능 | 설명 | 우선순위 |
|------|------|----------|
| 포스트 CRUD | 리치텍스트 에디터, 이미지 업로드, SEO 필드 | ★★★ |
| 도시 관리 | 도시 추가/수정/삭제, Hero 이미지 관리 | ★★★ |
| 카테고리 관리 | 카테고리 추가/수정, 아이콘/이미지 설정 | ★★★ |
| 다국어 콘텐츠 | 각 엔티티별 locale 필드로 다국어 관리 | ★★★ |
| 미디어 관리 | 이미지 업로드, 자동 리사이징, WebP 변환 | ★★★ |
| FAQ 관리 | Q&A 항목 CRUD, 순서 드래그&드롭 | ★★☆ |
| 사이트 설정 | 로고, 연락처, SNS, 메신저 CTA 관리 | ★★☆ |
| 초안/게시 | 포스트 상태 관리 (초안/게시/비공개) | ★★☆ |

### 7.2 프론트엔드 기능
| 기능 | 설명 | 우선순위 |
|------|------|----------|
| SSG 정적 생성 | 포스트, 도시, 카테고리 페이지 정적 빌드 | ★★★ |
| ISR 재생성 | CMS 변경 시 점진적 재빌드 | ★★★ |
| 반응형 디자인 | 모바일/태블릿/데스크톱 최적화 | ★★★ |
| 다국어 라우팅 | URL 기반 언어 분기 (`/ko`, `/en`) | ★★★ |
| 이미지 최적화 | Next/Image 자동 최적화 + lazy loading | ★★★ |
| 조회수 카운팅 | 포스트별 조회수 표시 | ★★☆ |
| FAQ 아코디언 | 클라이언트 인터랙션, 구조화 데이터 | ★★☆ |
| 블로그 카테고리 필터 | 카테고리별 포스트 필터링 | ★★☆ |
| RSS 피드 | 블로그 RSS XML 생성 | ★☆☆ |
| 사이트맵 | 자동 sitemap.xml 생성 | ★★★ |
| OG 이미지 | 동적 OG 이미지 생성 | ★☆☆ |

### 7.3 외부 연동
| 기능 | 설명 | 우선순위 |
|------|------|----------|
| 카카오톡 | 오픈채팅 링크 연동 | ★★★ |
| 텔레그램 | 봇/그룹 링크 연동 | ★★★ |
| Google Analytics | GA4 트래킹 | ★★★ |
| Search Console | 검색 노출 모니터링 | ★★★ |
| SNS (Facebook 등) | 외부 링크 연동 | ★★☆ |

---

## 8. SEO 전략

```yaml
# 각 페이지별 SEO 요소
메타 태그:
  - title, description, keywords (CMS에서 관리)
  - Open Graph (og:title, og:description, og:image)
  - Twitter Card

구조화 데이터 (JSON-LD):
  - Organization (사이트 정보)
  - WebSite (검색 노출)
  - BreadcrumbList (네비게이션)
  - FAQPage (FAQ 섹션)
  - BlogPosting (포스트 상세)

기술적 SEO:
  - sitemap.xml (자동 생성)
  - robots.txt
  - canonical URL
  - hreflang (다국어 대응)
  - 이미지 alt 텍스트
  - Core Web Vitals 최적화
```

---

## 9. 개발 단계 (Phase)

### Phase 1 — MVP (핵심 기능)
- [ ] Next.js 프로젝트 초기 세팅
- [ ] Payload CMS 설정 + Collections 정의
- [ ] DB 스키마 생성 (PostgreSQL)
- [ ] 홈페이지 레이아웃 + Header/Footer
- [ ] 도시별 랜딩 페이지
- [ ] 블로그 리스트/상세 페이지
- [ ] 다국어 (ko/en) 기본 설정
- [ ] 메신저 CTA (카카오톡/텔레그램)
- [ ] 기본 SEO (메타, sitemap, robots)
- [ ] Vercel 배포

### Phase 2 — 고도화
- [ ] FAQ 아코디언 + 구조화 데이터
- [ ] 조회수 카운팅
- [ ] 이미지 CDN 최적화 (S3/R2)
- [ ] RSS 피드 생성
- [ ] Google Analytics / Search Console 연동
- [ ] OG 이미지 자동 생성
- [ ] 관리자 대시보드 커스텀

### Phase 3 — 확장
- [ ] 추가 도시/카테고리 확장
- [ ] 검색 기능 (포스트 전문 검색)
- [ ] 댓글/리뷰 시스템
- [ ] 뉴스레터 구독
- [ ] 성능 최적화 + 모니터링 고도화

---

## 10. 성능 목표

| 지표 | 목표값 |
|------|--------|
| Lighthouse Performance | ≥ 90 |
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTFB (Time to First Byte) | < 200ms |
| 페이지 크기 (gzipped) | < 200KB |
