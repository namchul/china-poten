import { postsEn } from "./posts.en";
import { postsZh } from "./posts.zh";
import type { PostTranslation } from "./types";
import type { PostBoard } from "@/lib/types";

export type { PostTranslation };

/** 사이트에서 지원하는 번역 언어. 한국어는 기본 언어라 여기에 넣지 않는다. */
export type Locale = "en" | "zh";

export const LOCALES: Locale[] = ["en", "zh"];

/** <html lang="..."> 값 */
export const HTML_LANG: Record<Locale, string> = { en: "en", zh: "zh-Hans" };

/** hreflang 값. 중국어는 간체(zh-Hans)를 쓴다. */
export const HREFLANG: Record<Locale, string> = { en: "en", zh: "zh-Hans" };

/** openGraph.locale 값 */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", zh: "zh_CN" };

/** Intl 날짜 표기에 쓰는 로케일 */
export const DATE_LOCALE: Record<Locale, string> = { en: "en-US", zh: "zh-CN" };

export const TRANSLATIONS: Record<Locale, Record<string, PostTranslation>> = {
  en: postsEn,
  zh: postsZh,
};

export function getTranslation(locale: Locale, id: string): PostTranslation | null {
  return TRANSLATIONS[locale][id] ?? null;
}

export function hasTranslation(locale: Locale, id: string): boolean {
  return Object.prototype.hasOwnProperty.call(TRANSLATIONS[locale], id);
}

/** 번역이 있는 글 id 목록 */
export function translatedIds(locale: Locale): string[] {
  return Object.keys(TRANSLATIONS[locale]);
}

export function localeHomePath(locale: Locale): string {
  return `/${locale}`;
}

export function localePostPath(locale: Locale, id: string): string {
  return `/${locale}/posts/${id}`;
}

/**
 * 한국어 글의 hreflang 대응 링크.
 * 번역이 없는 글에는 그 언어 링크를 넣지 않는다.
 */
export function postLanguageAlternates(id: string): Record<string, string> {
  const languages: Record<string, string> = { ko: `/posts/${id}`, "x-default": `/posts/${id}` };
  for (const locale of LOCALES) {
    if (hasTranslation(locale, id)) languages[HREFLANG[locale]] = localePostPath(locale, id);
  }
  return languages;
}

/** 로케일 글의 hreflang 대응 링크 (한국어 원문 + 나머지 번역) */
export function translatedPostLanguageAlternates(locale: Locale, id: string): Record<string, string> {
  const languages: Record<string, string> = { ko: `/posts/${id}`, "x-default": `/posts/${id}` };
  for (const other of LOCALES) {
    if (hasTranslation(other, id)) languages[HREFLANG[other]] = localePostPath(other, id);
  }
  // 현재 로케일 페이지는 번역이 있으므로 항상 포함된다.
  languages[HREFLANG[locale]] = localePostPath(locale, id);
  return languages;
}

/** 홈(/, /en, /zh) 상호 hreflang */
export const HOME_ALTERNATES: Record<string, string> = {
  ko: "/",
  en: "/en",
  "zh-Hans": "/zh",
  "x-default": "/",
};

export interface Dictionary {
  siteName: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  translationNote: string;
  allPosts: string;
  postCount: (count: number) => string;
  noteEmpty: string;
  published: string;
  by: string;
  boards: Record<PostBoard, string>;
  originalInKorean: string;
  koreanSite: string;
  languageName: string;
  otherLocaleLabel: string;
  notFoundTitle: string;
  notFoundBody: string;
  backToAllPosts: string;
  footerNote: string;
}

const EN_BOARDS: Record<PostBoard, string> = {
  free: "Free board",
  travel: "Travel & Visa",
  direct: "1688 & Sourcing",
  hotdeal: "Deals",
  finance: "Markets & Economy",
  life: "Life & Q&A",
};

const ZH_BOARDS: Record<PostBoard, string> = {
  free: "自由",
  travel: "旅行·签证",
  direct: "1688·采购",
  hotdeal: "优惠·海淘",
  finance: "股市·经济",
  life: "生活·问答",
};

const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    siteName: "China-Poten",
    metaTitle: "China-Poten — China travel, sourcing and markets, in English",
    metaDescription:
      "English translations of a Korean community's guides to China travel and visas, 1688 and Taobao sourcing, Alipay and WeChat Pay, and the Chinese stock market.",
    tagline: "Korea's community for China travel, sourcing and markets, in English",
    intro:
      "China-Poten is a public Korean community where people share China travel and visa tips, 1688 and Taobao sourcing, Alipay and WeChat Pay guides, and Chinese stock market news. These pages are English translations of its posts, so readers outside Korea can use the same information.",
    translationNote:
      "Translated from the Korean original. Each post below links to both the Korean original and the Chinese translation.",
    allPosts: "All translated posts",
    postCount: (count) => `${count} posts in English`,
    noteEmpty: "Translations are being added. You can read the Korean site in the meantime.",
    published: "Published",
    by: "Written by",
    boards: EN_BOARDS,
    originalInKorean: "Read the original in Korean",
    koreanSite: "Korean site",
    languageName: "English",
    otherLocaleLabel: "中文",
    notFoundTitle: "This page does not exist",
    notFoundBody: "The post may have been removed, or it has not been translated yet.",
    backToAllPosts: "← All translated posts",
    footerNote:
      "China-Poten · Translated pages are provided for readers outside Korea. Prices, dates and policy details follow the Korean original and can change.",
  },
  zh: {
    siteName: "China-Poten",
    metaTitle: "China-Poten（中文）— 中国旅行、海淘与股市社区",
    metaDescription:
      "韩国人运营的中国信息社区中文版：中国旅行与签证、1688与淘宝采购、支付宝与微信支付、中国股市等原帖译文。",
    tagline: "韩国人分享中国旅行、海淘与股市信息的社区（中文版）",
    intro:
      "China-Poten 是韩国人交流中国旅行与签证、1688 与淘宝采购、支付宝与微信支付、中国股市信息的公开社区。本栏目为原帖的中文译文，方便中文读者使用同样的内容。",
    translationNote: "以下文章译自韩语原帖，每篇都提供韩语原文和英文译文的链接。",
    allPosts: "全部中文译文",
    postCount: (count) => `共 ${count} 篇中文译文`,
    noteEmpty: "译文正在陆续添加，可以先访问韩语网站。",
    published: "发布于",
    by: "作者",
    boards: ZH_BOARDS,
    originalInKorean: "查看韩语原文",
    koreanSite: "韩语网站",
    languageName: "中文",
    otherLocaleLabel: "English",
    notFoundTitle: "页面不存在",
    notFoundBody: "文章可能已被删除，或尚未提供中文译文。",
    backToAllPosts: "← 返回中文译文列表",
    footerNote:
      "China-Poten · 译文面向中文读者提供。价格、日期和政策细节以韩语原文为准，可能随时变化。",
  },
};

export function dictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** 로케일별 날짜 표기 (예: Dec 8, 2026 / 2026年12月8日) */
export function formatLocaleDate(locale: Locale, iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    year: "numeric",
    month: locale === "en" ? "short" : "long",
    day: "numeric",
    timeZone: "Asia/Seoul",
  }).format(date);
}
