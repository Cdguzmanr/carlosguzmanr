import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import ProjectCard from "../components/common/ProjectCard";
import CategoryButton from "../components/common/CategoryButton";
import { projectsData } from "../data/projectsData";
import { sortProjects } from "../utils/sortProjects";

const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  const selectedCategory = searchParams.get("category") || null;

  const allCategories = useMemo(() => {
    const categoriesSet = new Set<string>();
    projectsData.forEach((p) => p.categories.forEach((c) => categoriesSet.add(c)));
    return Array.from(categoriesSet).sort();
  }, []);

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
        <div data-reveal="up" className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6 mb-10">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            <CategoryButton
              label="All"
              isSelected={!selectedCategory}
              onClick={() => setSearchParams({})}
            />
            {allCategories.map((cat) => (
              <CategoryButton
                key={cat}
                label={cat}
                isSelected={selectedCategory === cat}
                onClick={() => handleCategoryClick(cat)}
              />
            ))}
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 shrink-0">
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
                  className="text-primary2-dark font-semibold underline underline-offset-4 hover:text-primary1 cursor-pointer"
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
