import { formatKrw, type ExchangeData } from "@/lib/exchange";

/**
 * 위안화·달러 → 원화 환율 카드. 값은 서버에서 30분 캐시로 받아 온다.
 * 실제 환전 수수료가 붙지 않은 참고 환율임을 함께 표시한다.
 */
export default function ExchangeWidget({
  data,
  className = "",
}: {
  data: ExchangeData;
  className?: string;
}) {
  const rows = [
    { code: "CNY", label: "위안화", unit: "1 CNY", value: data.cnyKrw, accent: true },
    { code: "USD", label: "달러", unit: "1 USD", value: data.usdKrw, accent: false },
  ];

  return (
    <section aria-label="위안화·달러 환율" className={["card overflow-hidden", className].join(" ")}>
      <div className="flex items-baseline justify-between gap-2 border-b border-[#eceff2] px-4 py-3 dark:border-[#232830]">
        <h2 className="flex items-center gap-1 text-[13px] font-extrabold text-[#2b323b] dark:text-[#dbe0e6]">
          <span aria-hidden>💱</span> 오늘 환율
        </h2>
        <span className="text-[10.5px] text-[#8b95a3]">원화 기준</span>
      </div>

      <ul className="divide-y divide-[#f1f3f6] dark:divide-[#20262d]">
        {rows.map((row) => (
          <li key={row.code} className="flex items-center justify-between gap-2 px-4 py-2.5">
            <span className="flex items-baseline gap-1.5">
              <span className="text-[12px] font-semibold text-[#3b434e] dark:text-[#c4ccd6]">{row.label}</span>
              <span className="text-[10.5px] text-[#a3abb6] dark:text-[#6b7683]">{row.unit}</span>
            </span>
            <span
              className={[
                "text-[15px] font-extrabold tabular-nums",
                row.accent ? "text-navy dark:text-[#8ab4ff]" : "text-[#2b323b] dark:text-[#dbe0e6]",
              ].join(" ")}
            >
              {formatKrw(row.value)}
              <span className="ml-0.5 text-[11px] font-semibold text-[#8b95a3]">원</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="border-t border-[#f1f3f6] px-4 py-1.5 text-[10px] leading-4 text-[#a3abb6] dark:border-[#20262d] dark:text-[#6b7683]">
        {data.ok ? "open.er-api.com · 30분마다 갱신 · 참고용(수수료 미포함)" : "환율 정보를 불러오지 못했습니다"}
      </p>
    </section>
  );
}
