/**
 * 직구·핫딜 글의 제휴 링크 카드.
 * price_label(예: "12,900원 · 무료배송")과 "최저가/직구 보러가기 →" 버튼을 보여 준다.
 */
export default function DealBox({
  priceLabel,
  dealUrl,
}: {
  priceLabel: string | null;
  dealUrl: string | null;
}) {
  if (!priceLabel && !dealUrl) return null;

  const hasUrl = Boolean(dealUrl);

  return (
    <aside
      aria-label="직구 정보"
      className="mt-5 rounded-lg border border-[#f6d7c4] bg-[#fff8f3] px-4 py-3.5 dark:border-[#4a2f21] dark:bg-[#231913]"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#b4581f] dark:text-[#e8a273]">
            🛒 핫딜 정보
          </p>
          {priceLabel ? (
            <p className="mt-0.5 text-[15px] font-extrabold text-[#8a3d0d] dark:text-[#ffb184]">{priceLabel}</p>
          ) : null}
          <p className="mt-1 text-[11px] leading-4 text-[#a1653c] dark:text-[#c99b7c]">
            가격·배송 조건은 판매처에서 바뀔 수 있습니다. 결제 전에 최종 금액을 확인하세요. 제휴 링크가 포함될 수
            있습니다.
          </p>
        </div>

        {hasUrl ? (
          <a
            href={dealUrl ?? "#"}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-md bg-accent px-4 text-[13px] font-extrabold text-white transition hover:brightness-95"
          >
            최저가/직구 보러가기
            <span aria-hidden>→</span>
          </a>
        ) : (
          <span className="inline-flex h-10 shrink-0 items-center rounded-md border border-[#e0c7b5] px-3 text-[12px] text-[#a1653c] dark:border-[#4a2f21] dark:text-[#c99b7c]">
            판매처 링크는 댓글에
          </span>
        )}
      </div>
    </aside>
  );
}
