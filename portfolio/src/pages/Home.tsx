import Hero from "../components/sections/Hero";
import HighlightsStrip from "../components/sections/HighlightsStrip";
import ProjectsSection from "../components/sections/ProjectsSection";
import ExperienceSnapshot from "../components/sections/ExperienceSnapshot";
import Skills from "../components/sections/Skills";

const Home = () => {
  return (
    <>
      <Hero />

      {/* Subtle architectural curve bridging Night Hero into warm-sand Highlights */}
      <div className="relative bg-night -mt-px overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-8 sm:h-12 md:h-14 text-surface-sand fill-current"
        >
          <path d="M0,24 C360,64 1080,-8 1440,32 L1440,56 L0,56 Z" />
        </svg>
      </div>

      <HighlightsStrip />

      {/* Smooth tonal transition: Sand → Canvas */}
      <div className="h-10 sm:h-14 section-fade-sand-to-canvas" aria-hidden="true" />

      <ProjectsSection />

      {/* Smooth tonal transition: Canvas → Paper */}
      <div className="h-10 sm:h-14 section-fade-canvas-to-paper" aria-hidden="true" />

      <ExperienceSnapshot />

      {/* Smooth tonal transition: Paper → Stone */}
      <div className="h-10 sm:h-14 section-fade-paper-to-stone" aria-hidden="true" />

      <Skills />
    </>
  );
};

export default Home;
