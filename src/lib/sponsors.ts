/**
 * 사이드바·상단에 노출하는 "중국 여행·직구 필수템" 스폰서/제휴 배너 설정.
 *
 * 링크를 바꾸려면 이 파일의 href 를 고치거나, Vercel 환경변수로 덮어쓰면 된다.
 *   NEXT_PUBLIC_SPONSOR_ESIM_URL      예: https://내-제휴링크?aff=xxxx
 *   NEXT_PUBLIC_SPONSOR_VPN_URL
 *   NEXT_PUBLIC_SPONSOR_ALIPAY_URL
 *   NEXT_PUBLIC_SPONSOR_FORWARDER_URL
 *   NEXT_PUBLIC_SPONSOR_HIDE=1        배너를 잠시 내릴 때
 *
 * 지금 값은 각 서비스의 공식 홈페이지이며(제휴 코드 없음), 제휴 승인을 받으면
 * 위 환경변수에 제휴 링크를 넣기만 하면 된다. 링크에는 rel="sponsored nofollow" 가 붙는다.
 */

export interface SponsorItem {
  id: string;
  icon: string;
  name: string;
  tagline: string;
  href: string;
  /** 링크를 덮어쓸 환경변수 이름 */
  envKey: string;
}

const SPONSOR_ITEMS: SponsorItem[] = [
  {
    id: "esim",
    icon: "📶",
    name: "중국 eSIM",
    tagline: "공항에서 유심 안 사도 되는 데이터",
    href: "https://www.airalo.com/",
    envKey: "NEXT_PUBLIC_SPONSOR_ESIM_URL",
  },
  {
    id: "vpn",
    icon: "🔐",
    name: "중국 VPN",
    tagline: "구글·인스타가 막힐 때 필수",
    href: "https://www.expressvpn.com/",
    envKey: "NEXT_PUBLIC_SPONSOR_VPN_URL",
  },
  {
    id: "alipay",
    icon: "💳",
    name: "알리페이 설정",
    tagline: "QR 결제·교통카드 한 번에",
    href: "https://global.alipay.com/",
    envKey: "NEXT_PUBLIC_SPONSOR_ALIPAY_URL",
  },
  {
    id: "forwarder",
    icon: "📦",
    name: "배대지 비교",
    tagline: "1688·타오바오 사입 배송",
    href: "https://www.malltail.com/",
    envKey: "NEXT_PUBLIC_SPONSOR_FORWARDER_URL",
  },
];

export function isSponsorBannerHidden(): boolean {
  return (process.env.NEXT_PUBLIC_SPONSOR_HIDE ?? "").trim() === "1";
}

/** 환경변수로 링크를 덮어쓴 목록. 서버 컴포넌트에서만 호출한다. */
export function getSponsorItems(): SponsorItem[] {
  if (isSponsorBannerHidden()) return [];
  return SPONSOR_ITEMS.map((item) => {
    const override = (process.env[item.envKey] ?? "").trim();
    return { ...item, href: override || item.href };
  }).filter((item) => /^https?:\/\//i.test(item.href));
}
