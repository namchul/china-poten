// supabase/schema.sql · seed.sql 을 WASM Postgres(PGlite)에서 실제로 실행해 검증한다.
// 사용법: npm run test:sql
//
// · 실제 Postgres 엔진에서 테이블/트리거/RLS/RPC 가 모두 동작하는지 확인한다.
// · PGlite 에는 pgcrypto 확장이 없어 crypt()/gen_salt() 를 동등한 스텁으로 바꿔 실행한다
//   (Supabase 에서는 실제 bcrypt 가 쓰인다). 스키마의 나머지 구문은 그대로 실행된다.
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaSql = await readFile(`${project}/supabase/schema.sql`, "utf8");
const seedSql = await readFile(`${project}/supabase/seed.sql`, "utf8");

const db = new PGlite();

const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass });
  console.log(`${pass ? "✅" : "❌"} ${name}${detail ? ` — ${detail}` : ""}`);
}

await db.exec(`
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin;
  create schema if not exists extensions;
  create or replace function extensions.gen_salt(kind text) returns text language sql
    as $$ select substr(md5(random()::text || clock_timestamp()::text), 1, 12) $$;
  create or replace function extensions.crypt(pw text, second text) returns text language plpgsql
    as $$
    declare v_salt text;
    begin
      if position(':' in second) > 0 then v_salt := split_part(second, ':', 1);
      else v_salt := second; end if;
      return v_salt || ':' || md5(v_salt || pw);
    end;
    $$;
`);

// pgcrypto 확장 구문만 제거하고 나머지는 그대로 실행
const cleaned = schemaSql.replace(/create extension if not exists pgcrypto with schema extensions;/i, "-- (test) pgcrypto stub 사용");
check("schema.sql 에서 pgcrypto 구문 1개 제거", schemaSql !== cleaned);

try {
  await db.exec(cleaned);
  check("schema.sql 실행", true);
} catch (error) {
  check("schema.sql 실행", false, error.message);
  process.exit(1);
}

try {
  await db.exec(seedSql);
  check("seed.sql 실행", true);
} catch (error) {
  check("seed.sql 실행", false, error.message);
}

const count = async (sql) => (await db.query(sql)).rows[0];
const posts = await count("select count(*)::int as n from public.posts");
check("시드 게시글 7건", posts.n === 7, `n=${posts.n}`);
const comments = await count("select count(*)::int as n from public.comments");
check("시드 댓글 18건", comments.n === 18, `n=${comments.n}`);
const blindSeed = await count("select count(*)::int as n from public.posts where recommend_count >= 10");
check("포텐 기준(추천 10+) 시드 글 3건", blindSeed.n === 3, `n=${blindSeed.n}`);

try {
  await db.exec(seedSql);
  const again = await count("select count(*)::int as n from public.posts");
  check("seed.sql 재실행 시 중복 삽입 없음", again.n === 7, `n=${again.n}`);
} catch (error) {
  check("seed.sql 재실행 시 중복 삽입 없음", false, error.message);
}

// ---- RPC 동작 ----
const created = await count(`select public.create_post('free','스키마 테스트','본문입니다','테스터','1234') as id`);
const postId = created.id;
check("create_post", Boolean(postId), `id=${postId}`);

let failed = false;
try {
  await db.query(`select public.create_post('free','x','y','n','12')`);
} catch {
  failed = true;
}
check("create_post 비밀번호 4자리 검증", failed);

// ---- v1.1: 직구·핫딜 게시판 + deal_url/price_label/video_url ----
const hotdeal = await count(
  `select public.create_post('hotdeal','알리 12,900원 핫딜','본문입니다','딜헌터','1234',
     'https://ko.aliexpress.com/item/100500.html','12,900원 · 무료배송',
     'https://www.youtube.com/watch?v=dQw4w9WgXcQ') as id`,
);
check("create_post: hotdeal 게시판 + 딜/영상 필드", Boolean(hotdeal.id), `id=${hotdeal.id}`);
const hotdealRow = await count(
  `select board, deal_url, price_label, video_url from public.posts where id = '${hotdeal.id}'`,
);
check(
  "hotdeal 저장 값 확인",
  hotdealRow.board === "hotdeal" &&
    hotdealRow.price_label === "12,900원 · 무료배송" &&
    String(hotdealRow.deal_url).startsWith("https://ko.aliexpress.com/") &&
    String(hotdealRow.video_url).includes("youtube.com"),
  JSON.stringify(hotdealRow),
);
const emptyFields = await count(
  `select public.create_post('hotdeal','링크 없는 핫딜','본문입니다','딜헌터','1234','','') as id`,
);
const emptyRow = await count(`select deal_url, price_label, video_url from public.posts where id = '${emptyFields.id}'`);
check(
  "빈 딜 링크·가격은 null 로 저장",
  emptyRow.deal_url === null && emptyRow.price_label === null && emptyRow.video_url === null,
  JSON.stringify(emptyRow),
);
let badUrl = false;
try {
  await db.query(`select public.create_post('hotdeal','x','y','n','1234','javascript:alert(1)','')`);
} catch {
  badUrl = true;
}
check("create_post: http(s) 아닌 링크 거부", badUrl);
let badBoard = false;
try {
  await db.query(`select public.create_post('hotdeal2','x','y','n','1234')`);
} catch {
  badBoard = true;
}
check("create_post: 없는 게시판 거부", badBoard);
// 테스트로 만든 hotdeal 글은 뒤 검사(글 수)에 영향이 없도록 삭제
for (const id of [hotdeal.id, emptyFields.id]) {
  await db.query(`select public.delete_post('${id}','1234')`);
}
const afterCleanup = await count(
  `select count(*)::int as n from public.posts where board = 'hotdeal'`,
);
check("테스트로 만든 핫딜 글 정리", afterCleanup.n === 0, `hotdeal rows=${afterCleanup.n}`);

const vote1 = await count(`select public.cast_vote('${postId}','token-aaaa1111','up') as r`);
check("cast_vote 추천", vote1.r.status === "ok" && vote1.r.recommend_count === 1, JSON.stringify(vote1.r));
const vote2 = await count(`select public.cast_vote('${postId}','token-aaaa1111','up') as r`);
check("cast_vote 중복 차단", vote2.r.status === "already", JSON.stringify(vote2.r));

const comment = await count(`select public.create_comment('${postId}','댓글러','댓글입니다','4321') as id`);
check("create_comment", Boolean(comment.id));
const cc = await count(`select comment_count from public.posts where id = '${postId}'`);
check("댓글 수 트리거(+1)", cc.comment_count === 1, `comment_count=${cc.comment_count}`);

const delWrong = await count(`select public.delete_comment('${comment.id}','0000') as ok`);
check("댓글 삭제 잘못된 비밀번호 거부", delWrong.ok === false);
const delRight = await count(`select public.delete_comment('${comment.id}','4321') as ok`);
check("댓글 삭제 성공", delRight.ok === true);
const cc2 = await count(`select comment_count from public.posts where id = '${postId}'`);
check("댓글 수 트리거(-1)", cc2.comment_count === 0, `comment_count=${cc2.comment_count}`);

const view = await count(`select public.increment_view('${postId}') as v`);
check("increment_view", view.v === 1, `v=${view.v}`);

let blinded = false;
for (let i = 1; i <= 5; i += 1) {
  const r = await count(`select public.report_post('${postId}','reporter-${i}000000','사유') as r`);
  blinded = r.r.blinded;
}
check("신고 5회 누적 시 자동 블라인드", blinded === true);
const blindCount = await count(`select count(*)::int as n from public.posts where id = '${postId}' and blinded`);
check("블라인드 상태 저장", blindCount.n === 1);

const notFound = await count(`select public.cast_vote('${postId}','token-bbbb2222','up') as r`);
check("블라인드 글 추천 차단", notFound.r.status === "not_found", JSON.stringify(notFound.r));

// ---- RLS / 권한 ----
await db.exec("set role anon");
const visible = await count("select count(*)::int as n from public.posts");
check("anon: 블라인드 글 제외 조회", visible.n === 7, `n=${visible.n}`);

let leaked = false;
try {
  await db.query("select password_hash from public.posts limit 1");
  leaked = true;
} catch {
  leaked = false;
}
check("anon: password_hash 조회 차단", leaked === false);

let votesReadable = false;
try {
  await db.query("select * from public.votes limit 1");
  votesReadable = true;
} catch {
  votesReadable = false;
}
check("anon: votes 테이블 직접 조회 차단", votesReadable === false);

let directInsert = false;
try {
  await db.query(`insert into public.posts (board,title,content,nickname,password_hash) values ('free','a','b','c','d')`);
  directInsert = true;
} catch {
  directInsert = false;
}
check("anon: posts 직접 INSERT 차단", directInsert === false);

await db.exec("reset role");
const delPostWrong = await count(`select public.delete_post('${postId}','9999') as ok`);
check("글 삭제 잘못된 비밀번호 거부", delPostWrong.ok === false);
const delPostRight = await count(`select public.delete_post('${postId}','1234') as ok`);
check("글 삭제 성공", delPostRight.ok === true);

const summary = results.filter((r) => !r.pass);
console.log(`\n결과: ${results.length - summary.length}/${results.length} 통과`);
if (summary.length > 0) {
  console.log("실패:", summary.map((r) => r.name).join(", "));
  process.exitCode = 1;
}
await db.close();
