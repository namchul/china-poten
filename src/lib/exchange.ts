/**
 * 위안화(CNY)·달러(USD) → 원화 환율.
 *
 * · Open Exchange Rates 의 무료 공개 엔드포인트(open.er-api.com)를 서버에서만 호출한다. API 키 불필요.
 * · CNY 기준 환율표를 한 번 받아 CNY→KRW, USD→KRW 를 계산한다(USD→KRW = KRW ÷ USD).
 * · 30분(1800초) 캐시. 실패해도 페이지는 그대로 뜨고 위젯은 "정보 없음"으로 표시된다.
 * · 참고용 고시 환율이며 실제 환전·카드 결제 환율(수수료 포함)과 다르다.
 */

export interface ExchangeData {
  ok: boolean;
  /** 1 CNY = ? KRW */
  cnyKrw: number | null;
  /** 1 USD = ? KRW */
  usdKrw: number | null;
  /** 환율 고시 시각(제공처 기준, UTC ISO) */
  rateDate: string | null;
  /** 조회 시각 */
  fetchedAt: string;
}

interface ErApiResponse {
  result?: string;
  time_last_update_utc?: string;
  rates?: Record<string, number>;
}

const ENDPOINT = "https://open.er-api.com/v6/latest/CNY";

export async function getExchangeRates(): Promise<ExchangeData> {
  const fetchedAt = new Date().toISOString();

  try {
    const response = await fetch(ENDPOINT, {
      next: { revalidate: 1800 },
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`er-api ${response.status}`);

    const payload = (await response.json()) as ErApiResponse;
    if (payload.result !== "success" || !payload.rates) throw new Error("er-api 응답 형식 오류");

    const krw = payload.rates.KRW;
    const usd = payload.rates.USD;
    if (typeof krw !== "number" || typeof usd !== "number" || usd <= 0) {
      throw new Error("er-api 환율 값 없음");
    }

    return {
      ok: true,
      cnyKrw: krw,
      usdKrw: krw / usd,
      rateDate: payload.time_last_update_utc ? new Date(payload.time_last_update_utc).toISOString() : null,
      fetchedAt,
    };
  } catch (error) {
    console.error("[exchange] 환율 조회 실패", error);
    return { ok: false, cnyKrw: null, usdKrw: null, rateDate: null, fetchedAt };
  }
}

/** 1,392.4 처럼 소수 첫째 자리까지, 1,000 이상은 정수로 보기 좋게 */
export function formatKrw(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "–";
  if (value >= 1000) return Math.round(value).toLocaleString("ko-KR");
  return value.toFixed(1);
}
