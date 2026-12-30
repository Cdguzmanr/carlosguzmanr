import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaBookReader } from "react-icons/fa";
import { blogsData } from "../../data/blogsData";
import ImageCarousel from "../common/ImageCarousel";
import MarkdownContent from "../ui/MarkdownContent";

const getHostname = (rawUrl: string): string => {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return rawUrl;
  }
};

const BlogSection: React.FC = () => {
  const visibleBlogs = useMemo(
    () => blogsData.filter((blog) => blog.display),
    []
  );
  const [activeBlogId, setActiveBlogId] = useState<number>(visibleBlogs[0]?.id ?? 0);

  const sectionRefs = useRef<Map<number, HTMLElement>>(new Map());

  useEffect(() => {
    if (visibleBlogs.length === 0) return;

    const elementToId = new Map<Element, number>();
    const intersectingIds = new Set<number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = elementToId.get(entry.target);
          if (id === undefined) continue;

          if (entry.isIntersecting) {
            intersectingIds.add(id);
          } else {
            intersectingIds.delete(id);
          }
        }

        const firstVisible = visibleBlogs.find((blog) => intersectingIds.has(blog.id));
        if (firstVisible) {
          setActiveBlogId(firstVisible.id);
        }
      },
      {
        rootMargin: "-96px 0px -55% 0px",
        threshold: 0,
      }
    );

    visibleBlogs.forEach((blog) => {
      const element = sectionRefs.current.get(blog.id);
      if (element) {
        elementToId.set(element, blog.id);
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [visibleBlogs]);

  const scrollToBlog = (id: number) => {
    setActiveBlogId(id);
    const element = sectionRefs.current.get(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="pb-20 bg-surface-stone text-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Navigation (stacked until lg:) */}
        <aside data-reveal-ignore className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24">
          <div className="bg-surface-card rounded-xl shadow-sm border border-border-subtle overflow-hidden">
            <div className="px-5 py-4 border-b border-border-subtle bg-primary1/5">
              <p className="font-bebas text-xl text-primary1 tracking-wide">Story List</p>
            </div>

            <nav aria-label="Story list" className="max-h-[60vh] overflow-y-auto">
              <ul>
                {visibleBlogs.map((blog) => {
                  const isActive = activeBlogId === blog.id;
                  return (
                    <li key={blog.id}>
                      <button
                        type="button"
                        onClick={() => scrollToBlog(blog.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`w-full text-left px-5 py-3 transition-colors duration-200 flex items-center gap-3 text-sm font-medium border-l-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-inset ${
                          isActive
                            ? "bg-primary1-soft text-primary1 border-primary1"
                            : "text-ink border-transparent hover:bg-primary1-soft/40 hover:text-primary1"
                        }`}
                      >
                        <FaBookReader
                          aria-hidden="true"
                          className={`shrink-0 ${
                            isActive ? "text-primary1" : "text-ink-muted"
                          }`}
                        />
                        <span className="line-clamp-1">{blog.short}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Stories Content */}
        <div className="flex-1 min-w-0 w-full">
          <div className="bg-surface-card rounded-xl shadow-sm border border-border-subtle overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-border-subtle bg-primary1/5">
              <h2 className="text-2xl font-bebas text-center text-primary1 tracking-wide">
                My Stories
              </h2>
            </div>

            <div className="p-5 sm:p-8 space-y-12">
              {visibleBlogs.map((blog, index) => (
                <article
                  key={blog.id}
                  ref={(el) => {
                    if (el) {
                      sectionRefs.current.set(blog.id, el);
                    } else {
                      sectionRefs.current.delete(blog.id);
                    }
                  }}
                  className={`scroll-mt-28 ${
                    index !== visibleBlogs.length - 1
                      ? "border-b border-border-subtle pb-12"
                      : ""
                  }`}
                >
                  <h3 data-reveal="left" className="text-2xl font-bold text-primary1 mb-6">{blog.title}</h3>

                  {blog.images && blog.images.length > 0 && (
                    <div data-reveal="zoom" className="mb-8">
                      <ImageCarousel imagesUrl={blog.images} title={blog.title} />
                    </div>
                  )}

                  <MarkdownContent content={blog.body} />

                  {blog.links && blog.links.length > 0 && (
                    <div data-reveal="up" className="mt-8 bg-surface-stone/35 rounded-lg p-4 border border-border-subtle">
                      <h4 className="font-bebas text-lg text-ink-strong tracking-wide mb-3">
                        Related Links
                      </h4>
                      <div className="grid gap-3">
                        {blog.links.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-3 bg-surface-card rounded-md border border-border-subtle hover:border-primary2 hover:shadow-sm transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
                          >
                            {link.image && (
                              <img
                                src={link.image}
                                alt={link.title}
                                loading="lazy"
                                className="w-16 h-12 shrink-0 object-contain rounded border border-border-subtle bg-surface-card"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="font-bold text-sm text-primary1 group-hover:text-primary2-dark transition-colors wrap-break-word">
                                {link.title}
                              </p>
                              <p className="text-xs text-ink-muted truncate">
                                {getHostname(link.url)}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          <p className="text-center mt-10 text-ink-muted text-sm italic">
            I&apos;m just getting started — more stories about my awards, international events, and
            life-changing experiences are coming soon. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
