import { motion } from "framer-motion";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { Resume, socialLinks, type SocialLink } from "../../data/constants";
import { useCategoryFilterNav } from "../../hooks/useCategoryFilterNav";

const socialIconMap: Record<SocialLink["id"], React.ReactNode> = {
  linkedin: <AiFillLinkedin aria-hidden="true" />,
  github: <AiFillGithub aria-hidden="true" />,
};

const Hero = () => {
  const { handleFilterCategory } = useCategoryFilterNav();

  return (
    <section className="relative bg-linear-to-b from-primary1 to-night min-h-[calc(100svh-4rem)] w-full flex items-stretch px-4 sm:px-6 lg:px-8 py-12 lg:py-16 overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-center lg:justify-between gap-12 lg:gap-16">
        {/* Left Column: Name & Title */}
        <motion.div
          className="w-full lg:w-3/5 flex flex-col justify-center lg:justify-end items-start text-ink-on-dark font-bebas z-10 lg:pb-12"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.92] tracking-wide mb-3">
            I&apos;M CARLOS GUZMAN.
          </h1>
          <p className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] text-primary2-light">
            FULL STACK SOFTWARE ENGINEER.
          </p>
          <span
            aria-hidden="true"
            className="w-24 lg:w-40 h-2 bg-ink-on-dark block mt-6"
          />
        </motion.div>

        {/* Right Column: About, Work & Actions */}
        <motion.div
          className="w-full lg:w-2/5 flex flex-col justify-center lg:justify-start items-start text-ink-on-dark z-10 lg:pt-12"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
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
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer"
              >
                Azure DevOps
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => handleFilterCategory(".Net")}
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer"
              >
                .NET
              </button>
              , and{" "}
              <button
                type="button"
                onClick={() => handleFilterCategory("SQL")}
                className="underline decoration-primary2-light hover:text-primary2-light transition-colors cursor-pointer"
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
              className="group font-bebas text-xl tracking-wider text-ink-on-dark hover:text-primary2-light transition-colors"
            >
              DOWNLOAD RESUME
              <span className="w-1/3 group-hover:w-full transition-all duration-300 h-1 bg-primary2 block mt-1" />
            </a>

            <div className="flex gap-5 text-3xl">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="hover:text-primary2-light hover:scale-110 transition-all"
                >
                  {socialIconMap[social.id]}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
