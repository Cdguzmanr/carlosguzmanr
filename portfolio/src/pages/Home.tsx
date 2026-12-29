import Hero from "../components/sections/Hero";
import Skills from "../components/sections/Skills";
import ProjectsSection from "../components/sections/ProjectsSection";

const Home = () => {
  return (
    <>
      <Hero />

      {/* Subtle architectural curve bridging Night Hero into warm-paper Skills */}
      <div className="relative bg-night -mt-px overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-8 sm:h-12 md:h-14 text-surface-canvas fill-current"
        >
          <path d="M0,24 C360,64 1080,-8 1440,32 L1440,56 L0,56 Z" />
        </svg>
      </div>

      <Skills />

      {/* Smooth tonal transition between Canvas Skills and Stone Featured Work */}
      <div className="h-12 sm:h-16 section-fade-canvas-to-stone" aria-hidden="true" />

      <ProjectsSection />
    </>
  );
};

export default Home;