import React, { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useEmblaControls } from "../../hooks/useEmblaControls";
import ProjectCard from "./ProjectCard";
import { type Project } from "../../types/IProject";
import { sortProjects } from "../../utils/sortProjects";

interface FeaturedProjectsCarouselProps {
  projects: Project[];
}

const usePrefersReducedMotion = (): boolean => {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReduced;
};

const FeaturedProjectsCarousel: React.FC<FeaturedProjectsCarouselProps> = ({
  projects,
}) => {
  const sortedProjects = sortProjects(projects);
  const prefersReducedMotion = usePrefersReducedMotion();
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: sortedProjects.length > 3,
      align: "start",
      slidesToScroll: 1,
      duration: 28,
    },
    prefersReducedMotion
      ? []
      : [
          Autoplay({
            delay: 6500,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
        ]
  );

  const { selectedIndex, scrollSnaps, scrollPrev, scrollNext, scrollTo } =
    useEmblaControls(emblaApi);

  // Drive a smooth, GPU-composited progress indicator directly on scroll without React re-renders
  const updateProgress = useCallback(() => {
    if (!emblaApi || !progressBarRef.current) return;
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
    const total = Math.max(1, emblaApi.scrollSnapList().length);
    const thumbWidthPercent = 100 / total;
    const maxOffset = total - 1;
    progressBarRef.current.style.width = `${thumbWidthPercent}%`;
    progressBarRef.current.style.transform = `translate3d(${progress * maxOffset * 100}%, 0, 0)`;
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateProgress();
    emblaApi.on("scroll", updateProgress);
    emblaApi.on("reInit", updateProgress);
    emblaApi.on("select", updateProgress);
    return () => {
      emblaApi.off("scroll", updateProgress);
      emblaApi.off("reInit", updateProgress);
      emblaApi.off("select", updateProgress);
    };
  }, [emblaApi, updateProgress]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  };

  if (sortedProjects.length === 0) return null;

  const formattedCurrent = String(selectedIndex + 1).padStart(2, "0");
  const formattedTotal = String(scrollSnaps.length || sortedProjects.length).padStart(2, "0");

  return (
    <div
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={handleKeyDown}
    >
      {/* Track Wrapper with desktop side arrow clearance */}
      <div className="relative md:px-14">
        {/* Desktop Floating Prev Arrow */}
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous project"
          className="group hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-border-default text-primary1 shadow-md hover:bg-primary1 hover:text-ink-on-dark hover:border-primary1 hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform,box-shadow] duration-200 absolute left-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
        >
          <FaChevronLeft
            className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        {/* Embla Viewport — extra top/bottom padding preserves pop-out thumbnail & hover lift shadow */}
        <div
          ref={emblaRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          <div className="flex touch-pan-y -ml-5 sm:-ml-6 pt-8 pb-6 items-stretch">
            {sortedProjects.map((project) => (
              <div
                key={project.id}
                className="flex-[0_0_88%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0 pl-5 sm:pl-6"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Floating Next Arrow */}
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next project"
          className="group hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-surface-card border border-border-default text-primary1 shadow-md hover:bg-primary1 hover:text-ink-on-dark hover:border-primary1 hover:scale-105 active:scale-95 transition-[background-color,color,border-color,transform,box-shadow] duration-200 absolute right-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
        >
          <FaChevronRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Bottom Controls: Smooth Scroll Progress Bar + Dots + Counter + Mobile Arrows */}
      <div className="mt-4 md:px-14 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Mobile Prev/Next + Counter */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous project"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-border-default text-primary1 shadow-xs active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
            >
              <FaChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next project"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-border-default text-primary1 shadow-xs active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
            >
              <FaChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <span
            className="text-sm font-semibold tabular-nums text-ink-muted tracking-wider"
            aria-live="polite"
          >
            <span className="text-primary1">{formattedCurrent}</span>
            <span className="mx-1 text-ink-muted" aria-hidden="true">/</span>
            {formattedTotal}
          </span>
        </div>

        {/* Continuous Scroll Progress Track */}
        <div
          aria-hidden="true"
          className="hidden sm:block flex-1 max-w-xs h-1 rounded-full bg-border-subtle overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full rounded-full bg-primary1 will-change-transform"
          />
        </div>

        {/* Interactive Pagination Dots */}
        <div
          className="flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Featured projects pagination"
        >
          {scrollSnaps.map((_, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => scrollTo(index)}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-1 ${
                  isActive
                    ? "w-7 bg-primary1"
                    : "w-2.5 bg-border-default hover:bg-primary2"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectsCarousel;
