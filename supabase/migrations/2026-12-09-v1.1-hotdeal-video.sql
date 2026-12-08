-- =====================================================================
-- 차이나포텐 v1.1 — 수익화 기능 마이그레이션 (2026-12-09)
--
--   ① '🛒 직구·핫딜(hotdeal)' 게시판 + deal_url / price_label
--   ② 동영상 첨부 video_url
--
-- 이미 운영 중인 DB에 안전하게 다시 실행할 수 있도록 작성했다(if not exists / drop ~ if exists).
-- 이 파일은 supabase/schema.sql 의 최신 상태와 같다(새로 설치할 때는 schema.sql 만 실행하면 된다).
-- 적용: python3 projects/china-poten-deploy/sb_query.py supabase/migrations/2026-12-09-v1.1-hotdeal-video.sql
-- =====================================================================

-- 1) 새 컬럼 -----------------------------------------------------------
alter table public.posts add column if not exists deal_url    text;
alter table public.posts add column if not exists price_label text;
alter table public.posts add column if not exists video_url   text;

-- 2) 값 검증 제약 ------------------------------------------------------
alter table public.posts drop constraint if exists posts_deal_url_check;
alter table public.posts add constraint posts_deal_url_check
  check (deal_url is null or (char_length(deal_url) between 8 and 500 and deal_url ~* '^https?://'));

alter table public.posts drop constraint if exists posts_price_label_check;
alter table public.posts add constraint posts_price_label_check
  check (price_label is null or char_length(price_label) between 1 and 60);

alter table public.posts drop constraint if exists posts_video_url_check;
alter table public.posts add constraint posts_video_url_check
  check (video_url is null or (char_length(video_url) between 8 and 500 and video_url ~* '^https?://'));

-- 3) 게시판 목록에 hotdeal 추가 ---------------------------------------
alter table public.posts drop constraint if exists posts_board_check;
alter table public.posts add constraint posts_board_check
  check (board in ('free', 'travel', 'direct', 'hotdeal', 'finance', 'life'));

-- 4) anon/authenticated 읽기 권한: 새 컬럼만 추가 ----------------------
grant select (deal_url, price_label, video_url) on public.posts to anon, authenticated;

-- 5) create_post RPC 교체 (선택 인자 3개 추가) ------------------------
--    기존 5-인자 함수를 지우고 8-인자 함수로 바꾼다(오버로드 혼동 방지).
drop function if exists public.create_post(text, text, text, text, text);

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

revoke all on function public.create_post(text, text, text, text, text, text, text, text) from public;
grant execute on function public.create_post(text, text, text, text, text, text, text, text)
  to anon, authenticated, service_role;

-- 6) PostgREST 스키마 캐시 갱신 (새 컬럼·함수 시그니처 반영) ----------
notify pgrst, 'reload schema';
