import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projectsData } from "../../data/projectsData";
import FeaturedProjectsCarousel from "../common/FeaturedProjectsCarousel";
import RoundLink from "../common/RoundLink";

const ProjectsSection: React.FC = () => {
  const featuredProjects = projectsData.filter((project) => project.featured);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const accentLeftY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const accentRightY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const accentRotate = useTransform(scrollYProgress, [0, 1], [-12, 22]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-reveal-ignore
      className="relative py-16 sm:py-20 lg:py-24 bg-surface-canvas bg-paper-dots text-ink overflow-x-clip"
    >
      {/* Subtle scroll-linked parallax shapes */}
      <motion.div
        aria-hidden="true"
        style={{ y: accentLeftY }}
        className="pointer-events-none absolute top-16 -left-24 w-72 h-72 rounded-full bg-primary1/6 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: accentRightY, rotate: accentRotate }}
        className="pointer-events-none hidden lg:block absolute top-12 right-[6%] w-24 h-24 rounded-2xl border border-primary2/25"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: accentRightY }}
        className="pointer-events-none absolute bottom-12 -right-20 w-64 h-64 rounded-full bg-primary2/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="font-bebas text-4xl sm:text-5xl text-primary1 tracking-wide mb-3">
            Featured Work
          </h2>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto">
            Selected production systems, hackathon winners, and full-stack applications.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <FeaturedProjectsCarousel projects={featuredProjects} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="text-center mt-10 sm:mt-12"
        >
          <p className="text-ink text-lg sm:text-xl mb-6">
            Like what you see? Explore all my projects and discover more of my work.
          </p>
          <RoundLink name="See All Projects" to="/projects" className="inline-block px-6 py-2.5" />
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
