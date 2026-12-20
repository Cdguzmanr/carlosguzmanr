import { useCallback, useEffect, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";

export interface UseEmblaControlsResult {
  selectedIndex: number;
  scrollSnaps: number[];
  canScrollPrev: boolean;
  canScrollNext: boolean;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
}

export const useEmblaControls = (
  emblaApi: EmblaCarouselType | undefined
): UseEmblaControlsResult => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const onReInit = useCallback(
    (api: EmblaCarouselType) => {
      setScrollSnaps(api.scrollSnapList());
      onSelect(api);
    },
    [onSelect]
  );

  useEffect(() => {
    if (!emblaApi) return;

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        onReInit(emblaApi);
      }
    });

    emblaApi.on("reInit", onReInit);
    emblaApi.on("select", onSelect);

    return () => {
      cancelled = true;
      emblaApi.off("reInit", onReInit);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onReInit, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  return {
    selectedIndex,
    scrollSnaps,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
    scrollTo,
  };
};
