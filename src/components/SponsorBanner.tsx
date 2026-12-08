import { getSponsorItems } from "@/lib/sponsors";

/**
 * "중국 여행·직구 필수템 (eSIM · VPN · 알리페이 · 배대지)" 스폰서 카드.
 * 링크·문구는 src/lib/sponsors.ts 또는 환경변수로 바꾼다.
 */
export default function SponsorBanner({
  variant = "sidebar",
}: {
  variant?: "sidebar" | "wide";
}) {
  const items = getSponsorItems();
  if (items.length === 0) return null;

  if (variant === "wide") {
    return (
      <section
        aria-label="중국 여행·직구 필수템"
        className="card flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 pc:px-4"
      >
        <p className="shrink-0 text-[12px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">
          🧳 중국 여행·직구 필수템
        </p>
        <ul className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#3a4a6b] hover:text-navy hover:underline dark:text-[#9fb0ca] dark:hover:text-[#8ab4ff]"
              >
                <span aria-hidden>{item.icon}</span>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <span className="ml-auto shrink-0 text-[10.5px] text-[#a3abb6] dark:text-[#6b7683]">제휴 광고</span>
      </section>
    );
  }

  return (
    <section aria-label="중국 여행·직구 필수템" className="card overflow-hidden">
      <div className="border-b border-[#eceff2] px-4 py-3 dark:border-[#232830]">
        <h2 className="text-[13px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">🧳 중국 여행·직구 필수템</h2>
        <p className="mt-0.5 text-[11px] text-[#8b95a3]">eSIM · VPN · 알리페이 · 배대지</p>
      </div>
      <ul className="divide-y divide-[#f1f3f6] dark:divide-[#20262d]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 transition-colors hover:bg-[#f8f9fb] dark:hover:bg-[#161b22]"
            >
              <span aria-hidden className="text-[16px] leading-none">
                {item.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-semibold text-[#2b323b] dark:text-[#d7dce3]">
                  {item.name}
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-[#8b95a3]">{item.tagline}</span>
              </span>
              <span aria-hidden className="text-[12px] text-[#b3bac4] dark:text-[#55606d]">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="border-t border-[#f1f3f6] px-3 py-1.5 text-[10.5px] leading-4 text-[#a3abb6] dark:border-[#20262d] dark:text-[#6b7683]">
        제휴 링크가 포함될 수 있으며, 구매 시 사이트가 수수료를 받을 수 있습니다.
      </p>
    </section>
  );
}
