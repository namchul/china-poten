-- =====================================================================
-- 차이나포텐 (china-community) — Supabase 스키마
--
-- 실행 순서
--   1) Supabase 대시보드 > SQL Editor 에서 이 파일 전체를 실행
--   2) supabase/seed.sql 실행 (시드 게시글 7개 + 댓글)
--
-- 설계 요약
--   · 회원가입이 없는 공개 게시판이므로 anon 키로 '읽기'만 허용한다.
--   · 쓰기(글·댓글·추천·신고·삭제)는 전부 SECURITY DEFINER 함수(RPC)로만 가능하다.
--     → anon 키로 테이블에 직접 INSERT/UPDATE/DELETE 하는 것은 막힌다.
--   · 글 비밀번호는 pgcrypto bcrypt 해시로만 저장하고, 어떤 경로로도 조회할 수 없다
--     (컬럼 단위 GRANT 로 password_hash 를 노출하지 않는다).
--   · 신고 5회 누적 시 자동 블라인드(blinded = true).
-- =====================================================================

-- 비밀번호 해시(bcrypt). Supabase는 extensions 스키마에 설치한다.
create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- 1. 테이블
-- ---------------------------------------------------------------------
create table if not exists public.posts (
  id              uuid primary key default gen_random_uuid(),
  board           text        not null check (board in ('free', 'travel', 'direct', 'hotdeal', 'finance', 'life')),
  title           text        not null check (char_length(title) between 2 and 120),
  content         text        not null check (char_length(content) between 2 and 20000),
  nickname        text        not null check (char_length(nickname) between 1 and 20),
  password_hash   text        not null,
  view_count      integer     not null default 0 check (view_count >= 0),
  recommend_count integer     not null default 0 check (recommend_count >= 0),
  downvote_count  integer     not null default 0 check (downvote_count >= 0),
  comment_count   integer     not null default 0 check (comment_count >= 0),
  report_count    integer     not null default 0 check (report_count >= 0),
  blinded         boolean     not null default false,
  -- 직구·핫딜 게시판용 (선택)
  deal_url        text        check (deal_url is null or (char_length(deal_url) between 8 and 500 and deal_url ~* '^https?://')),
  price_label     text        check (price_label is null or char_length(price_label) between 1 and 60),
  -- 동영상 첨부 (선택 · 유튜브·틱톡·MP4 링크)
  video_url       text        check (video_url is null or (char_length(video_url) between 8 and 500 and video_url ~* '^https?://')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists posts_created_idx        on public.posts (created_at desc);
create index if not exists posts_board_created_idx  on public.posts (board, created_at desc);
create index if not exists posts_recommend_idx      on public.posts (recommend_count desc);
create index if not exists posts_comment_idx        on public.posts (comment_count desc);
create index if not exists posts_blinded_idx        on public.posts (blinded) where blinded = false;

create table if not exists public.comments (
  id            uuid primary key default gen_random_uuid(),
  post_id       uuid        not null references public.posts (id) on delete cascade,
  nickname      text        not null check (char_length(nickname) between 1 and 20),
  content       text        not null check (char_length(content) between 1 and 2000),
  password_hash text        not null,
  blinded       boolean     not null default false,
  created_at    timestamptz not null default now()
);

create index if not exists comments_post_idx on public.comments (post_id, created_at);

-- 추천/비추천: 브라우저 토큰 1개당 글 1회 (unique 제약으로 중복 방지)
create table if not exists public.votes (
  id           uuid primary key default gen_random_uuid(),
  post_id      uuid        not null references public.posts (id) on delete cascade,
  voter_token  text        not null check (char_length(voter_token) between 8 and 64),
  kind         text        not null check (kind in ('up', 'down')),
  created_at   timestamptz not null default now(),
  unique (post_id, voter_token)
);

-- 신고: 브라우저 토큰 1개당 글 1회
create table if not exists public.reports (
  id             uuid primary key default gen_random_uuid(),
  post_id        uuid        not null references public.posts (id) on delete cascade,
  reporter_token text        not null check (char_length(reporter_token) between 8 and 64),
  reason         text,
  created_at     timestamptz not null default now(),
  unique (post_id, reporter_token)
);

create index if not exists reports_post_idx on public.reports (post_id);

-- ---------------------------------------------------------------------
-- 2. 트리거: 댓글 수 자동 집계 / updated_at
-- ---------------------------------------------------------------------
create or replace function public.sync_comment_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.posts set comment_count = comment_count + 1 where id = new.post_id;
  elsif tg_op = 'DELETE' then
    update public.posts set comment_count = greatest(comment_count - 1, 0) where id = old.post_id;
  end if;
  return null;
end;
$$;

drop trigger if exists comments_count_trg on public.comments;
create trigger comments_count_trg
  after insert or delete on public.comments
  for each row execute function public.sync_comment_count();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_touch_trg on public.posts;
create trigger posts_touch_trg
  before update on public.posts
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- 3. RLS + 권한
--    · 읽기: 블라인드되지 않은 행만 (anon / authenticated)
--    · 쓰기: 테이블 직접 쓰기 권한을 회수하고 RPC 로만 허용
-- ---------------------------------------------------------------------
alter table public.posts    enable row level security;
alter table public.comments enable row level security;
alter table public.votes    enable row level security;
alter table public.reports  enable row level security;

drop policy if exists posts_read_public on public.posts;
create policy posts_read_public on public.posts
  for select to anon, authenticated
  using (blinded = false);

drop policy if exists comments_read_public on public.comments;
create policy comments_read_public on public.comments
  for select to anon, authenticated
  using (blinded = false);

-- 테이블 전체 권한 회수 (password_hash 노출 방지 + 직접 쓰기 차단)
revoke all on public.posts    from anon, authenticated;
revoke all on public.comments from anon, authenticated;
revoke all on public.votes    from anon, authenticated;
revoke all on public.reports  from anon, authenticated;

-- 필요한 컬럼만 SELECT 허용 (password_hash 는 제외)
grant select (id, board, title, content, nickname, view_count, recommend_count,
              downvote_count, comment_count, report_count, blinded, deal_url, price_label,
              video_url, created_at, updated_at)
  on public.posts to anon, authenticated;

grant select (id, post_id, nickname, content, blinded, created_at)
  on public.comments to anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. RPC 함수 (모든 쓰기는 여기로만)
-- ---------------------------------------------------------------------
create or replace function public.create_post(
  p_board       text,
  p_title       text,
  p_content     text,
  p_nickname    text,
  p_password    text,
  p_deal_url    text default null,
  p_price_label text default null,
  p_video_url   text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id          uuid;
  v_deal_url    text := nullif(btrim(coalesce(p_deal_url, '')), '');
  v_price_label text := nullif(btrim(coalesce(p_price_label, '')), '');
  v_video_url   text := nullif(btrim(coalesce(p_video_url, '')), '');
begin
  if p_board not in ('free', 'travel', 'direct', 'hotdeal', 'finance', 'life') then
    raise exception '게시판 값이 올바르지 않습니다.';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) < 2 then
    raise exception '제목은 2자 이상 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) > 120 then
    raise exception '제목은 120자 이내로 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_content, ''))) < 2 then
    raise exception '내용을 2자 이상 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_content, ''))) > 20000 then
    raise exception '내용은 20,000자 이내로 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_nickname, ''))) < 1 then
    raise exception '닉네임을 입력해 주세요.';
  end if;
  if p_password !~ '^[0-9]{4}$' then
    raise exception '글 비밀번호는 숫자 4자리입니다.';
  end if;

  if v_deal_url is not null and (char_length(v_deal_url) > 500 or v_deal_url !~* '^https?://') then
    raise exception '직구 링크는 http:// 또는 https:// 주소만 쓸 수 있습니다.';
  end if;
  if v_price_label is not null and char_length(v_price_label) > 60 then
    raise exception '가격 표기는 60자 이내로 입력해 주세요.';
  end if;
  if v_video_url is not null and (char_length(v_video_url) > 500 or v_video_url !~* '^https?://') then
    raise exception '동영상 링크는 http:// 또는 https:// 주소만 쓸 수 있습니다.';
  end if;

  insert into public.posts (board, title, content, nickname, password_hash, deal_url, price_label, video_url)
  values (
    p_board,
    btrim(p_title),
    btrim(p_content),
    left(btrim(p_nickname), 20),
    extensions.crypt(p_password, extensions.gen_salt('bf')),
    v_deal_url,
    v_price_label,
    v_video_url
  )
  returning id into v_id;

  return v_id;
end;
$$;

create or replace function public.delete_post(p_id uuid, p_password text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hash text;
begin
  select password_hash into v_hash from public.posts where id = p_id;
  if v_hash is null then
    return false;
  end if;
  if v_hash <> extensions.crypt(coalesce(p_password, ''), v_hash) then
    return false;
  end if;

  delete from public.posts where id = p_id;
  return true;
end;
$$;

create or replace function public.increment_view(p_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  update public.posts
     set view_count = view_count + 1
   where id = p_id
     and blinded = false
  returning view_count into v_count;

  return coalesce(v_count, 0);
end;
$$;

create or replace function public.cast_vote(p_id uuid, p_token text, p_kind text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_up   integer;
  v_down integer;
begin
  if p_kind not in ('up', 'down') then
    raise exception '추천 종류가 올바르지 않습니다.';
  end if;
  if p_token is null or char_length(p_token) < 8 then
    raise exception '브라우저 식별 토큰이 올바르지 않습니다.';
  end if;

  if not exists (select 1 from public.posts where id = p_id and blinded = false) then
    return jsonb_build_object('status', 'not_found');
  end if;

  insert into public.votes (post_id, voter_token, kind)
  values (p_id, p_token, p_kind)
  on conflict (post_id, voter_token) do nothing;

  if not found then
    select recommend_count, downvote_count into v_up, v_down from public.posts where id = p_id;
    return jsonb_build_object(
      'status', 'already',
      'recommend_count', v_up,
      'downvote_count', v_down
    );
  end if;

  update public.posts
     set recommend_count = recommend_count + case when p_kind = 'up' then 1 else 0 end,
         downvote_count  = downvote_count  + case when p_kind = 'down' then 1 else 0 end
   where id = p_id
  returning recommend_count, downvote_count into v_up, v_down;

  return jsonb_build_object(
    'status', 'ok',
    'recommend_count', v_up,
    'downvote_count', v_down
  );
end;
$$;

create or replace function public.report_post(p_id uuid, p_token text, p_reason text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count    integer;
  v_blinded  boolean;
  v_threshold constant integer := 5;
begin
  if p_token is null or char_length(p_token) < 8 then
    raise exception '브라우저 식별 토큰이 올바르지 않습니다.';
  end if;

  if not exists (select 1 from public.posts where id = p_id and blinded = false) then
    return jsonb_build_object('status', 'not_found');
  end if;

  insert into public.reports (post_id, reporter_token, reason)
  values (p_id, p_token, left(coalesce(p_reason, ''), 200))
  on conflict (post_id, reporter_token) do nothing;

  if not found then
    select report_count, blinded into v_count, v_blinded from public.posts where id = p_id;
    return jsonb_build_object(
      'status', 'already',
      'report_count', v_count,
      'blinded', v_blinded
    );
  end if;

  update public.posts
     set report_count = report_count + 1,
         blinded      = (report_count + 1) >= v_threshold
   where id = p_id
  returning report_count, blinded into v_count, v_blinded;

  return jsonb_build_object(
    'status', 'ok',
    'report_count', v_count,
    'blinded', v_blinded
  );
end;
$$;

create or replace function public.create_comment(
  p_post_id  uuid,
  p_nickname text,
  p_content  text,
  p_password text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not exists (select 1 from public.posts where id = p_post_id and blinded = false) then
    raise exception '글을 찾을 수 없습니다.';
  end if;
  if char_length(btrim(coalesce(p_content, ''))) < 1 then
    raise exception '댓글 내용을 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_content, ''))) > 2000 then
    raise exception '댓글은 2,000자 이내로 입력해 주세요.';
  end if;
  if char_length(btrim(coalesce(p_nickname, ''))) < 1 then
    raise exception '닉네임을 입력해 주세요.';
  end if;
  if p_password !~ '^[0-9]{4}$' then
    raise exception '댓글 비밀번호는 숫자 4자리입니다.';
  end if;

  insert into public.comments (post_id, nickname, content, password_hash)
  values (
    p_post_id,
    left(btrim(p_nickname), 20),
    btrim(p_content),
    extensions.crypt(p_password, extensions.gen_salt('bf'))
  )
  returning id into v_id;

  return v_id;
end;
$$;

create or replace function public.delete_comment(p_id uuid, p_password text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hash text;
begin
  select password_hash into v_hash from public.comments where id = p_id;
  if v_hash is null then
    return false;
  end if;
  if v_hash <> extensions.crypt(coalesce(p_password, ''), v_hash) then
    return false;
  end if;

  delete from public.comments where id = p_id;
  return true;
end;
$$;

-- 함수 실행 권한: anon/authenticated 만 (PUBLIC 전체 공개 금지)
revoke all on function public.create_post(text, text, text, text, text, text, text, text) from public;
revoke all on function public.delete_post(uuid, text)                      from public;
revoke all on function public.increment_view(uuid)                         from public;
revoke all on function public.cast_vote(uuid, text, text)                  from public;
revoke all on function public.report_post(uuid, text, text)                from public;
revoke all on function public.create_comment(uuid, text, text, text)       from public;
revoke all on function public.delete_comment(uuid, text)                   from public;

grant execute on function public.create_post(text, text, text, text, text, text, text, text)
  to anon, authenticated, service_role;
grant execute on function public.delete_post(uuid, text)                    to anon, authenticated, service_role;
grant execute on function public.increment_view(uuid)                       to anon, authenticated, service_role;
grant execute on function public.cast_vote(uuid, text, text)                to anon, authenticated, service_role;
grant execute on function public.report_post(uuid, text, text)              to anon, authenticated, service_role;
grant execute on function public.create_comment(uuid, text, text, text)     to anon, authenticated, service_role;
grant execute on function public.delete_comment(uuid, text)                 to anon, authenticated, service_role;
