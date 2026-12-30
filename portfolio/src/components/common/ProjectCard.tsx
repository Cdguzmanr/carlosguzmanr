import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { IoGameController } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { type Project } from "../../types/IProject";
import { slugify } from "../../utils/helpers";
import { useCategoryFilterNav } from "../../hooks/useCategoryFilterNav";
import MediaFrame from "../ui/MediaFrame";

interface ProjectCardProps {
  project: Project;
}

const MAX_TILT_DEG = 4.5;

const canTilt = (): boolean => {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { handleFilterCategory } = useCategoryFilterNav();
  const slug = slugify(project.title);
  const gameLink = project.links?.find((link) => link.type === "game");
  const cardRef = useRef<HTMLElement>(null);

  // Subtle GPU-composited 3D perspective tilt on fine-pointer hover
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawThumbX = useMotionValue(0);
  const rawThumbY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 });
  const thumbX = useSpring(rawThumbX, { stiffness: 240, damping: 22 });
  const thumbY = useSpring(rawThumbY, { stiffness: 240, damping: 22 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    rawRotateY.set(px * MAX_TILT_DEG * 2);
    rawRotateX.set(-py * MAX_TILT_DEG * 2);
    rawThumbX.set(px * 6);
    rawThumbY.set(py * 6);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawThumbX.set(0);
    rawThumbY.set(0);
  };

  return (
    <div className="pt-6 h-full [perspective:1100px]">
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative flex flex-col h-full w-full rounded-xl bg-surface-card text-ink border border-border-subtle shadow-md hover:shadow-xl transition-shadow duration-300"
      >
        {/* Elevated / Pop-Out Thumbnail with subtle parallax */}
        <motion.div style={{ x: thumbX, y: thumbY }} className="mx-4 -mt-6">
          <Link
            to={`/project/${slug}`}
            className="relative block overflow-hidden rounded-xl shadow-lg group cursor-pointer bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
          >
            <MediaFrame
              src={project.images[0]}
              alt={project.title}
              aspect="16/10"
              fit="cover"
              rounded={false}
              loading="lazy"
              className="bg-surface-card"
              imgClassName="transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-primary1/15 group-hover:bg-transparent transition-colors duration-300"
            />
            {project.featured && (
              <span className="absolute top-2.5 right-2.5 z-10 bg-primary2-dark text-ink-on-dark text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
                Featured
              </span>
            )}
          </Link>
        </motion.div>

        {/* Body */}
        <div className="flex flex-col grow px-5 sm:px-6 pt-5 pb-2">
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
                onClick={(event) => {
                  event.stopPropagation();
                  handleFilterCategory(category);
                }}
                className="bg-surface-sand text-ink text-[11px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1 hover:bg-primary2-dark hover:text-ink-on-dark transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
              >
                {category}
              </button>
            ))}
          </div>

          <p className="text-ink-muted text-sm leading-relaxed line-clamp-3 mb-4">
            {project.summary}
          </p>
        </div>

        {/* Actions */}
        <div className="px-5 sm:px-6 pb-5 pt-1 mt-auto flex items-center justify-between gap-3">
          <Link
            to={`/project/${slug}`}
            className="group/btn flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-primary1 py-2.5 px-5 text-xs font-bold uppercase tracking-wider text-ink-on-dark shadow-sm transition-colors duration-200 hover:bg-primary1-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
          >
            <span>Read More</span>
            <FaArrowRight
              aria-hidden="true"
              className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-1"
            />
          </Link>

          {gameLink && (
            <a
              href={gameLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={gameLink.label || `Play ${project.title}`}
              title={gameLink.label || "Play Game"}
              className="shrink-0 rounded-full p-2.5 bg-primary2-dark text-ink-on-dark shadow-sm hover:scale-105 hover:bg-accent1 transition-[transform,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
            >
              <IoGameController size={20} aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.article>
    </div>
  );
};

export default ProjectCard;
