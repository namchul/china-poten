import type { Metadata } from "next";
import Link from "next/link";
import { POST_BOARDS, POTEN_THRESHOLD } from "@/lib/constants";
import type { PostBoard } from "@/lib/types";
import WriteForm from "@/components/WriteForm";

export const metadata: Metadata = {
  title: "글쓰기",
  description: "회원가입 없이 닉네임과 숫자 4자리 비밀번호로 차이나포텐에 글을 남깁니다.",
  // 글쓰기 화면은 검색 결과에 보여 줄 본문이 없는 입력 폼이다. 색인 대신 링크 따라가기만 허용.
  robots: { index: false, follow: true },
};

interface SearchParams {
  [key: string]: string | string[] | undefined;
}

function parseBoard(value: string | string[] | undefined): PostBoard {
  const raw = Array.isArray(value) ? value[0] : value;
  const found = POST_BOARDS.find((item) => item.key === raw);
  return found ? found.key : "free";
}

export default async function WritePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const board = parseBoard(params.board);

  return (
    <div className="mx-auto max-w-[860px] space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[18px] font-extrabold text-[#1a1f27] dark:text-[#e8ebef]">글쓰기</h1>
          <p className="mt-0.5 text-[12px] text-[#8b95a3]">
            서로 존중하는 말투로, 확인한 정보와 시점을 함께 적어 주세요.
          </p>
        </div>
        <Link href="/rules" className="text-[12px] font-semibold text-[#5f6873] hover:text-navy hover:underline dark:text-[#9aa5b2]">
          이용 규칙
        </Link>
      </div>

      <WriteForm defaultBoard={board} />

      <p className="px-1 text-[11px] leading-5 text-[#a3abb6] dark:text-[#6b7683]">
        작성한 글은 즉시 공개되며, 추천 {POTEN_THRESHOLD}개를 받으면 ‘🔥 포텐’ 탭에 자동으로 올라갑니다.
        신고가 누적되면 자동 블라인드될 수 있습니다.
      </p>
    </div>
  );
}
