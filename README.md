# 🇨🇳 차이나포텐 (china-community)

에펨코리아 스타일의 **중국 관련 공개 커뮤니티**. 회원가입 없이 **닉네임 + 숫자 4자리 글 비밀번호**로
글·댓글을 쓰고 삭제하는 익명/반고정 게시판입니다.

- **스택**: Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Supabase (Postgres + RLS + RPC)
- **DB**: `supabase/schema.sql`(테이블·RLS·트리거·RPC) → `supabase/seed.sql`(시드 7건) 순서로 실행
- **환경변수 없이도 동작**: Supabase 값이 비어 있으면 자동으로 **데모 모드**(메모리 저장)로 뜹니다.
  `npm install && npm run build`가 DB 없이 통과합니다.

---

## 1. 빠른 시작

```bash
cd projects/china-community
npm install
cp .env.example .env.local   # Supabase 값을 채우거나, 비워 두면 데모 모드
npm run dev                  # http://localhost:3000
```

데모 모드에서 시드 글의 삭제 비밀번호는 모두 **`1234`** 입니다.

### 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 (타입·ESLint 검사 포함) |
| `npm start` | 빌드 결과 실행 |
| `npm run lint` | ESLint (`next lint`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run seed:sql` | `src/lib/seed-posts.json` → `supabase/seed.sql` 재생성 |
| `npm run test:sql` | `schema.sql`·`seed.sql`을 WASM Postgres(PGlite)에서 실행해 트리거·RLS·RPC 검증 |
| `node scripts/smoke-test.mjs http://localhost:3000` | 글·댓글·추천·신고·삭제 실동작 점검 |

---

## 2. Supabase 설정

1. [supabase.com](https://supabase.com) 에서 프로젝트 생성
2. **SQL Editor** 에서 `supabase/schema.sql` 전체 실행
3. 이어서 `supabase/seed.sql` 실행 (시드 게시글 7건 + 댓글 15건)
4. **Project Settings > API** 에서 두 값을 복사해 `.env.local` 에 넣기

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

> `NEXT_PUBLIC_*` 는 브라우저에 노출되는 값이지만, 이 프로젝트는 anon 키로 **읽기만** 허용하고
> 쓰기는 전부 `SECURITY DEFINER` RPC로 처리하므로 안전합니다. **service role 키는 절대
> `NEXT_PUBLIC_` 로 두지 마세요.**

### 스키마 설계 요점

- **테이블**: `posts`, `comments`, `votes`, `reports`
- **RLS**: `posts`/`comments` 는 `blinded = false` 행만 SELECT 허용. INSERT/UPDATE/DELETE 정책은
  만들지 않고, 테이블 직접 쓰기 권한(`revoke all`)도 회수 → **모든 쓰기는 RPC로만**.
- **비밀번호**: `pgcrypto` 의 `crypt(pw, gen_salt('bf'))`. `password_hash` 컬럼은
  컬럼 단위 GRANT에서 제외해 anon이 조회할 수 없습니다.
- **RPC**: `create_post` · `delete_post`(비밀번호 검증) · `create_comment` · `delete_comment` ·
  `increment_view` · `cast_vote` · `report_post`
- **집계**: 댓글 수는 트리거(`comments_count_trg`)로 자동 유지, 추천/비추/신고 수는 RPC에서 원자적 증가
- **중복 방지**: `votes`/`reports` 의 `unique(post_id, voter_token)` — 브라우저 토큰당 1회
- **자동 블라인드**: 신고 5회 누적 시 `blinded = true` (→ 목록/상세/검색에서 즉시 사라짐)

### 관리자 블라인드 API (선택)

```bash
# .env.local
ADMIN_TOKEN=임의의_긴_문자열
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # RLS 우회용, 서버에서만 사용
```

```bash
curl -X POST https://내도메인/api/admin/posts/<post-id>/blind \
  -H "x-admin-token: 임의의_긴_문자열" -H "content-type: application/json" \
  -d '{"blinded": true}'      # false 로 복구
```

`ADMIN_TOKEN` 이 없으면 이 API는 503을 돌려주고 자동으로 비활성화됩니다(신고 누적 자동 블라인드는 그대로 동작).

---

## 3. 배포 (Vercel)

1. 저장소를 Vercel에 연결, Root Directory 를 이 폴더로 지정
2. Environment Variables 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 등록
3. Deploy → 첫 요청 시 Supabase에서 글 목록을 읽습니다.

**주의**: 환경변수가 없으면 배포 사이트도 데모 모드로 뜹니다. 서버리스에서는 메모리 저장이
인스턴스마다 초기화되므로, 실제 운영 전 반드시 Supabase를 연결하세요.

---

## 4. 화면 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 게시판 목록 (탭 · 정렬 · 검색 · 페이지네이션 · 사이드바) |
| `/?board=poten` | 🔥 포텐 — 추천 10개 이상 자동 승격 |
| `/?board=hotdeal` | 🛒 직구·핫딜 — 제휴 링크(`deal_url`)·가격 표기(`price_label`) |
| `/?board=travel` 등 | 자유 / 여행·비자 / 1688·직구 / 증시·경제 / 생활·Q&A |
| `/?sort=recommend` `?sort=comments` `?q=검색어` | 추천순 · 댓글순 · 제목/내용 검색 |
| `/posts/[id]` | 글 상세 (추천/비추천 · 신고 · 삭제 · 댓글 · 동영상 임베드) |
| `/write` | 글쓰기 (게시판 · 닉네임 · 4자리 비밀번호 · 제목 · 내용 · 동영상/딜 링크) |
| `/rules` | 이용약관 · 운영정책 · 포텐/신고 정책 · 광고 고지 |
| `/privacy` | 개인정보처리방침 (애드센스 심사 필수) |
| `/about` | 사이트 소개 · 문의 · 광고·제휴 고지 |
| `/robots.txt` `/sitemap.xml` | 검색엔진용 (sitemap 은 게시글 URL 동적 포함) |

**레이아웃**: 780px 이상(`pc:` 브레이크포인트)에서 `본문 + 288px 사이드바` 2단, 그 미만은 1단 풀폭.
사이드바에는 **중국 현지 시각·날씨**(베이징·상하이·광저우·선전·청두·허페이), **오늘 환율**(1 CNY / 1 USD → 원),
**실시간 포텐 TOP 5**, 제휴 배너, 광고 슬롯, 커뮤니티 이용 규칙이 들어갑니다. 모바일에서는 목록 위에 시각·날씨 띠가 따로 나옵니다.
헤더는 네이비(`#243b6b`) 고정, 오른쪽에 테마 토글(🌙/☀️) — 다크모드는 `class` 전략 + localStorage 저장.
왼쪽 아래에는 **미니 BGM 플레이어**(중국풍 로파이, 반복·볼륨, 자동재생 없음)가 떠 있습니다.

---

## 5. API

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| POST | `/api/posts` | 글 작성 `{board, nickname, password, title, content}` |
| DELETE | `/api/posts/[id]` | 글 삭제 `{password}` (4자리 검증) |
| POST | `/api/posts/[id]/view` | 조회수 +1 |
| POST | `/api/posts/[id]/vote` | 추천/비추천 `{kind: "up"\|"down", token}` |
| POST | `/api/posts/[id]/report` | 신고 `{token, reason}` → 5회 누적 시 블라인드 |
| POST | `/api/comments` | 댓글 작성 `{postId, nickname, password, content}` |
| DELETE | `/api/comments/[id]` | 댓글 삭제 `{password}` |
| POST | `/api/admin/posts/[id]/blind` | 관리자 블라인드/복구 (`x-admin-token`) |

모든 응답은 `{ ok: true, ... }` 또는 `{ ok: false, error }` 형태이며, 글·댓글·추천 API에는
IP 기준 인메모리 레이트 리밋이 걸려 있습니다.

---

## 6. 폴더 구조

```
china-community/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            # 공통 레이아웃(헤더·게시판 탭·푸터·테마 스크립트)
│  │  ├─ page.tsx              # 게시판 목록 (탭/정렬/검색/페이지)
│  │  ├─ posts/[id]/page.tsx   # 글 상세
│  │  ├─ write/page.tsx        # 글쓰기
│  │  ├─ rules/page.tsx        # 이용 규칙
│  │  ├─ not-found.tsx · error.tsx
│  │  ├─ globals.css
│  │  └─ api/                  # posts · comments · admin 라우트
│  ├─ components/              # Header, BoardTabs, PostList, Sidebar,
│  │                           # PostInteractions, CommentSection, WriteForm …
│  └─ lib/
│     ├─ store/                # supabase-store.ts / memory-store.ts / index.ts(선택)
│     ├─ supabase.ts           # anon 클라이언트 + 설정 여부 판별
│     ├─ types.ts · constants.ts · validate.ts · format.ts · api.ts
│     ├─ password.ts           # 데모 모드용 scrypt 해시
│     ├─ seed.ts · seed-posts.json   # 시드 원본(데모·seed.sql 공용)
│     └─ client-token.ts       # 브라우저 토큰 · 닉네임 기억
├─ supabase/
│  ├─ schema.sql               # 테이블·RLS·트리거·RPC
│  └─ seed.sql                 # 시드 7건 (자동 생성, npm run seed:sql)
├─ scripts/
│  ├─ build-seed-sql.mjs
│  ├─ sql-check.mjs            # schema/seed SQL 실행 검증 (PGlite)
│  └─ smoke-test.mjs
├─ .env.example
└─ tailwind.config.ts          # pc: 780px, navy/accent 색, darkMode: "class"
```

**저장소 선택 로직** — `src/lib/store/index.ts`
: `NEXT_PUBLIC_SUPABASE_URL`·`ANON_KEY` 가 실제 값이면 `supabase-store`, 아니면 `memory-store`.
 두 구현이 같은 `Store` 인터페이스를 만족하므로 페이지·API 코드는 모드를 신경 쓰지 않습니다.

---

## 7. v1.1 — 수익화·SEO·생활 위젯

### ① 🛒 직구·핫딜 게시판 (`hotdeal`)

- 글에 선택 항목 `deal_url`(알리·테무·쿠팡 제휴 링크), `price_label`(예: `12,900원 · 무료배송`)을 저장합니다.
- 상세 화면에 가격 카드와 **“최저가/직구 보러가기 →”** 버튼이 붙고, 링크에는 `rel="sponsored nofollow"` 가 붙습니다.
- DB: `supabase/migrations/2026-12-09-v1.1-hotdeal-video.sql` 로 컬럼·제약·`create_post` RPC 를 교체했습니다
  (`schema.sql` 도 같은 상태이므로 새로 설치할 때는 schema.sql 만 실행하면 됩니다).

### ② 구글 애드센스 준비

- `src/components/AdSlot.tsx` — 상단 / 본문 하단 / 사이드바 반응형 슬롯.
- `NEXT_PUBLIC_ADSENSE_CLIENT` 가 있으면 로더 스크립트 + `<ins class="adsbygoogle">` 를 실제로 렌더링하고,
  없으면 같은 높이의 “광고·제휴 영역” 자리만 보여 줍니다(빈 광고로 잡히지 않게).
- 심사용 페이지: `/privacy` `/rules`(이용약관) `/about` + `robots.txt``sitemap.xml`, 푸터에서 바로 연결.

### ③ 중국 여행·직구 필수템 제휴 배너

- `src/lib/sponsors.ts` 의 목록 또는 `NEXT_PUBLIC_SPONSOR_*_URL` 환경변수로 eSIM·VPN·알리페이·배대지 링크를 바꿉니다.
- 배너에는 “제휴 링크 포함” 고지를 항상 표시합니다.

### ④ 동영상 첨부 (`video_url`)

- `/write` 에서 유튜브(일반·Shorts)·틱톡·MP4 링크를 넣으면 상세에서 바로 재생됩니다(`src/components/VideoEmbed.tsx`).
- 재생할 수 없는 주소는 재생 카드를 만들지 않습니다(임의 사이트를 iframe 으로 열지 않는 원칙).

### ⑤ 중국 현지 시각·날씨 · 환율

- `src/lib/china-weather.ts` — Open-Meteo(API 키 불필요)로 6개 도시 현재 기온·날씨를 한 번에 조회, `revalidate: 1800`.
- 시각은 `Asia/Shanghai`(UTC+8) 기준으로 초 단위 갱신(`src/components/ChinaClock.tsx`).
- `src/lib/exchange.ts` — open.er-api.com 의 CNY 기준 환율표로 `1 CNY → 원`, `1 USD → 원` 계산, 30분 캐시.

### ⑥ 미니 BGM 플레이어

- `public/audio/china-poten-bgm.mp3` (AI 생성 인스트루멘탈, 116초) + `src/components/BgmPlayer.tsx`.
- 자동재생하지 않고(브라우저 정책), 루트 레이아웃에 있어 페이지를 옮겨도 재생이 이어집니다. 기본 볼륨 22%.

### ⑦ SEO

- 게시판별 `generateMetadata`, 게시글별 동적 메타데이터(canonical · OG · twitter · keywords).
- `/sitemap.xml` 이 Supabase의 공개 게시글 URL(`/posts/{id}`, 최대 500건)을 동적으로 포함합니다.

---

## 8. 검증 결과

이 저장소에서 실제로 실행한 결과입니다.

```
npm run typecheck   → 오류 0
npm run lint        → ✔ No ESLint warnings or errors
npm run build       → ✓ Compiled successfully (17 routes)
npm run test:sql    → 32/32 통과 (schema.sql·seed.sql 실제 실행)
scripts/smoke-test  → 19/19 통과 (운영 Supabase 연결 상태)
```

로컬 프로덕션 서버에서 추가로 확인한 것: 직구·핫딜 글 작성 → 상세에 가격 카드·**“최저가/직구 보러가기 →”**·
유튜브 임베드 렌더 → 삭제, `/privacy` `/about` `/rules` `/robots.txt` `/sitemap.xml` 200,
사이드바 날씨(6도시)·환율(1 CNY 197.5원 / 1 USD 1,319원)·BGM 버튼 렌더.

`npm run test:sql` 은 WASM Postgres(PGlite)에서 `schema.sql`·`seed.sql`을 그대로 실행해
시드 7건/댓글 18건 삽입, 댓글 수 트리거, 추천 중복 차단, 신고 5회 자동 블라인드,
비밀번호 검증 삭제, anon 역할의 `password_hash` 조회 차단·직접 INSERT 차단,
그리고 v1.1 의 `hotdeal` 게시판·`deal_url`·`price_label`·`video_url` 저장과 http(s) 외 링크 거부까지 확인합니다.
(PGlite에는 pgcrypto가 없어 `crypt`/`gen_salt`만 동등한 스텁으로 대체합니다.)

스모크 테스트가 확인하는 것: 홈/탭/검색/정렬 200, 글 작성→상세, 잘못된 입력 422,
추천 및 중복 추천 차단, 댓글 작성→상세 반영→잘못된 비번 403→삭제, 관리자 토큰 보호(401/503),
글 잘못된 비번 403→삭제→상세 404, 없는 글 404.

---

## 9. 운영 시 알아 둘 점 (한계)

- **4자리 비밀번호**는 익명 게시판 관례상 brute force에 취약합니다. 삭제 API 레이트 리밋과
  bcrypt 해시로 완화했지만, 중요한 글은 작성 직후 내용을 따로 보관하는 정책으로 안내하고 있습니다.
  필요하면 6자리 이상 또는 이메일 인증으로 바꾸는 것을 권합니다.
- **레이트 리밋은 인메모리**입니다(단일 인스턴스 기준). 서버리스 다중 인스턴스에서는
  Upstash Redis 같은 외부 저장소로 옮기는 편이 좋습니다.
- **봇/도배** 대비는 하지 않았습니다. 공개 배포 후 도배가 보이면 Cloudflare Turnstile 같은
  캡차를 글쓰기·댓글 API에 붙이세요.
- 시드 데이터의 글은 데모용 예시이며 사실 관계를 보증하지 않습니다.
