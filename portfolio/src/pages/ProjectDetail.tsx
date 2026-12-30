import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { IoGameController } from "react-icons/io5";
import { FaGlobe, FaExternalLinkAlt } from "react-icons/fa";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBriefcase,
  FaBuilding,
  FaCalendar,
  FaCheck,
  FaTrophy,
} from "react-icons/fa6";
import { projectsData } from "../data/projectsData";
import { sortProjects } from "../utils/sortProjects";
import { slugify } from "../utils/helpers";
import { type ProjectLink } from "../types/IProject";
import ImageCarousel from "../components/common/ImageCarousel";
import Badge from "../components/ui/Badge";
import MarkdownContent from "../components/ui/MarkdownContent";
import YouTubeFacade from "../components/ui/YouTubeFacade";

const formatProjectDate = (ym: string): string => {
  const [year, month] = ym.split("-");
  if (!year || !month) return ym;
  const date = new Date(Number(year), Number(month) - 1, 1);
  if (Number.isNaN(date.getTime())) return ym;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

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
        style: "bg-primary2-dark text-ink-on-dark hover:bg-primary2-deep",
      };
  }
};

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const orderedProjects = useMemo(() => sortProjects(projectsData), []);
  const currentIndex = orderedProjects.findIndex((p) => slugify(p.title) === slug);
  const project = currentIndex >= 0 ? orderedProjects[currentIndex] : undefined;
  const prevProject = currentIndex > 0 ? orderedProjects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < orderedProjects.length - 1
      ? orderedProjects[currentIndex + 1]
      : undefined;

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
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary1 text-ink-on-dark font-semibold hover:bg-primary1-deep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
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
          className="inline-flex items-center gap-1.5 text-ink hover:text-primary2-dark mb-5 font-medium transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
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

          {/* At-a-Glance Metadata Bar */}
          <div className="bg-primary1-soft/45 border-b border-border-subtle px-5 sm:px-8 md:px-10 py-5">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <FaBriefcase aria-hidden="true" className="w-4 h-4 text-primary2-dark mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Role
                  </dt>
                  <dd className="font-semibold text-ink-strong mt-0.5">
                    {project.role || "Developer"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <FaBuilding aria-hidden="true" className="w-4 h-4 text-primary2-dark mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Organization
                  </dt>
                  <dd className="font-semibold text-ink-strong mt-0.5">
                    {project.organization || "Independent / Coursework"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <FaCalendar aria-hidden="true" className="w-4 h-4 text-primary2-dark mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Timeline
                  </dt>
                  <dd className="font-semibold text-ink-strong mt-0.5 tabular-nums">
                    {project.timeline || formatProjectDate(project.date)}
                  </dd>
                </div>
              </div>
            </dl>

            {(project.awards?.length || project.impactMetrics?.length) && (
              <div className="mt-4 pt-4 border-t border-border-subtle flex flex-col gap-3">
                {project.awards && project.awards.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.awards.map((award) => (
                      <Badge key={award} variant="secondary" size="md">
                        <FaTrophy aria-hidden="true" className="w-3.5 h-3.5" />
                        <span>{award}</span>
                      </Badge>
                    ))}
                  </div>
                )}

                {project.impactMetrics && project.impactMetrics.length > 0 && (
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-ink">
                    {project.impactMetrics.map((metric) => (
                      <li key={metric} className="inline-flex items-center gap-1.5 font-medium">
                        <FaCheck aria-hidden="true" className="w-3.5 h-3.5 text-primary1 shrink-0" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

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
                      className={`w-full sm:w-auto sm:min-w-[200px] flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg transition-colors shadow-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2 ${config.style}`}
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

        {/* Prev / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevProject ? (
              <Link
                to={`/project/${slugify(prevProject.title)}`}
                className="group flex items-center gap-3 rounded-xl bg-surface-card border border-border-subtle px-5 py-4 shadow-xs hover:border-primary2 hover:shadow-md transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
              >
                <FaArrowLeft
                  aria-hidden="true"
                  className="w-4 h-4 text-primary2-dark shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                />
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Previous Project
                  </span>
                  <span className="block font-bebas text-xl text-primary1 tracking-wide truncate group-hover:text-primary2-dark transition-colors">
                    {prevProject.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}

            {nextProject && (
              <Link
                to={`/project/${slugify(nextProject.title)}`}
                className="group flex items-center justify-end gap-3 text-right rounded-xl bg-surface-card border border-border-subtle px-5 py-4 shadow-xs hover:border-primary2 hover:shadow-md transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Next Project
                  </span>
                  <span className="block font-bebas text-xl text-primary1 tracking-wide truncate group-hover:text-primary2-dark transition-colors">
                    {nextProject.title}
                  </span>
                </div>
                <FaArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 text-primary2-dark shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
