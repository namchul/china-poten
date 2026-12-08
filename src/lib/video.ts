/**
 * 글에 붙인 동영상 URL 을 임베드 정보로 바꾼다.
 * 유튜브(일반·Shorts·임베드), 틱톡, MP4/WebM 파일만 재생 카드로 보여 준다.
 * 그 밖의 주소는 "영상 링크" 카드로만 노출한다(임의 사이트를 iframe 으로 열지 않는다).
 */

export type VideoProvider = "youtube" | "tiktok" | "file" | "unknown";

export interface VideoEmbed {
  provider: VideoProvider;
  /** 재생기 src (유튜브·틱톡 임베드 또는 동영상 파일 URL) */
  src: string;
  /** 유튜브 영상 썸네일 (없으면 undefined) */
  poster?: string;
  /** 사용자가 입력한 원본 주소 */
  originalUrl: string;
  /** 접근성·안내용 이름 */
  title: string;
}

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const TIKTOK_ID = /^\d{6,25}$/;
const FILE_EXT = /\.(mp4|webm|ogv|m4v|mov)(\?.*)?$/i;

function youtubeId(url: URL): string | null {
  const host = url.hostname.replace(/^www\.|^m\.|^music\./, "").toLowerCase();
  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    return YOUTUBE_ID.test(id) ? id : null;
  }
  if (host !== "youtube.com" && host !== "youtube-nocookie.com") return null;

  const v = url.searchParams.get("v");
  if (v && YOUTUBE_ID.test(v)) return v;

  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length >= 2 && ["shorts", "embed", "live", "v"].includes(parts[0])) {
    const id = parts[1];
    return YOUTUBE_ID.test(id) ? id : null;
  }
  return null;
}

function tiktokId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (!host.endsWith("tiktok.com")) return null;
  // https://www.tiktok.com/@user/video/1234567890
  const match = url.pathname.match(/\/video\/(\d{6,25})/);
  if (match && TIKTOK_ID.test(match[1])) return match[1];
  return null;
}

export function parseVideoUrl(raw: string | null | undefined): VideoEmbed | null {
  const value = (raw ?? "").trim();
  if (!value) return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;

  const yt = youtubeId(url);
  if (yt) {
    return {
      provider: "youtube",
      src: `https://www.youtube-nocookie.com/embed/${yt}?rel=0`,
      poster: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
      originalUrl: value,
      title: "유튜브 영상",
    };
  }

  const tt = tiktokId(url);
  if (tt) {
    return {
      provider: "tiktok",
      src: `https://www.tiktok.com/embed/v2/${tt}`,
      originalUrl: value,
      title: "틱톡 영상",
    };
  }

  if (FILE_EXT.test(url.pathname)) {
    return {
      provider: "file",
      src: url.toString(),
      originalUrl: value,
      title: "동영상 파일",
    };
  }

  return null;
}

/** 재생 카드로 못 여는 주소는 "영상 링크"로만 보여 준다. */
export function isPlayableVideo(raw: string | null | undefined): boolean {
  const parsed = parseVideoUrl(raw);
  return parsed !== null;
}
