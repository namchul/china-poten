import Link from "next/link";
import { adsenseClient, adsenseSlot, type AdPosition } from "@/lib/adsense";

const MIN_HEIGHT: Record<AdPosition, string> = {
  top: "min-h-[92px]",
  bottom: "min-h-[120px]",
  sidebar: "min-h-[180px]",
};

const LABEL: Record<AdPosition, string> = {
  top: "상단 광고",
  bottom: "본문 하단 광고",
  sidebar: "사이드바 광고",
};

/**
 * 반응형 광고 슬롯.
 * NEXT_PUBLIC_ADSENSE_CLIENT 가 있으면 실제 애드센스 <ins> 를,
 * 없으면 레이아웃이 흔들리지 않도록 같은 높이의 안내 자리(AD)를 보여 준다.
 */
export default function AdSlot({
  position,
  className = "",
}: {
  position: AdPosition;
  className?: string;
}) {
  const client = adsenseClient();
  const slot = client ? adsenseSlot(position) : "";

  if (client && slot) {
    return (
      <aside
        aria-label={LABEL[position]}
        className={["w-full overflow-hidden", className].join(" ")}
      >
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
        <script
          // 애드센스 표준 스니펫: 로더가 아직 없으면 배열로 만들어 큐에 쌓는다.
          dangerouslySetInnerHTML={{ __html: "(adsbygoogle = window.adsbygoogle || []).push({});" }}
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label={LABEL[position]}
      className={[
        "flex w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-[#d7dbe1] bg-white/70 px-3 py-3 text-center dark:border-[#2b323b] dark:bg-[#151a1f]/60",
        MIN_HEIGHT[position],
        className,
      ].join(" ")}
    >
      <span className="chip bg-[#eef1f7] text-[10px] tracking-wide text-[#8b95a3] dark:bg-[#1e2533] dark:text-[#8b95a3]">
        AD
      </span>
      <p className="text-[11.5px] leading-5 text-[#9aa3af] dark:text-[#6b7683]">
        광고·제휴 영역입니다.
        <br className="hidden sm:block" />
        <Link href="/about#contact" className="ml-1 font-semibold text-[#7a838f] hover:underline dark:text-[#9aa5b2]">
          광고 문의
        </Link>
      </p>
    </aside>
  );
}
