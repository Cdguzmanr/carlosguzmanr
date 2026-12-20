import React from "react";

export type MediaAspect = "16/9" | "16/10" | "4/3" | "square" | "auto";
export type MediaFit = "cover" | "contain";

export interface MediaFrameProps {
  src: string;
  alt: string;
  aspect?: MediaAspect;
  fit?: MediaFit;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  rounded?: boolean;
  className?: string;
  imgClassName?: string;
}

const aspectClasses: Record<MediaAspect, string> = {
  "16/9": "aspect-video",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  square: "aspect-square",
  auto: "",
};

const fitClasses: Record<MediaFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
};

const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  aspect = "16/10",
  fit = "cover",
  loading = "lazy",
  decoding = "async",
  rounded = true,
  className = "",
  imgClassName = "",
}) => {
  const isAuto = aspect === "auto";

  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-paper ${aspectClasses[aspect]} ${
        rounded ? "rounded-xl" : ""
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={`${isAuto ? "w-full h-auto block" : "w-full h-full"} ${fitClasses[fit]} ${imgClassName}`}
      />
    </div>
  );
};

export default MediaFrame;
