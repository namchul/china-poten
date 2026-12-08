import { parseVideoUrl } from "@/lib/video";

/**
 * 글에 붙은 동영상 URL 을 재생 카드로 보여 준다.
 * 유튜브·틱톡은 iframe, MP4/WebM 은 <video> 로 재생한다.
 */
export default function VideoEmbed({ url }: { url: string | null }) {
  const video = parseVideoUrl(url);
  if (!video) return null;

  return (
    <figure className="mt-4 overflow-hidden rounded-md border border-[#e4e7eb] bg-[#0b0d10] dark:border-[#252b33]">
      {video.provider === "file" ? (
        <video
          className="aspect-video w-full bg-black"
          src={video.src}
          poster={video.poster}
          controls
          preload="metadata"
          playsInline
        />
      ) : (
        <div className="relative aspect-video w-full">
          <iframe
            src={video.src}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}
      <figcaption className="flex items-center justify-between gap-2 bg-white px-3 py-2 text-[11.5px] text-[#8b95a3] dark:bg-[#171b21]">
        <span className="inline-flex items-center gap-1">
          <span aria-hidden>▶</span>
          {video.provider === "youtube" ? "유튜브" : video.provider === "tiktok" ? "틱톡" : "동영상"}으로 첨부된 영상
        </span>
        <a
          href={video.originalUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="shrink-0 font-semibold text-navy hover:underline dark:text-[#8ab4ff]"
        >
          원본 열기 →
        </a>
      </figcaption>
    </figure>
  );
}
