import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useEmblaControls } from "../../hooks/useEmblaControls";
import MediaFrame, { type MediaAspect } from "../ui/MediaFrame";

interface ImageCarouselProps {
  imagesUrl: string[];
  title?: string;
  aspect?: MediaAspect;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({
  imagesUrl,
  title = "Project gallery",
  aspect = "16/10",
}) => {
  const hasMultiple = imagesUrl.length > 1;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: hasMultiple, align: "center" },
    hasMultiple ? [Autoplay({ delay: 6000, stopOnInteraction: true })] : []
  );

  const { selectedIndex, scrollSnaps, scrollPrev, scrollNext, scrollTo } =
    useEmblaControls(emblaApi);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  };

  if (!imagesUrl || imagesUrl.length === 0) return null;

  return (
    <div
      className="relative w-full mx-auto group"
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      onKeyDown={handleKeyDown}
    >
      <div
        className="overflow-hidden rounded-xl shadow-md border border-border-subtle bg-surface-card"
        ref={emblaRef}
      >
        <div className="flex touch-pan-y items-center">
          {imagesUrl.map((url, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0">
              <MediaFrame
                src={url}
                alt={`${title} — slide ${index + 1}`}
                aspect={aspect}
                fit="contain"
                rounded={false}
                loading={index === 0 ? "eager" : "lazy"}
                className="bg-surface-card"
              />
            </div>
          ))}
        </div>
      </div>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-surface-card/95 hover:bg-surface-card border border-border-subtle text-primary1 shadow-md backdrop-blur-sm transition-opacity duration-200 cursor-pointer opacity-90 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
            aria-label="Previous slide"
          >
            <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-surface-card/95 hover:bg-surface-card border border-border-subtle text-primary1 shadow-md backdrop-blur-sm transition-opacity duration-200 cursor-pointer opacity-90 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
            aria-label="Next slide"
          >
            <FaChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-night/45 backdrop-blur-xs"
            role="tablist"
            aria-label="Slide pagination"
          >
            {scrollSnaps.map((_, index) => {
              const isActive = index === selectedIndex;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 ${
                    isActive
                      ? "bg-surface-card w-6"
                      : "bg-surface-card/60 hover:bg-surface-card w-2.5"
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;
