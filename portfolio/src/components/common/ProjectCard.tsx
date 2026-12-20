import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoGameController } from "react-icons/io5";
import { type Project } from "../../types/IProject";
import { slugify } from "../../utils/helpers";
import { useCategoryFilterNav } from "../../hooks/useCategoryFilterNav";
import MediaFrame from "../ui/MediaFrame";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { handleFilterCategory } = useCategoryFilterNav();
  const slug = slugify(project.title);
  const gameLink = project.links?.find((link) => link.type === "game");

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="flex flex-col h-full w-full rounded-xl bg-surface-card text-ink border border-border-subtle shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
    >
      {/* Thumbnail */}
      <Link
        to={`/project/${slug}`}
        className="relative block overflow-hidden group cursor-pointer"
      >
        <MediaFrame
          src={project.images[0]}
          alt={project.title}
          aspect="16/10"
          fit="cover"
          rounded={false}
          loading="lazy"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-primary1/15 group-hover:bg-transparent transition-colors duration-300"
        />
        {project.featured && (
          <span className="absolute top-3 right-3 z-10 bg-primary2-dark text-ink-on-dark text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm">
            Featured
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-col grow p-5 sm:p-6">
        <Link
          to={`/project/${slug}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
        >
          <h3 className="mb-2 text-2xl leading-snug text-primary1 font-bebas tracking-wide hover:text-primary2-dark transition-colors">
            {project.title}
          </h3>
        </Link>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.categories.slice(0, 4).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleFilterCategory(category)}
              className="bg-surface-sand text-ink text-[11px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1 hover:bg-primary2 hover:text-ink-on-dark transition-colors duration-200 cursor-pointer"
            >
              {category}
            </button>
          ))}
        </div>

        <p className="text-ink-muted text-sm leading-relaxed line-clamp-3 mb-5">
          {project.summary}
        </p>

        {/* Actions */}
        <div className="mt-auto pt-2 flex items-center justify-between gap-3">
          <Link
            to={`/project/${slug}`}
            className="flex-1 text-center rounded-lg bg-primary1 py-2.5 px-5 text-xs font-bold uppercase tracking-wider text-ink-on-dark shadow-sm transition-colors duration-200 hover:bg-primary1-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
          >
            Read More
          </Link>

          {gameLink && (
            <a
              href={gameLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={gameLink.label || `Play ${project.title}`}
              title={gameLink.label || "Play Game"}
              className="shrink-0 rounded-full p-2.5 bg-primary2 text-ink-on-dark shadow-sm hover:scale-105 hover:bg-accent1 transition-all duration-200"
            >
              <IoGameController size={20} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
