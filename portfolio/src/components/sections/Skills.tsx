import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { VscAzureDevops, VscAzure } from "react-icons/vsc";
import { TbBrandCSharp } from "react-icons/tb";
import { DiVisualstudio, DiMsqlServer } from "react-icons/di";
import { BiLogoVisualStudio } from "react-icons/bi";

import {
  SiCplusplus,
  SiJavascript,
  SiPhp,
  SiAndroidstudio,
  SiTailwindcss,
  SiTypescript,
  SiDotnet,
  SiJquery,
} from "react-icons/si";
import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaBitbucket,
  FaNodeJs,
  FaReact,
  FaUnity,
} from "react-icons/fa6";

type ExperienceFilter = "all" | "professional" | "educational";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
  star?: boolean;
}

interface SkillGroupData {
  category: string;
  skills: SkillItem[];
}

interface SkillGroupProps {
  group: SkillGroupData;
  groupIndex: number;
  filter: ExperienceFilter;
}

const SkillGroup: React.FC<SkillGroupProps> = ({ group, groupIndex, filter }) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const inView = useInView(groupRef, { once: true, amount: "some" });

  return (
    <motion.div
      ref={groupRef}
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: groupIndex * 0.08 }}
    >
      <div className="flex items-baseline justify-between border-b-2 border-primary1/80 pb-1">
        <h3 className="font-bebas text-2xl text-ink-strong tracking-wide">
          {group.category}
        </h3>
        <span className="text-xs font-semibold tabular-nums text-ink-muted">
          {group.skills.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-3 sm:gap-3.5 mt-3 text-ink-on-dark">
        {group.skills.map((skill, skillIndex) => {
          const isProfessional = Boolean(skill.star);
          const isDimmed =
            (filter === "professional" && !isProfessional) ||
            (filter === "educational" && isProfessional);

          const shineStyle = isProfessional
            ? ({
                "--shine-delay": `${((groupIndex * 5 + skillIndex) % 7) * 0.55}s`,
              } as React.CSSProperties)
            : undefined;

          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24, scale: 0.86 }}
              animate={
                inView
                  ? {
                      opacity: isDimmed ? 0.26 : 1,
                      y: 0,
                      scale: isDimmed ? 0.94 : 1,
                    }
                  : { opacity: 0, y: 24, scale: 0.86 }
              }
              whileHover={
                isDimmed
                  ? undefined
                  : {
                      y: -4,
                      scale: 1.07,
                      rotate: skillIndex % 2 === 0 ? -1.5 : 1.5,
                    }
              }
              transition={{
                opacity: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                y: { type: "spring", stiffness: 360, damping: 22 },
                rotate: { type: "spring", stiffness: 380, damping: 20 },
              }}
              style={shineStyle}
              className={`inline-flex flex-col items-center justify-center gap-1.5 min-w-[78px] sm:min-w-[84px] px-3.5 py-2.5 rounded-lg shadow-sm hover:shadow-lg ${
                isProfessional ? "premium-card bg-primary1" : "bg-primary2"
              }`}
            >
              <div aria-hidden="true" className="text-2xl sm:text-[1.85rem] relative z-10">
                {skill.icon}
              </div>
              <span className="text-xs font-medium text-center whitespace-nowrap relative z-10">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [filter, setFilter] = useState<ExperienceFilter>("all");

  const toggleFilter = (target: Exclude<ExperienceFilter, "all">) => {
    setFilter((prev) => (prev === target ? "all" : target));
  };

  const skillsData: SkillGroupData[] = [
    {
      category: "Languages",
      skills: [
        { name: "C Sharp", icon: <TbBrandCSharp />, star: true },
        { name: "HTML5", icon: <FaHtml5 />, star: true },
        { name: "CSS3", icon: <FaCss3Alt />, star: true },
        { name: "JavaScript", icon: <SiJavascript />, star: true },
        { name: "TypeScript", icon: <SiTypescript />, star: true },
        { name: "C++", icon: <SiCplusplus /> },
        { name: "Java", icon: <FaJava /> },
        { name: "Python", icon: <FaPython /> },
        { name: "PHP", icon: <SiPhp /> },
      ],
    },
    {
      category: "Frameworks & Libraries",
      skills: [
        { name: ".Net Core", icon: <SiDotnet />, star: true },
        { name: "jQuery", icon: <SiJquery />, star: true },
        { name: "React", icon: <FaReact />, star: true },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        { name: "Unity", icon: <FaUnity /> },
      ],
    },
    {
      category: "Tools",
      skills: [
        { name: "Azure DevOps", icon: <VscAzureDevops />, star: true },
        { name: "Git", icon: <FaGitAlt />, star: true },
        { name: "Visual Studio", icon: <DiVisualstudio />, star: true },
        { name: "VS Code", icon: <BiLogoVisualStudio />, star: true },
        { name: "GitHub", icon: <FaGithub />, star: true },
        { name: "Bitbucket", icon: <FaBitbucket /> },
        { name: "Android Studio", icon: <SiAndroidstudio /> },
      ],
    },
    {
      category: "Platforms",
      skills: [
        { name: "SQL Server", icon: <DiMsqlServer />, star: true },
        { name: "Microsoft Azure", icon: <VscAzure />, star: true },
      ],
    },
  ];

  return (
    <section
      data-reveal-ignore
      className="relative py-12 sm:py-16 bg-surface-canvas bg-paper-dots overflow-x-clip"
      id="skills"
    >
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-8%] w-72 h-72 rounded-full bg-primary2/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] w-64 h-64 rounded-full bg-primary1/6 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          <h2 className="font-bebas text-4xl sm:text-5xl text-primary1 tracking-wide mb-2">
            Skills
          </h2>
          <p className="text-ink-muted text-sm sm:text-base">
            Click a legend badge below to spotlight experience type.
          </p>
        </motion.div>

        {/* Interactive Legend Filter */}
        <div
          className="flex flex-wrap justify-center items-center gap-3 sm:gap-5 mb-8"
          role="group"
          aria-label="Filter skills by experience"
        >
          <button
            type="button"
            onClick={() => toggleFilter("professional")}
            aria-pressed={filter === "professional"}
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 ${
              filter === "professional"
                ? "bg-primary1-soft border-primary1 shadow-sm scale-[1.03]"
                : "bg-surface-card/85 border-border-subtle hover:border-primary1/50"
            }`}
          >
            <span
              aria-hidden="true"
              className="w-4 h-4 premium-card bg-primary1 inline-block rounded-sm shadow-xs"
            />
            <span className="text-sm text-ink-strong font-medium">
              Professional Experience
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleFilter("educational")}
            aria-pressed={filter === "educational"}
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 ${
              filter === "educational"
                ? "bg-primary2-soft border-primary2-dark shadow-sm scale-[1.03]"
                : "bg-surface-card/85 border-border-subtle hover:border-primary2/60"
            }`}
          >
            <span
              aria-hidden="true"
              className="w-4 h-4 bg-primary2 inline-block rounded-sm shadow-xs"
            />
            <span className="text-sm text-ink-strong font-medium">
              Educational Experience
            </span>
          </button>

          {filter !== "all" && (
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="text-xs font-semibold uppercase tracking-wider text-primary2-dark underline underline-offset-4 hover:text-primary1 cursor-pointer px-1"
            >
              Show all
            </button>
          )}
        </div>

        <div className="space-y-6">
          {skillsData.map((group, index) => (
            <SkillGroup
              key={group.category}
              group={group}
              groupIndex={index}
              filter={filter}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
