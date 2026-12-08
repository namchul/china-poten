-- =====================================================================
-- 차이나포텐 시드 데이터 (자동 생성 파일)
-- 원본: src/lib/seed-posts.json  →  생성: npm run seed:sql
--
-- 실행 순서: 1) supabase/schema.sql   2) supabase/seed.sql
-- 시드 글/댓글의 삭제 비밀번호는 모두 1234 입니다.
-- posts 테이블에 이미 글이 있으면 아무 것도 하지 않습니다(중복 삽입 방지).
-- =====================================================================

do $seed$
declare
  v_post uuid;
begin
  if exists (select 1 from public.posts) then
    raise notice 'posts 테이블에 이미 글이 있어 시드 데이터를 건너뜁니다.';
    return;
  end if;

  --------------------------------------------------------------
  -- travel | 베이징 4박5일 다녀왔습니다. 준비물·결제·교통 정리
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'travel',
    '베이징 4박5일 다녀왔습니다. 준비물·결제·교통 정리',
    '11월 말에 베이징 4박5일로 다녀왔습니다. 처음 가는 분들이 제일 많이 물어보는 것들만 정리해 봅니다.

1) 결제
- 알리페이에 한국 카드(비자/마스터) 등록해서 대부분 해결했습니다. 편의점·지하철·식당 모두 되더군요.
- 다만 작은 노점이나 관광지 매표소는 현금만 받는 곳이 있었습니다. 500위안 정도는 현금으로 챙기세요.

2) 인터넷
- 한국 유심 로밍으로는 구글·카카오가 막힙니다. VPN 앱 미리 설치해 가세요.
- 호텔 와이파이도 같은 제약이 있어서 VPN 없으면 답답합니다.

3) 교통
- 지하철은 알리페이 QR로 탑승 가능. 공항에서 교통카드 만들 필요 없었습니다.
- 짝퉁 택시 조심. 디디추싱(滴滴) 쓰면 가격이 미리 나와서 편합니다.

4) 준비물
- 여권 사본, 상비약(감기약·소화제), 마스크, 보조배터리(기내 20,000mAh 이하).
- 12월은 건조하고 춥습니다. 보습제 꼭 챙기세요.

궁금한 것 있으면 댓글로 남겨 주세요. 아는 범위에서 답변드립니다.',
    '베이징첫여행',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    412, 6, 0,
    0, now() - interval '38 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '왕징러버', '디디추싱 한국 카드로 결제 되나요? 예전엔 안 됐던 기억이 있어서요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '25 minutes'),
    (v_post, '베이징첫여행', '알리페이에 등록한 카드로 결제했습니다. 앱 안에서 알리페이 결제수단 선택하면 됩니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '19 minutes'),
    (v_post, '출장자주감', '공항에서 바로 지하철 QR 되니 진짜 편하더라구요. 정보 감사합니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '8 minutes');

  --------------------------------------------------------------
  -- travel | 한중 F-6 결혼비자 서류 체크리스트 (2026년 12월 기준)
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'travel',
    '한중 F-6 결혼비자 서류 체크리스트 (2026년 12월 기준)',
    '와이프가 중국인이라 F-6 준비하면서 정리한 목록입니다. 대사관·출입국 요구 서류가 조금씩 바뀌니 접수 전에 꼭 다시 확인하세요.

[한국 배우자 준비]
- 혼인관계증명서(상세), 기본증명서(상세)
- 주민등록등본, 가족관계증명서
- 재직증명서 + 소득금액증명원(최근 1년)
- 건강진단서(최근 3개월)
- 신원보증서, 초청장
- 주거 입증(임대차계약서 또는 등기부등본)

[중국 배우자 준비]
- 여권, 증명사진
- 혼인공증(중국 공증처 → 외교부 → 한국 영사 인증)
- 범죄경력증명(공증 필요)
- 건강진단서

[사업자라면]
- 사업자등록증명, 부가세과세표준증명
- 소득금액증명원은 개인사업자 기준으로 준비했습니다.

포인트는 소득 증빙이었습니다. 프리랜서·사업자는 3년치를 보기도 하니 여유 있게 준비하세요. 접수는 중국 현지 출입국에서 하고, 저는 대행 없이 직접 했습니다. 기간은 서류 완비 후 약 3주 걸렸습니다.

질문은 댓글에 남겨 주세요. 아는 것만 답변드립니다.',
    '결혼6년차',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    1290, 12, 1,
    0, now() - interval '95 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '비자준비중', '혼인공증이 제일 오래 걸린다던데 며칠 정도 잡아야 할까요?', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '70 minutes'),
    (v_post, '결혼6년차', '저는 공증처 5일 + 외교부 4일 + 영사 3일 정도였습니다. 총 2주 잡으시면 됩니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '62 minutes'),
    (v_post, '톈진교민', '소득 증빙 진짜 중요합니다. 저는 3년치 요구받았어요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '40 minutes'),
    (v_post, '비자준비중', '댓글 감사합니다. 2주 여유 두고 준비해야겠네요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '12 minutes');

  --------------------------------------------------------------
  -- direct | 1688 소모품 소싱 3개월 후기 + 배대지 4곳 비교
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'direct',
    '1688 소모품 소싱 3개월 후기 + 배대지 4곳 비교',
    '소규모 쇼핑몰 운영하면서 1688에서 소모품(주방용품·욕실소품)을 소싱한 후기입니다. 광고 아니고 그냥 기록입니다.

[배대지 비교]
A업체: kg당 4,500원, 창고 보관 7일 무료. 포장이 꼼꼼한데 출고가 하루 늦음.
B업체: kg당 4,200원, 보관 3일. 저렴하지만 파손 클레임 처리가 느렸음.
C업체: kg당 5,000원, 검수 사진 제공. 소량 다품종이면 이게 제일 편했습니다.
D업체: kg당 3,900원, 대신 최소 20kg부터.

[소싱 팁]
- 최소주문수량(MOQ)이 표시와 다른 경우가 많습니다. 채팅으로 꼭 확인하세요.
- 상품 상세 이미지의 실사용 사진을 보고 판단하는 게 좋습니다. 연출컷과 실물 차이가 큽니다.
- 샘플 1~2개 먼저 받아보고 본발주 하는 걸 추천합니다. 샘플 비용이 아깝지 않습니다.
- 관세: 소모품이라도 150달러 초과하면 부가세 대상입니다. 목록통관 가능 여부 확인하세요.

[결론]
소량 다품종이면 C업체, 물량이 많으면 D업체가 낫습니다. 3개월 매출 대비 물류비는 약 11% 나왔습니다.',
    '소싱3개월차',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    2310, 18, 2,
    0, now() - interval '190 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '직구초보', 'C업체 검수 사진이 그렇게 중요한가요? 비용이 좀 더 비싸서 고민입니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '150 minutes'),
    (v_post, '소싱3개월차', '불량 왔을 때 증빙이 되니까 클레임이 쉬워집니다. 100개 이상이면 충분히 본전 뽑습니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '130 minutes'),
    (v_post, '위구르', 'MOQ 채팅 확인 진짜 공감합니다. 표기랑 다르게 500개 요구하는 곳 많아요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '90 minutes');

  --------------------------------------------------------------
  -- finance | 알리페이·위챗페이 한국에서 가입하고 충전하는 방법 정리
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'finance',
    '알리페이·위챗페이 한국에서 가입하고 충전하는 방법 정리',
    '중국 가기 전에 미리 준비해 두면 현지에서 편합니다. 2026년 12월 기준으로 제가 쓴 방법입니다.

[알리페이]
1. 앱 설치 후 한국 휴대폰번호로 가입
2. 여권 인증(본인확인) 진행 — 선택이지만 하면 한도가 올라감
3. ''국제카드 추가''에서 비자/마스터 카드 등록
4. 결제 시 QR 제시 또는 상점 QR 스캔

[위챗페이]
- 위챗 가입 후 지갑 > 국제카드 등록. 알리페이보다 가맹점이 적지만 관광지에서는 충분합니다.
- 한국에서 충전(송금)은 사실상 어렵습니다. 카드 직불이 정석입니다.

[수수료]
- 200위안 이하 결제는 수수료 없음, 초과 시 약 3%. 카드사 해외이용 수수료는 별도.
- 환율은 카드사 기준이라 시중 환전보다 조금 불리할 수 있습니다.

[주의]
- 본인확인 없이 등록만 하면 일일 한도가 낮습니다(약 1,000위안 수준).
- 계정 정지가 종종 있어서 여권 사본을 앱에 보관해 두면 좋습니다.

정확한 한도·수수료는 정책이 자주 바뀌니 출발 전에 앱 공지를 한 번 더 확인하세요.',
    '결제연구소',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    1870, 9, 0,
    0, now() - interval '320 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '상하이출장', '여권 인증 하면 한도가 확실히 올라가나요? 전에는 그대로였는데요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '260 minutes'),
    (v_post, '결제연구소', '제 경우 인증 후 1일 한도가 크게 올랐습니다. 다만 계정 등급에 따라 달라서 보장은 못 합니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '240 minutes');

  --------------------------------------------------------------
  -- travel | 중국 항공권, 12월~1월에 싸게 잡는 타이밍 공유
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'travel',
    '중국 항공권, 12월~1월에 싸게 잡는 타이밍 공유',
    '인천-상하이, 인천-베이징을 1년에 6~7번 다니면서 느낀 점입니다.

1) 12월 중순~1월 초는 생각보다 쌉니다. 대신 1월 말 춘절 전후는 2~3배 뜁니다.
2) 평일 출발(화·수)이 주말보다 15~25% 저렴합니다.
3) 대한항공·아시아나 직항이 비싸면 중국 동방·남방·산둥 항공을 보세요. 경유가 싫으면 산둥항공 직항이 가성비 좋습니다.
4) 마일리지: 대한항공 마일리지로 상하이 편도 1만 마일대에 잡히는 날이 있습니다. 성수기엔 좌석이 없으니 미리 보세요.
5) 환불 규정 꼭 확인. 저가 항공권은 취소 수수료가 거의 전액입니다.

실제로 12월 둘째 주 인천-상하이 왕복을 21만원에 잡았습니다. 3주 전에 예약했습니다. 너무 일찍 잡는 것보다 3~5주 전이 저렴한 경우가 많았습니다.',
    '마일리지생활자',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    990, 11, 0,
    0, now() - interval '500 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '주말여행자', '춘절 전후가 진짜 무섭더라구요. 1월 중순에 다녀왔는데 표값이 두 배였습니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '420 minutes');

  --------------------------------------------------------------
  -- finance | 항셍테크 ETF 3개월 보유 후기 (수익률 인증은 못 합니다)
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'finance',
    '항셍테크 ETF 3개월 보유 후기 (수익률 인증은 못 합니다)',
    '중국 증시 쪽 관심 가지면서 항셍테크 ETF를 3개월 정도 들고 있습니다. 종목 추천이 아니라 그냥 경험담입니다. 투자 판단은 각자 하세요.

[느낀 점]
- 변동성이 큽니다. 하루 3~4% 움직이는 게 예사라 멘탈 관리가 제일 어렵습니다.
- 환율(위안·홍콩달러) 영향도 같이 봐야 합니다. 지수가 올라도 환율 때문에 수익이 깎이는 경우가 있었습니다.
- 거래 시간이 국내와 달라서(홍콩장) 오전에 확인이 어렵습니다.
- 배당은 거의 없고 성장 기대에 베팅하는 상품입니다.

[지금 드는 생각]
분할 매수 안 했으면 크게 흔들렸을 것 같습니다. 한 번에 들어가지 말고 3~4회 나눠 들어가는 걸 추천드립니다. 저는 그렇게 했더니 평단이 괜찮게 잡혔습니다.

중국 정책 뉴스(부양책, 규제)에 민감하게 반응하니 뉴스 흐름은 계속 보셔야 합니다.',
    '항셍개미',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    3120, 7, 3,
    0, now() - interval '700 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '주식은어렵다', '환율 이야기 공감합니다. 지수는 올랐는데 계좌는 마이너스였던 적이 있어요.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '640 minutes'),
    (v_post, '항셍개미', '맞습니다. 홍콩달러가 달러에 페그되어 있어서 원달러까지 같이 봐야 합니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '610 minutes'),
    (v_post, '장기투자', '분할 매수는 진리입니다. 저도 6개월 나눠서 들어갔습니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '300 minutes');

  --------------------------------------------------------------
  -- life | 충칭 훠궈집 추천 부탁드립니다 (아이 동반)
  --------------------------------------------------------------
  insert into public.posts
    (board, title, content, nickname, password_hash,
     view_count, recommend_count, downvote_count, comment_count, created_at)
  values (
    'life',
    '충칭 훠궈집 추천 부탁드립니다 (아이 동반)',
    '12월 말에 충칭에 3일 정도 머뭅니다. 아이가 6살이라 너무 매운 곳은 부담스럽고, 맵기 조절이 되는 곳을 찾고 있습니다.

예전에 지퍼(纸锅)라고 종이 냄비 훠궈집에 갔었는데 담백해서 좋았습니다. 그 외에 충칭 현지에서 유명한 곳 중에 아이 데리고 갈 만한 곳 있을까요?

참고로 호텔은 지팡커우 근처입니다. 걸어갈 수 있는 거리면 더 좋습니다. 예약이 필요한 곳인지도 알려주시면 감사하겠습니다.',
    '훠궈러버',
    extensions.crypt('1234', extensions.gen_salt('bf')),
    640, 4, 0,
    0, now() - interval '1440 minutes'
  )
  returning id into v_post;

  insert into public.comments (post_id, nickname, content, password_hash, created_at)
  values
    (v_post, '충칭거주', '지팡커우 근처면 珮姐(페이지에) 추천합니다. 유명해서 줄 서니 예약하거나 이른 시간에 가세요. 맵기는 鸳鸯锅(위안양궈)로 시키면 한쪽이 맑은 육수입니다.', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '1300 minutes'),
    (v_post, '훠궈러버', '鸳鸯锅 시키면 아이도 먹을 수 있겠네요. 감사합니다!', extensions.crypt('1234', extensions.gen_salt('bf')), now() - interval '1200 minutes');

  -- 댓글 수를 실제 comments 행 수와 맞춘다(트리거 누적값 보정).
  update public.posts p
     set comment_count = (select count(*) from public.comments c where c.post_id = p.id);

  raise notice '시드 게시글 7건과 댓글을 넣었습니다.';
end $seed$;

-- 확인용: select id, board, title, recommend_count, comment_count, created_at from public.posts order by created_at desc;
