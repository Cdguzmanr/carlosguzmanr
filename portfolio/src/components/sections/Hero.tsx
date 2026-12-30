import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { FaChevronDown } from "react-icons/fa6";
import { Resume, socialLinks, type SocialLink } from "../../data/constants";
import { useCategoryFilterNav } from "../../hooks/useCategoryFilterNav";

const socialIconMap: Record<SocialLink["id"], React.ReactNode> = {
  linkedin: <AiFillLinkedin aria-hidden="true" />,
  github: <AiFillGithub aria-hidden="true" />,
};

const Hero = () => {
  const { handleFilterCategory } = useCategoryFilterNav();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax across Hero layers
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const heroFade = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleExploreClick = () => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      data-reveal-ignore
      className="relative bg-linear-to-b from-primary1 via-primary1-deep to-night min-h-[calc(100svh-4rem)] w-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:py-16 overflow-hidden"
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_88%)]"
      />

      {/* Ambient parallax geometric accents */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbTopY }}
        className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary2/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbBottomY }}
        className="pointer-events-none absolute bottom-10 -left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-primary1-mid/35 blur-3xl"
      />

      {/* Floating architectural wireframe shapes */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbTopY, rotate: ringRotate }}
        className="pointer-events-none hidden lg:block absolute top-14 right-[10%] w-40 h-40 rounded-full border border-dashed border-primary2-light/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-[22%] left-[7%] w-16 h-16 border border-ink-on-dark/15 rounded-lg animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-[22%] right-[14%] w-10 h-10 border border-primary2-light/30 rotate-45 animate-float-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex items-center justify-center absolute top-[54%] left-[44%] w-24 h-24 rounded-full border border-ink-on-dark/10 animate-float-slow"
      >
        <span className="w-2 h-2 rounded-full bg-primary2-light/50" />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: heroFade }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-center lg:justify-between gap-12 lg:gap-16 my-auto"
      >
        {/* Left Column: Name & Title */}
        <motion.div
          style={{ y: leftColY }}
          className="w-full lg:w-3/5 flex flex-col justify-center lg:justify-end items-start text-ink-on-dark font-bebas lg:pb-12"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary2-light mb-4 px-3 py-1 rounded-full bg-ink-on-dark/5 border border-primary2-light/30 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary2-light animate-pulse" aria-hidden="true" />
            Green Bay, WI
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.92] tracking-wide mb-3">
            I&apos;M CARLOS GUZMAN.
          </h1>
          <p className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] text-primary2-light">
            FULL STACK SOFTWARE ENGINEER.
          </p>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 lg:w-40 h-2 bg-linear-to-r from-ink-on-dark to-primary2-light block mt-6 origin-left"
          />
        </motion.div>

        {/* Right Column: About, Work & Actions */}
        <motion.div
          style={{ y: rightColY }}
          className="w-full lg:w-2/5 flex flex-col justify-center lg:justify-start items-start text-ink-on-dark lg:pt-12"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div className="mb-8 sm:mb-10">
            <h2 className="font-bebas text-2xl md:text-3xl mb-3 tracking-wide text-primary2-light">
              ABOUT ME
            </h2>
            <p className="text-base md:text-lg font-caviardreams leading-relaxed text-ink-on-dark/90">
              I&apos;m a software developer and computer science student originally from Costa
              Rica, now living in Green Bay, Wisconsin. I&apos;m curious by nature, always learning
              something new. Lately I&apos;ve been diving into machine learning and computer vision
              as part of my CS degree with an emphasis in Artificial Intelligence.
            </p>
          </div>

          <div>
            <h2 className="font-bebas text-2xl md:text-3xl mb-3 tracking-wide text-primary2-light">
              MY WORK
            </h2>
            <p className="text-base md:text-lg font-caviardreams leading-relaxed text-ink-on-dark/90">
              My work centers on the Microsoft Development Stack including{" "}
              <button
                type="button"
                onClick={() => handleFilterCategory("DevOps")}
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light"
              >
                Azure DevOps
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => handleFilterCategory(".Net")}
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light"
              >
                .NET
              </button>
              , and{" "}
              <button
                type="button"
                onClick={() => handleFilterCategory("SQL")}
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light"
              >
                SQL Server
              </button>
              , across both front-end and back-end. I also have experience in UX design, public
              speaking, and consulting.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center w-full">
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group font-bebas text-xl tracking-wider text-ink-on-dark hover:text-primary2-light transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light"
            >
              DOWNLOAD RESUME
              <span
                aria-hidden="true"
                className="w-full h-1 bg-primary2 block mt-1 origin-left scale-x-[0.33] group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300"
              />
            </a>

            <div className="flex gap-5 text-3xl">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="hover:text-primary2-light hover:scale-110 transition-transform duration-200 rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light"
                >
                  {socialIconMap[social.id]}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle scroll-down exploration cue */}
      <motion.button
        type="button"
        onClick={handleExploreClick}
        style={{ opacity: scrollCueOpacity }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        aria-label="Scroll to skills"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-ink-on-dark/70 hover:text-primary2-light transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-full px-3 py-1"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default Hero;
