import React from "react";
import { projectsData } from "../../data/projectsData";
import { sortProjects } from "../../utils/sortProjects";
import ProjectCard from "../common/ProjectCard";
import RoundLink from "../common/RoundLink";
import Section from "../ui/Section";

const ProjectsSection: React.FC = () => {
  const featuredProjects = sortProjects(
    projectsData.filter((project) => project.featured)
  ).slice(0, 6);

  return (
    <Section id="projects" surface="stone" spacing="default" maxWidth="6xl">
      <div className="text-center mb-10">
        <h2 className="font-bebas text-4xl sm:text-5xl text-primary1 tracking-wide mb-3">
          Featured Work
        </h2>
        <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto">
          Selected production systems, hackathon winners, and full-stack applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-ink text-lg sm:text-xl mb-6">
          Like what you see? Explore all my projects and discover more of my work.
        </p>
        <RoundLink name="See All Projects" to="/projects" className="inline-block px-6 py-2.5" />
      </div>
    </Section>
  );
};

export default ProjectsSection;
