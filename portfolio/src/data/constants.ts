export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "linkedin" | "github";
  label: string;
  href: string;
}

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlosd-guzman/",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Cdguzmanr",
  },
];

export const Resume = "/resume/Carlos-Guzman-Software-Engineer-2026.pdf";

export const Email = "cguzmanr17@gmail.com";
