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

  // 슬롯 ID가 아직 설정되지 않았으면 빈 AD 플레이스홀더를 그리지 않는다 (AdSense 심사 정책 준수).
  return null;
}
