import React from "react";

export type SectionSurface = "canvas" | "paper" | "sand" | "stone" | "card" | "dark";
export type SectionSpacing = "none" | "compact" | "default" | "spacious";
export type SectionMaxWidth = "4xl" | "5xl" | "6xl" | "7xl";
export type SectionFadeFrom = "night" | "canvas" | "paper" | "sand" | "stone";

export interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  fadeFrom?: SectionFadeFrom;
  container?: boolean;
  maxWidth?: SectionMaxWidth;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  canvas: "bg-surface-canvas text-ink",
  paper: "bg-surface-paper text-ink",
  sand: "bg-surface-sand text-ink",
  stone: "bg-surface-stone text-ink",
  card: "bg-surface-card text-ink",
  dark: "bg-night text-ink-on-dark",
};

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-10 md:py-12",
  default: "py-14 md:py-20",
  spacious: "py-18 md:py-24",
};

const maxWidthClasses: Record<SectionMaxWidth, string> = {
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
};

const fadeClassMap: Partial<Record<`${SectionFadeFrom}-to-${SectionSurface}`, string>> = {
  "night-to-sand": "section-fade-night-to-sand",
  "night-to-canvas": "section-fade-night-to-canvas",
  "sand-to-canvas": "section-fade-sand-to-canvas",
  "canvas-to-paper": "section-fade-canvas-to-paper",
  "canvas-to-sand": "section-fade-canvas-to-sand",
  "canvas-to-stone": "section-fade-canvas-to-stone",
  "paper-to-stone": "section-fade-paper-to-stone",
  "stone-to-canvas": "section-fade-stone-to-canvas",
};

const Section: React.FC<SectionProps> = ({
  id,
  surface = "canvas",
  spacing = "default",
  fadeFrom,
  container = true,
  maxWidth = "6xl",
  className = "",
  innerClassName = "",
  children,
}) => {
  const fadeClass = fadeFrom ? fadeClassMap[`${fadeFrom}-to-${surface}`] : undefined;

  return (
    <section
      id={id}
      className={`relative w-full ${surfaceClasses[surface]} ${fadeClass ? "pt-0" : ""} ${className}`}
    >
      {fadeClass && (
        <div aria-hidden="true" className={`w-full h-10 md:h-16 pointer-events-none ${fadeClass}`} />
      )}
      <div className={`${spacingClasses[spacing]}`}>
        {container ? (
          <div className={`${maxWidthClasses[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8 ${innerClassName}`}>
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
};

export default Section;
