// 차이나포텐 동작 점검 스크립트 (데모/운영 서버 공통)
// 사용법: npm run build && npm start  후 다른 터미널에서
//   node scripts/smoke-test.mjs http://localhost:3000
// 글·댓글·추천·신고·삭제 API를 실제로 호출하고 결과를 출력한다.
// 주의: 실제 DB에 테스트 글 1건을 만들었다가 삭제한다.

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const results = [];

function ok(name, pass, detail = "") {
  results.push({ name, pass, detail });
  console.log(`${pass ? "✅" : "❌"} ${name}${detail ? ` — ${detail}` : ""}`);
}

async function req(path, init) {
  const response = await fetch(`${base}${path}`, init);
  const text = await response.text();
  let body = null;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: response.status, body };
}

const json = (data) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(data),
});

function token(seed) {
  return `${seed}-token-${Math.random().toString(36).slice(2, 10)}`;
}

// 1) 홈 / 게시판 탭
{
  const home = await req("/");
  ok("홈 페이지 200", home.status === 200, `status=${home.status}`);
  ok("홈에 사이트명 노출", String(home.body).includes("차이나포텐"));

  const poten = await req("/?board=poten");
  ok("포텐 탭 200", poten.status === 200, `status=${poten.status}`);

  const search = await req(`/?q=${encodeURIComponent("배대지")}`);
  ok("검색 결과 200", search.status === 200 && String(search.body).includes("배대지"));

  const sort = await req("/?sort=comments");
  ok("댓글순 정렬 200", sort.status === 200);
}

// 2) 글 작성
const created = await req(
  "/api/posts",
  json({
    board: "free",
    nickname: "스모크테스터",
    password: "1234",
    title: "동작 점검용 테스트 글입니다",
    content: "이 글은 scripts/smoke-test.mjs 가 자동으로 만들고 삭제합니다.",
  }),
);
ok("글 작성 API", created.status === 200 && created.body?.ok && created.body?.id, `status=${created.status}`);
const postId = created.body?.id;

if (postId) {
  const detail = await req(`/posts/${postId}`);
  ok("글 상세 200", detail.status === 200, `status=${detail.status}`);

  // 잘못된 입력 거부
  const badPost = await req("/api/posts", json({ board: "free", nickname: "x", password: "12", title: "a", content: "b" }));
  ok("잘못된 글 입력 거부(422)", badPost.status === 422, `status=${badPost.status}`);

  // 3) 추천 / 중복 추천
  const voter = token("smoke-voter");
  const vote1 = await req(`/api/posts/${postId}/vote`, json({ kind: "up", token: voter }));
  ok("추천 성공", vote1.status === 200 && vote1.body?.recommend_count === 1, JSON.stringify(vote1.body));
  const vote2 = await req(`/api/posts/${postId}/vote`, json({ kind: "up", token: voter }));
  ok("중복 추천 차단", vote2.body?.status === "already", JSON.stringify(vote2.body));

  // 4) 댓글 작성 / 삭제
  const comment = await req(
    "/api/comments",
    json({ postId, nickname: "댓글러", password: "4321", content: "동작 점검 댓글" }),
  );
  ok("댓글 작성", comment.status === 200 && comment.body?.ok, `status=${comment.status}`);
  const commentId = comment.body?.id;

  const afterComment = await req(`/posts/${postId}`);
  ok("상세에 댓글 반영", String(afterComment.body).includes("동작 점검 댓글"));

  if (commentId) {
    const wrong = await req(`/api/comments/${commentId}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: "0000" }),
    });
    ok("댓글 잘못된 비밀번호 거부(403)", wrong.status === 403, `status=${wrong.status}`);

    const right = await req(`/api/comments/${commentId}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: "4321" }),
    });
    ok("댓글 삭제", right.status === 200 && right.body?.ok, `status=${right.status}`);
  }

  // 5) 관리자 API (ADMIN_TOKEN 미설정 시 503)
  const admin = await req(`/api/admin/posts/${postId}/blind`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-admin-token": "wrong" },
    body: JSON.stringify({ blinded: true }),
  });
  ok("관리자 API 토큰 보호", admin.status === 401 || admin.status === 503, `status=${admin.status}`);

  // 6) 글 삭제
  const wrongDelete = await req(`/api/posts/${postId}`, {
    method: "DELETE",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "9999" }),
  });
  ok("글 잘못된 비밀번호 거부(403)", wrongDelete.status === 403, `status=${wrongDelete.status}`);

  const deleted = await req(`/api/posts/${postId}`, {
    method: "DELETE",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "1234" }),
  });
  ok("글 삭제", deleted.status === 200 && deleted.body?.ok, `status=${deleted.status}`);

  const gone = await req(`/posts/${postId}`);
  ok("삭제된 글 상세 404", gone.status === 404, `status=${gone.status}`);
}

// 7) 없는 글
{
  const missing = await req("/posts/00000000-0000-4000-8000-000000000000");
  ok("없는 글 404", missing.status === 404, `status=${missing.status}`);
}

const failed = results.filter((item) => !item.pass);
console.log(`\n결과: ${results.length - failed.length}/${results.length} 통과`);
if (failed.length > 0) {
  console.log("실패 항목:", failed.map((item) => item.name).join(", "));
  process.exitCode = 1;
}
