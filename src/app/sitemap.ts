import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getStore } from "@/lib/store";
import { LOCALES, hasTranslation, localeHomePath, localePostPath, HREFLANG } from "@/lib/i18n";

/** 글 목록이 계속 바뀌므로 요청마다 최신 글을 반영한다. */
export const dynamic = "force-dynamic";

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/?board=poten", priority: 0.9, changeFrequency: "daily" },
  { path: "/?board=hotdeal", priority: 0.9, changeFrequency: "daily" },
  { path: "/?board=travel", priority: 0.8, changeFrequency: "daily" },
  { path: "/?board=direct", priority: 0.8, changeFrequency: "daily" },
  { path: "/?board=finance", priority: 0.8, changeFrequency: "daily" },
  { path: "/?board=life", priority: 0.8, changeFrequency: "daily" },
  { path: "/games", priority: 0.6, changeFrequency: "weekly" },
  { path: "/write", priority: 0.5, changeFrequency: "monthly" },
  { path: "/rules", priority: 0.3, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
  { path: "/about", priority: 0.4, changeFrequency: "monthly" },
];

function absolute(path: string): string {
  return `${SITE_URL}${path}`;
}

/** 홈(/, /en, /zh) 상호 hreflang */
const HOME_LANGUAGES: Record<string, string> = {
  ko: absolute("/"),
  en: absolute(localeHomePath("en")),
  "zh-Hans": absolute(localeHomePath("zh")),
  "x-default": absolute("/"),
};

/** 글 하나의 언어별 대응 링크. 번역이 없는 언어는 넣지 않는다. */
function postLanguages(id: string): Record<string, string> {
  const languages: Record<string, string> = { ko: absolute(`/posts/${id}`), "x-default": absolute(`/posts/${id}`) };
  for (const locale of LOCALES) {
    if (hasTranslation(locale, id)) languages[HREFLANG[locale]] = absolute(localePostPath(locale, id));
  }
  return languages;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absolute(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.path === "/" ? { alternates: { languages: HOME_LANGUAGES } } : {}),
  }));

  const localeHomeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: absolute(localeHomePath(locale)),
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
    alternates: { languages: HOME_LANGUAGES },
  }));

  // DB 조회가 실패해도 sitemap 자체는 정상 응답해야 한다(색인 요청이 끊기지 않도록).
  try {
    const { items } = await getStore().listPosts({
      board: "all",
      sort: "latest",
      q: "",
      page: 1,
      perPage: 500,
    });

    const postEntries: MetadataRoute.Sitemap = items.map((post) => ({
      url: absolute(`/posts/${post.id}`),
      lastModified: new Date(post.created_at),
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages: postLanguages(post.id) },
    }));

    const translatedEntries: MetadataRoute.Sitemap = items.flatMap((post) =>
      LOCALES.filter((locale) => hasTranslation(locale, post.id)).map((locale) => ({
        url: absolute(localePostPath(locale, post.id)),
        lastModified: new Date(post.created_at),
        changeFrequency: "weekly" as const,
        priority: 0.6,
        alternates: { languages: postLanguages(post.id) },
      })),
    );

    return [...staticEntries, ...localeHomeEntries, ...postEntries, ...translatedEntries];
  } catch (error) {
    console.error("[sitemap] 글 목록 조회 실패", error);
    return [...staticEntries, ...localeHomeEntries];
  }
}
