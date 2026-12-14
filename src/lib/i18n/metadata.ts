import type { Metadata } from "next";
import {
  HREFLANG,
  HOME_ALTERNATES,
  OG_LOCALE,
  dictionary,
  getTranslation,
  localeHomePath,
  localePostPath,
  translatedPostLanguageAlternates,
  type Locale,
} from "./index";

/** 색인 허용 + 큰 이미지·긴 스니펫 허용(디스커버·뉴스 노출에 유리). */
const ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

/** 로케일 홈(/en, /zh) 메타데이터. 홈끼리 hreflang으로 묶는다. */
export function localeHomeMetadata(locale: Locale): Metadata {
  const dict = dictionary(locale);
  const url = localeHomePath(locale);
  return {
    title: { absolute: dict.metaTitle },
    description: dict.metaDescription,
    alternates: { canonical: url, languages: HOME_ALTERNATES },
    openGraph: {
      type: "website",
      url,
      siteName: dict.siteName,
      locale: OG_LOCALE[locale],
      title: dict.metaTitle,
      description: dict.metaDescription,
    },
    twitter: { card: "summary", title: dict.metaTitle, description: dict.metaDescription },
    robots: ROBOTS,
  };
}

/** 로케일 글 페이지(/en/posts/{id}, /zh/posts/{id}) 메타데이터. 번역이 없으면 색인 제외. */
export function localePostMetadata(locale: Locale, id: string): Metadata {
  const dict = dictionary(locale);
  const translation = getTranslation(locale, id);
  if (!translation) {
    return {
      title: dict.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }

  const url = localePostPath(locale, id);
  return {
    title: translation.title,
    description: translation.summary,
    alternates: { canonical: url, languages: translatedPostLanguageAlternates(locale, id) },
    openGraph: {
      type: "article",
      url,
      siteName: dict.siteName,
      locale: OG_LOCALE[locale],
      title: translation.title,
      description: translation.summary,
    },
    twitter: { card: "summary", title: translation.title, description: translation.summary },
    other: { "content-language": HREFLANG[locale] },
    robots: ROBOTS,
  };
}
