import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { FaXmark } from "react-icons/fa6";
import ProjectCard from "../components/common/ProjectCard";
import CategoryButton from "../components/common/CategoryButton";
import { projectsData } from "../data/projectsData";
import { sortProjects } from "../utils/sortProjects";

const QUICK_FILTER_PRIORITY = [
  "React",
  ".Net",
  "C#",
  "API",
  "Python",
  "SQL",
  "Gemini API",
  "DevOps",
  "UI/UX",
  "Hackathon",
];

const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllCategories, setShowAllCategories] = useState(false);

  const selectedCategory = searchParams.get("category") || null;

  const allCategories = useMemo(() => {
    const categoriesSet = new Set<string>();
    projectsData.forEach((p) => p.categories.forEach((c) => categoriesSet.add(c)));
    return Array.from(categoriesSet).sort();
  }, []);

  const quickCategories = useMemo(() => {
    const available = QUICK_FILTER_PRIORITY.filter((cat) => allCategories.includes(cat));
    if (selectedCategory && !available.includes(selectedCategory) && allCategories.includes(selectedCategory)) {
      return [...available, selectedCategory];
    }
    return available;
  }, [allCategories, selectedCategory]);

  const hiddenCategoryCount = Math.max(0, allCategories.length - quickCategories.length);
  const visibleCategories = showAllCategories ? allCategories : quickCategories;
  const hasActiveFilters = Boolean(selectedCategory || searchQuery.trim());

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = projectsData.filter((project) => {
      const matchesCategory = selectedCategory
        ? project.categories.includes(selectedCategory)
        : true;

      const matchesSearch = normalizedQuery
        ? project.title.toLowerCase().includes(normalizedQuery) ||
          project.summary.toLowerCase().includes(normalizedQuery)
        : true;

      return matchesCategory && matchesSearch;
    });
    return sortProjects(filtered);
  }, [selectedCategory, searchQuery]);

  const handleCategoryClick = (cat: string) => {
    if (selectedCategory === cat) {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const handleClearFilters = () => {
    setSearchParams({});
    setSearchQuery("");
  };

  return (
    <section className="pt-10 pb-16 bg-surface-stone min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 data-reveal="left" className="text-4xl md:text-5xl font-bebas text-center text-primary1 tracking-wide mb-8">
          My Projects
        </h1>

        {/* Controls */}
        <div data-reveal="up" className="space-y-4 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-start gap-5">
            {/* Quick-Filter Category Chips */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start" role="group" aria-label="Filter projects by category">
              <CategoryButton
                label="All"
                isSelected={!selectedCategory}
                onClick={() => setSearchParams({})}
              />
              {visibleCategories.map((cat) => (
                <CategoryButton
                  key={cat}
                  label={cat}
                  isSelected={selectedCategory === cat}
                  onClick={() => handleCategoryClick(cat)}
                />
              ))}
              {hiddenCategoryCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllCategories((prev) => !prev)}
                  aria-expanded={showAllCategories}
                  className="px-4 py-2 rounded-full text-sm font-semibold border border-dashed border-border-strong text-primary2-dark hover:border-primary1 hover:text-primary1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-stone"
                >
                  {showAllCategories ? "Show fewer" : `+${hiddenCategoryCount} more`}
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-72 shrink-0">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <input
                id="project-search"
                type="search"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-card border border-border-default text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-primary2 focus:border-transparent transition-shadow"
              />
            </div>
          </div>

          {/* Results Count & Clear All */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle text-sm text-ink-muted">
            <p aria-live="polite">
              Showing{" "}
              <span className="font-bold text-primary1 tabular-nums">
                {filteredProjects.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-ink-strong tabular-nums">
                {projectsData.length}
              </span>{" "}
              projects
              {selectedCategory && (
                <span>
                  {" "}
                  in <span className="font-semibold text-ink-strong">{selectedCategory}</span>
                </span>
              )}
              {searchQuery.trim() && (
                <span>
                  {" "}
                  matching &ldquo;<span className="font-semibold text-ink-strong">{searchQuery.trim()}</span>&rdquo;
                </span>
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-primary2-dark hover:text-primary1 underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
              >
                <FaXmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear all</span>
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div
          data-reveal-ignore
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                      delay: (index % 3) * 0.08,
                    },
                  }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                    y: -10,
                    transition: { duration: 0.2, ease: "easeIn" },
                  }}
                  transition={{
                    layout: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="col-span-full text-center py-20 text-ink"
              >
                <p className="text-xl mb-4">No projects found matching your criteria.</p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-primary2-dark font-semibold underline underline-offset-4 hover:text-primary1 cursor-pointer rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
