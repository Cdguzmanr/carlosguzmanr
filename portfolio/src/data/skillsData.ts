import type { IconType } from "react-icons";
import { VscAzureDevops, VscAzure, VscVscode } from "react-icons/vsc";
import { TbBrandCSharp } from "react-icons/tb";
import { DiVisualstudio, DiMsqlServer } from "react-icons/di";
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

export interface SkillItem {
  name: string;
  icon: IconType;
  star?: boolean;
}

export interface SkillGroupData {
  category: string;
  skills: SkillItem[];
}

export const skillsData: readonly SkillGroupData[] = [
  {
    category: "Languages",
    skills: [
      { name: "C Sharp", icon: TbBrandCSharp, star: true },
      { name: "HTML5", icon: FaHtml5, star: true },
      { name: "CSS3", icon: FaCss3Alt, star: true },
      { name: "JavaScript", icon: SiJavascript, star: true },
      { name: "TypeScript", icon: SiTypescript, star: true },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "Python", icon: FaPython },
      { name: "PHP", icon: SiPhp },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: ".Net Core", icon: SiDotnet, star: true },
      { name: "jQuery", icon: SiJquery, star: true },
      { name: "React", icon: FaReact, star: true },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Unity", icon: FaUnity },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Azure DevOps", icon: VscAzureDevops, star: true },
      { name: "Git", icon: FaGitAlt, star: true },
      { name: "Visual Studio", icon: DiVisualstudio, star: true },
      { name: "VS Code", icon: VscVscode, star: true },
      { name: "GitHub", icon: FaGithub, star: true },
      { name: "Bitbucket", icon: FaBitbucket },
      { name: "Android Studio", icon: SiAndroidstudio },
    ],
  },
  {
    category: "Platforms",
    skills: [
      { name: "SQL Server", icon: DiMsqlServer, star: true },
      { name: "Microsoft Azure", icon: VscAzure, star: true },
    ],
  },
];
