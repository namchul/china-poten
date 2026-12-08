// supabase/seed.sql 생성기
// 사용법: npm run seed:sql
// 원본 데이터: src/lib/seed-posts.json (데모 모드도 같은 파일을 읽는다)
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dirname, "..");

const raw = JSON.parse(await readFile(path.join(root, "src/lib/seed-posts.json"), "utf8"));
const password = String(raw.meta.seedPassword ?? "1234");

/** @param {string} value */
function q(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

/** @param {number} minutes */
function ago(minutes) {
  return `now() - interval '${Number(minutes)} minutes'`;
}

const out = [];
out.push("-- =====================================================================");
out.push("-- 차이나포텐 시드 데이터 (자동 생성 파일)");
out.push("-- 원본: src/lib/seed-posts.json  →  생성: npm run seed:sql");
out.push("--");
out.push("-- 실행 순서: 1) supabase/schema.sql   2) supabase/seed.sql");
out.push(`-- 시드 글/댓글의 삭제 비밀번호는 모두 ${password} 입니다.`);
out.push("-- posts 테이블에 이미 글이 있으면 아무 것도 하지 않습니다(중복 삽입 방지).");
out.push("-- =====================================================================");
out.push("");
out.push("do $seed$");
out.push("declare");
out.push("  v_post uuid;");
out.push("begin");
out.push("  if exists (select 1 from public.posts) then");
out.push("    raise notice 'posts 테이블에 이미 글이 있어 시드 데이터를 건너뜁니다.';");
out.push("    return;");
out.push("  end if;");
out.push("");

for (const post of raw.posts) {
  out.push("  --------------------------------------------------------------");
  out.push(`  -- ${post.board} | ${post.title}`);
  out.push("  --------------------------------------------------------------");
  out.push("  insert into public.posts");
  out.push("    (board, title, content, nickname, password_hash,");
  out.push("     view_count, recommend_count, downvote_count, comment_count, created_at)");
  out.push("  values (");
  out.push(`    ${q(post.board)},`);
  out.push(`    ${q(post.title)},`);
  out.push(`    ${q(post.content)},`);
  out.push(`    ${q(post.nickname)},`);
  out.push(`    extensions.crypt(${q(password)}, extensions.gen_salt('bf')),`);
  out.push(`    ${Number(post.view_count)}, ${Number(post.recommend_count)}, ${Number(post.downvote_count)},`);
  // 댓글 수는 아래에서 넣는 comments 행에 트리거(comments_count_trg)가 +1 씩 더한다.
  // 여기에 post.comments.length 를 넣으면 트리거와 겹쳐 두 배가 되므로 0 으로 시작한다.
  out.push(`    0, ${ago(post.minutesAgo)}`);
  out.push("  )");
  out.push("  returning id into v_post;");
  out.push("");

  if (post.comments.length > 0) {
    out.push("  insert into public.comments (post_id, nickname, content, password_hash, created_at)");
    out.push("  values");
    const rows = post.comments.map(
      (comment) =>
        `    (v_post, ${q(comment.nickname)}, ${q(comment.content)}, ` +
        `extensions.crypt(${q(password)}, extensions.gen_salt('bf')), ${ago(comment.minutesAgo)})`,
    );
    out.push(rows.join(",\n") + ";");
    out.push("");
  }
}

out.push("  -- 댓글 수를 실제 comments 행 수와 맞춘다(트리거 누적값 보정).");
out.push("  update public.posts p");
out.push("     set comment_count = (select count(*) from public.comments c where c.post_id = p.id);");
out.push("");
out.push("  raise notice '시드 게시글 " + raw.posts.length + "건과 댓글을 넣었습니다.';");
out.push("end $seed$;");
out.push("");
out.push("-- 확인용: select id, board, title, recommend_count, comment_count, created_at from public.posts order by created_at desc;");
out.push("");

await mkdir(path.join(root, "supabase"), { recursive: true });
await writeFile(path.join(root, "supabase/seed.sql"), out.join("\n"), "utf8");
console.log(`supabase/seed.sql 생성 완료 (글 ${raw.posts.length}건)`);
