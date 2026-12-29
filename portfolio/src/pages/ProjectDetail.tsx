import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { IoGameController } from "react-icons/io5";
import { FaGlobe, FaExternalLinkAlt } from "react-icons/fa";
import { projectsData } from "../data/projectsData";
import { slugify } from "../utils/helpers";
import { type ProjectLink } from "../types/IProject";
import ImageCarousel from "../components/common/ImageCarousel";
import Badge from "../components/ui/Badge";
import MarkdownContent from "../components/ui/MarkdownContent";
import YouTubeFacade from "../components/ui/YouTubeFacade";

const getLinkConfig = (link: ProjectLink) => {
  switch (link.type) {
    case "github":
      return {
        icon: <AiFillGithub size={20} aria-hidden="true" />,
        text: link.label || "Source Code",
        style: "bg-ink text-ink-on-dark hover:bg-night",
      };
    case "game":
      return {
        icon: <IoGameController size={20} aria-hidden="true" />,
        text: link.label || "Play Now",
        style: "bg-primary1 text-ink-on-dark hover:bg-primary1-deep",
      };
    case "live":
      return {
        icon: <FaGlobe size={18} aria-hidden="true" />,
        text: link.label || "Visit Site",
        style: "bg-accent1 text-ink-on-dark hover:bg-accent1/90",
      };
    default:
      return {
        icon: <FaExternalLinkAlt size={16} aria-hidden="true" />,
        text: link.label || "Open Link",
        style: "bg-primary2-dark text-ink-on-dark hover:bg-primary2",
      };
  }
};

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => slugify(p.title) === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <section className="min-h-[calc(100svh-4rem)] bg-surface-stone flex items-center justify-center px-4 py-16">
        <div className="bg-surface-card border border-border-subtle rounded-2xl shadow-md p-8 sm:p-10 text-center max-w-md w-full">
          <h1 className="text-4xl font-bebas text-primary1 tracking-wide mb-3">
            Project Not Found
          </h1>
          <p className="text-ink-muted mb-6">
            The project you&apos;re looking for doesn&apos;t exist or may have moved.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary1 text-ink-on-dark font-semibold hover:bg-primary1-deep transition-colors"
          >
            &larr; Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-surface-stone min-h-screen pt-6 sm:pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-ink hover:text-primary2-dark mb-5 font-medium transition-colors"
        >
          &larr; Back to Projects
        </Link>

        <article className="bg-surface-card rounded-2xl shadow-md overflow-hidden border border-border-subtle">
          {/* Header */}
          <header className="p-5 sm:p-8 md:p-10 border-b border-border-subtle">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bebas text-primary1 tracking-wide mb-5 text-center">
              {project.title}
            </h1>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
              {project.categories.map((cat) => (
                <Badge key={cat} variant="primary" size="md">
                  {cat}
                </Badge>
              ))}
            </div>
          </header>

          {/* Media */}
          <div data-reveal="zoom" className="p-5 sm:p-8 md:p-10 bg-surface-card space-y-8 border-b border-border-subtle">
            <ImageCarousel imagesUrl={project.images} title={project.title} />

            {project.video && (
              <YouTubeFacade url={project.video} title={`${project.title} demo video`} />
            )}
          </div>

          {/* Description & Links */}
          <div className="p-5 sm:p-8 md:p-10">
            <MarkdownContent content={project.description} />

            {project.links && project.links.length > 0 && (
              <div data-reveal="up" className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center mt-10 pt-8 border-t border-border-subtle">
                {project.links.map((link, index) => {
                  const config = getLinkConfig(link);

                  return (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full sm:w-auto sm:min-w-[200px] flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg transition-colors shadow-sm font-medium ${config.style}`}
                    >
                      {config.icon}
                      <span>{config.text}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProjectDetail;
