import { useEffect } from "react";

const REVEAL_TARGETS = [
  "[data-reveal]",
  "[data-reveal-group] > *",
  "footer .grid > div",
  "article > header",
  ".markdown > p",
  ".markdown > h1",
  ".markdown > h2",
  ".markdown > h3",
  ".markdown > h4",
  ".markdown > ul",
  ".markdown > ol",
  ".markdown > blockquote",
].join(", ");

const STAGGER_STEP_MS = 70;
const MAX_STAGGER_INDEX = 6;

const getSiblingIndex = (el: HTMLElement): number => {
  const parent = el.parentElement;
  if (!parent) return 0;
  let index = 0;
  let prev = el.previousElementSibling;
  while (prev) {
    if (prev.hasAttribute("data-reveal-bound")) {
      index += 1;
    }
    prev = prev.previousElementSibling;
  }
  return Math.min(index, MAX_STAGGER_INDEX);
};

/**
 * Global scroll-entrance observer powered by a single IntersectionObserver
 * and a lightweight MutationObserver (so lazy-loaded routes are picked up
 * automatically without wrapping every element in Framer Motion).
 *
 * Opt out any subtree that manages its own motion or contains sticky layouts
 * by adding `data-reveal-ignore`. Customize direction with `data-reveal="left" | "right" | "up" | "zoom"`.
 */
export const useScrollReveal = (): void => {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.getElementById("root") ?? document.body;
    const revealTimers = new Set<number>();
    const pendingElements = new Set<HTMLElement>();

    const revealElement = (el: HTMLElement) => {
      pendingElements.delete(el);
      if (el.classList.contains("reveal-visible")) return;
      el.classList.add("reveal-visible");
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el instanceof HTMLElement) {
            revealElement(el);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -16px 0px",
      }
    );

    // Safety net: ensure elements sitting at the very bottom (e.g. Footer) always reveal
    const revealIfAtBottom = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (!atBottom) return;

      pendingElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 64) {
          revealElement(el);
        }
      });
    };

    const registerElements = () => {
      const candidates = root.querySelectorAll<HTMLElement>(REVEAL_TARGETS);

      candidates.forEach((el) => {
        if (el.hasAttribute("data-reveal-bound")) return;
        if (el.closest("[data-reveal-ignore]")) return;
        // Skip nested targets so opacity fades never stack/multiply
        if (el.parentElement?.closest("[data-reveal-bound]")) return;

        el.setAttribute("data-reveal-bound", "true");
        const delayMs = getSiblingIndex(el) * STAGGER_STEP_MS;
        el.style.setProperty("--reveal-delay", `${delayMs}ms`);
        el.classList.add("reveal-item");

        const rect = el.getBoundingClientRect();
        const isInitiallyInView = rect.top < window.innerHeight - 16 && rect.bottom > 0;
        const isAboveViewport = rect.bottom <= 0;

        if (isAboveViewport) {
          el.classList.add("reveal-visible");
        } else if (isInitiallyInView) {
          pendingElements.add(el);
          const timerId = window.setTimeout(() => {
            revealTimers.delete(timerId);
            revealElement(el);
          }, 40);
          revealTimers.add(timerId);
        } else {
          pendingElements.add(el);
          observer.observe(el);
        }
      });
    };

    let rafId: number | null = null;
    const scheduleScan = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        registerElements();
        revealIfAtBottom();
      });
    };

    registerElements();
    revealIfAtBottom();

    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(root, { childList: true, subtree: true });
    window.addEventListener("scroll", revealIfAtBottom, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      revealTimers.forEach((id) => window.clearTimeout(id));
      revealTimers.clear();
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", revealIfAtBottom);

      // Reset unrevealed items so React 19 StrictMode remounts cleanly re-observe them
      pendingElements.forEach((el) => {
        el.removeAttribute("data-reveal-bound");
        el.classList.remove("reveal-item");
        el.style.removeProperty("--reveal-delay");
      });
      pendingElements.clear();
    };
  }, []);
};
