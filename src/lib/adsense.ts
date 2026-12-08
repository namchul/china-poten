/**
 * 구글 애드센스 설정.
 *
 * NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX  ← 발급받은 게시자 ID
 * NEXT_PUBLIC_ADSENSE_SLOT_TOP / _BOTTOM / _SIDEBAR   ← 광고 단위 ID(선택)
 *
 * 게시자 ID가 없으면 광고 스크립트를 아예 넣지 않고, 자리 표시(제휴·문의 안내)만 보여 준다.
 * 값이 없을 때 <ins> 를 그리면 애드센스가 "빈 광고" 로 잡아 승인에 불리하므로 이렇게 나눈다.
 */

const DEFAULT_CLIENT = "ca-pub-3759470789709783";
const RAW_CLIENT = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? DEFAULT_CLIENT).trim();

export type AdPosition = "top" | "bottom" | "sidebar";

export function adsenseClient(): string {
  return /^ca-pub-\d{10,20}$/.test(RAW_CLIENT) ? RAW_CLIENT : "";
}

export function isAdsenseEnabled(): boolean {
  return adsenseClient() !== "";
}

const SLOT_ENV: Record<AdPosition, string> = {
  top: "NEXT_PUBLIC_ADSENSE_SLOT_TOP",
  bottom: "NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM",
  sidebar: "NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR",
};

export function adsenseSlot(position: AdPosition): string {
  const value = (process.env[SLOT_ENV[position]] ?? "").trim();
  return /^\d{3,20}$/.test(value) ? value : "";
}
