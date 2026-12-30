import React, { useState } from "react";
import { FaPlay } from "react-icons/fa6";

export interface YouTubeFacadeProps {
  url: string;
  title: string;
  className?: string;
}

const extractYouTubeId = (rawUrl: string): string | null => {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.replace(/^www\./, "");

    if (hostname === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id && /^[\w-]{11}$/.test(id) ? id : null;
    }

    if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        const v = parsed.searchParams.get("v");
        return v && /^[\w-]{11}$/.test(v) ? v : null;
      }

      const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/);
      return match ? match[1] : null;
    }
  } catch {
    return null;
  }

  return null;
};

const YouTubeFacade: React.FC<YouTubeFacadeProps> = ({ url, title, className = "" }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const videoId = extractYouTubeId(url);

  if (!videoId) return null;

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden bg-night shadow-md ${className}`}
    >
      {isLoaded ? (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsLoaded(true)}
          aria-label={`Play video: ${title}`}
          className="group relative w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-canvas"
        >
          <img
            src={thumbnailUrl}
            alt={`Video thumbnail for ${title}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-night/35 group-hover:bg-night/25 transition-colors duration-200 flex items-center justify-center"
          >
            <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary1/95 text-ink-on-dark flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 border-2 border-ink-on-dark/80">
              <FaPlay className="w-6 h-6 md:w-7 md:h-7 translate-x-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default YouTubeFacade;
