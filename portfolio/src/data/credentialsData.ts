import { Resume } from "./constants";

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  to?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
  featured: boolean;
}

export type AwardCategory =
  | "Hackathon"
  | "Scholarship"
  | "National"
  | "International"
  | "Honor";

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: AwardCategory;
  description: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  badge?: string;
  stats?: string[];
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  emphasis?: string;
  institution: string;
  location: string;
  period: string;
  honors?: string;
}

export const resumePath = Resume;

export const experienceItems: readonly ExperienceItem[] = [
  {
    id: "gbp-intern",
    organization: "Green Bay Packaging",
    role: "Software Developer Intern",
    period: "May 2026 – Present",
    location: "Green Bay, WI",
    highlights: [
      "Engineered a testing strategy across a .NET API and React/TypeScript client with 300+ automated unit and integration tests.",
      "Built and maintained Azure DevOps CI/CD pipelines with build validation and standardized PR branching workflows.",
      "Audited 100+ legacy projects to document tech stacks, .NET versions, and dependencies for modernization planning.",
    ],
    tags: [".NET", "React", "TypeScript", "Azure DevOps", "Testing"],
    featured: true,
  },
  {
    id: "uwgb-data-analyst",
    organization: "University of Wisconsin-Green Bay",
    role: "Data Manager and Analyst",
    period: "Feb 2026 – Present",
    location: "Green Bay, WI",
    highlights: [
      "Synthesized nine years (2018–2026) of ecological data for the Wild Rice Restoration Project along Green Bay's west shore.",
      "Developed stakeholder reports and visualizations for Wisconsin DNR, Ducks Unlimited, and WI Wetlands Association.",
    ],
    tags: ["Data Analysis", "Visualization", "Reporting"],
    featured: true,
  },
  {
    id: "fvtc-swe-1",
    organization: "Fox Valley Technical College (NCJTC & ICAC)",
    role: "Software Engineer I",
    period: "Jan 2025 – Jul 2025",
    location: "Appleton, WI",
    highlights: [
      "Engineered full-stack web features for NCJTC and the ICAC Task Force inside an Agile SCRUM team.",
      "Delivered responsive interfaces (JavaScript, jQuery, CSHTML, SCSS) backed by .NET Core, C#, REST APIs, and SQL Server.",
      "Cut NCJTC payments page load time by more than half by refactoring synchronous logic into async workflows.",
    ],
    tags: [".NET Core", "C#", "SQL Server", "jQuery", "REST API"],
    featured: true,
  },
  {
    id: "fvtc-ops-engineer",
    organization: "Fox Valley Technical College",
    role: "Operations Engineer, IT",
    period: "Sep 2024 – Dec 2024",
    location: "Appleton, WI",
    highlights: [
      "Resolved production issues across five .NET applications (v4.8 to 8.0), spanning front-end and back-end.",
      "Built and maintained internal platforms on Azure, DevOps, and SQL Server using DDD and MVC/MVVM patterns.",
    ],
    tags: [".NET", "Azure", "SQL Server", "DDD", "MVC"],
    featured: true,
  },
  {
    id: "uwgb-utic",
    organization: "University of Wisconsin-Green Bay",
    role: "UTIC Helpdesk Assistant",
    period: "Aug 2025 – May 2026",
    location: "Green Bay, WI",
    highlights: [
      "Primary point of contact providing IT assistance and campus navigation for students, faculty, and visitors.",
    ],
    tags: ["IT Support"],
    featured: false,
  },
  {
    id: "fvtc-swe-intern",
    organization: "Fox Valley Technical College",
    role: "Software Developer Intern",
    period: "Mar 2024 – May 2024",
    location: "Appleton, WI",
    highlights: [
      "Maintained web applications and APIs in C#, .NET Core, and MVC/MVVM within an Agile team.",
    ],
    tags: ["C#", ".NET Core"],
    featured: false,
  },
  {
    id: "fvtc-bizsquad",
    organization: "BizSquad (FVTC)",
    role: "Business Consultant Intern",
    period: "Jan 2024 – May 2024",
    location: "Appleton, WI",
    highlights: [
      "Delivered SCRUM-driven business analysis and tailored solutions for small and medium organizations.",
    ],
    tags: ["Consulting", "SCRUM"],
    featured: false,
  },
  {
    id: "fvtc-tutor",
    organization: "Fox Valley Technical College",
    role: "IT Tutor (English & Spanish)",
    period: "Jan 2023 – May 2024",
    location: "Appleton, WI",
    highlights: [
      "Tutored college students in C#, C++, JavaScript, SQL, Adobe Tools, and core programming concepts.",
    ],
    tags: ["Mentoring", "Bilingual"],
    featured: false,
  },
];

export const awardItems: readonly AwardItem[] = [
  {
    id: "hackprinceton-enterpro",
    title: "Best Use of Enter.Pro",
    issuer: "HackPrinceton Spring '26 · Princeton University",
    date: "Apr 2026",
    category: "Hackathon",
    description:
      "Built TaleTailor in 36 hours with a GDG teammate. An interactive Choose Your Own Adventure app that writes new story scenes, generates matching art, and tracks story progress. Won the Best Use of Enter.pro track.",
    link: {
      label: "See Tale Tailor",
      href: "/project/tale-tailor",
    },
  },
  {
    id: "gtp-campus-involvement",
    title: "Good Times Programming Campus Involvement Endowed Scholarship",
    issuer: "University of Wisconsin-Green Bay (GTP)",
    date: "Spring 2026",
    category: "Scholarship",
    description:
      "Created by Good Times Programming in 2014 from event-generated funds to support UW-Green Bay students who show leadership and involvement through campus organizations.",
  },
  {
    id: "phoenix-scholar-gold",
    title: "Phoenix Scholar Gold Award",
    issuer: "University of Wisconsin-Green Bay",
    date: "Sep 2025",
    category: "Scholarship",
    description:
      "Merit scholarship recognizing strong academic achievement upon transferring to pursue a B.S. in Computer Science with an AI emphasis.",
  },
  {
    id: "jkc-semifinalist",
    title: "Jack Kent Cooke Undergraduate Transfer Scholarship — Semifinalist",
    issuer: "Jack Kent Cooke Foundation",
    date: "Mar 2025",
    category: "National",
    description:
      "Selected as 1 of 467 semifinalists nationwide out of more than 1,600 community college applicants for a transfer scholarship offering up to $55,000 a year toward a bachelor's degree.",
    link: {
      label: "See 2025 Scholarship Semifinalists",
      href: "https://www.jkcf.org/our-stories/2025-transfer-scholarship-semifinalists/#:~:text=Carlos%20Guzman%20Ramirez",
      external: true,
    },
  },
  {
    id: "ptk-wi-top-student",
    title: "New Century Transfer Pathway Scholarship (Wisconsin Top Student)",
    issuer: "Phi Theta Kappa · Coca-Cola Foundation · AACC",
    date: "Spring 2024",
    category: "National",
    description:
      "Top-scoring student in Wisconsin on the All-USA Academic Team competition. Recognized at the AACC Convention and PTK Catalyst 2024 for academic excellence, leadership, and community service.",
    link: {
      label: "See 2024 Scholarship Recipients",
      href: "https://ptkfoundation.org/our-scholars/wisconsin#:~:text=Carlos%20Guzman%20Ramirez",
      external: true,
    },
  },
  {
    id: "fvtc-donors-speaker",
    title: "FVTC Foundation Donors Event — Student Speaker",
    issuer: "Fox Valley Technical College Foundation",
    date: "Sep 2023",
    category: "Honor",
    description:
      "Invited to speak on behalf of PTK and the student community about how local donations make higher education possible. Afterwards, an anonymous donor from Johnson Financial Group sponsored my mother's trip from Costa Rica to attend my May 2024 graduation.",
  },
  {
    id: "lee-elaine-martin",
    title: "Lee & Elaine Martin Family Scholarship",
    issuer: "FVTC Foundation, Inc.",
    date: "Fall 2023",
    category: "Scholarship",
    description:
      "Awarded to Fox Valley Technical College students from the Fox Cities or Shawano areas who demonstrate financial need and strong academic standing.",
  },
  {
    id: "coca-cola-leader",
    title: "Coca-Cola Global Leaders of Promise Award",
    issuer: "Phi Theta Kappa · Coca-Cola Scholars Foundation",
    date: "Aug 2023",
    category: "International",
    description:
      "Chosen from a pool of 1,100 college students based on the Spring Scholarship Application competition, supporting leadership development through academic honor programs.",
    link: {
      label: "See 2023 Award Recipients",
      href: "https://ptkfoundation.org/our-scholars/wisconsin#:~:text=2023%20Winners",
      external: true,
    },
  },
  {
    id: "achievement-against-odds",
    title: "Achievement Against the Odds Award",
    issuer: "Fox Valley Technical College · Community First Credit Union",
    date: "Apr 2023",
    category: "Honor",
    description:
      "Recognizes five FVTC students who demonstrated self-improvement and academic success despite barriers or obstacles to their education.",
    link: {
      label: "See LinkedIn Post",
      href: "https://www.linkedin.com/posts/carlosd-guzman_education-community-students-activity-7058310623276781568-SOnl",
      external: true,
    },
  },
  {
    id: "crusa-stem-scholarship",
    title: "Dr. Ana Sittenfeld International Scholarship Program for Specialized Technicians",
    issuer: "CRUSA Foundation & EducationUSA",
    date: "Sep 2021",
    category: "International",
    description:
      "Selected as 1 of 7 Costa Rican students awarded a full-ride scholarship to complete a 2-year STEM degree in the United States. Brought me to Appleton, WI to earn my A.A.S. in Software Development at FVTC (graduated with honors, May 2024).",
    link: {
      label: "Read News Feature (Spanish)",
      href: "https://delfino.cr/2021/10/fundacion-crusa-otorga-8-becas-a-estudiantes-de-colegios-publico-para-cursar-estudios-tecnicos-de-stem-en-estados-unidos",
      external: true,
    },
  },
];

export const leadershipItems: readonly LeadershipItem[] = [
  {
    id: "hackgb-2026",
    role: "Lead Organizer",
    organization: "HackGB 2026 — UW-Green Bay (MLH Partner)",
    period: "Oct 2026",
    badge: "Inaugural 24-Hour Hackathon",
    summary:
      "Spent nearly a year helping build UW-Green Bay's first-ever 24-hour hackathon from scratch—leading meetings with administrators and sponsors, assisting with branding, securing two campus buildings, running opening A/V, training industry judges, and hosting the Closing Ceremony.",
    stats: ["240+ applications", "100+ attendees", "58 hackers", "24 projects", "19 sponsors"],
    link: {
      label: "Visit hackgb.com",
      href: "https://hackgb.com",
      external: true,
    },
  },
  {
    id: "gdg-uwgb",
    role: "Founding Member & Secretary",
    organization: "Google Developer Group (GDG) on Campus — UW-Green Bay",
    period: "Nov 2025 – Present",
    badge: "Rising New Org of the Year (2026)",
    summary:
      "Helped launch the official GDG chapter to give students a hands-on space to learn web dev and AI outside the classroom. Built our custom platform from scratch, manage chapter documentation, and hosted 'Build with AI: Night of Innovation' (60+ in-person and virtual attendees).",
    link: {
      label: "Visit gdg.uwgb.edu",
      href: "https://gdg.uwgb.edu/",
      external: true,
    },
  },
  {
    id: "ptk-vp",
    role: "Chapter Vice-President",
    organization: "Phi Theta Kappa Honor Society — Beta Epsilon Omicron",
    period: "Mar 2023 – May 2024",
    summary:
      "Led chapter initiatives, peer engagement, and academic leadership programming at Fox Valley Technical College.",
  },
];

export const certificationItems: readonly CertificationItem[] = [
  {
    id: "az400-ci",
    title: "AZ-400: Implement CI with Azure Pipelines and GitHub Actions",
    issuer: "Microsoft Learn",
    date: "Nov 2026",
  },
  {
    id: "az400-enterprise",
    title: "AZ-400: Development for Enterprise DevOps",
    issuer: "Microsoft Learn",
    date: "Nov 2026",
  },
  {
    id: "google-ux",
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google Career Certificates",
    date: "Oct 2024",
    credentialId: "Q10HCR260RBP",
  },
  {
    id: "google-genai",
    title: "Generative AI Fundamentals",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2023",
    credentialId: "3912526",
  },
  {
    id: "fvtc-tutor",
    title: "Tutor Training",
    issuer: "Fox Valley Technical College",
    date: "May 2023",
  },
  {
    id: "cenecoop-pm",
    title: "Project Management and Formulation Workshop",
    issuer: "Cenecoop R.L.",
    date: "Mar 2019",
    credentialId: "NJ-01-2019-3670",
  },
];

export const educationItems: readonly EducationItem[] = [
  {
    id: "uwgb-cs",
    degree: "B.S. in Computer Science",
    emphasis: "Artificial Intelligence Emphasis",
    institution: "University of Wisconsin-Green Bay",
    location: "Green Bay, WI",
    period: "Sep 2025 – Expected May 2027",
    honors: "Phoenix Scholar Gold Award · GTP Campus Involvement Scholarship",
  },
  {
    id: "fvtc-sd",
    degree: "A.A.S. in Software Development",
    institution: "Fox Valley Technical College",
    location: "Appleton, WI",
    period: "Aug 2022 – May 2024",
    honors: "With Honors · Phi Theta Kappa Academic Honor Society",
  },
];

export const highlightMetrics: readonly HighlightMetric[] = [
  {
    id: "tests-written",
    value: "300+",
    label: "Automated tests",
    context: "Written for a .NET & React app at Green Bay Packaging",
    to: "#experience",
  },
  {
    id: "projects-audited",
    value: "100+",
    label: "Legacy repos audited",
    context: "Mapped out tech stacks and dependencies to plan upgrades",
    to: "#experience",
  },
  {
    id: "load-time-cut",
    value: "50%+",
    label: "Faster page load",
    context: "Cut NCJTC payments wait times in half with async loading",
    to: "/project/ncjtc-performance-update",
  },
  {
    id: "awards-count",
    value: String(awardItems.length),
    label: "Scholarships & honors",
    context: "From a CRUSA full-ride to winning at HackPrinceton",
    to: "/about#credentials",
  },
];
