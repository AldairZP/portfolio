import heroImage from "../../assets/portfolio-home/the-monolith/image-01.png";
import projectOneImage from "../../assets/portfolio-home/the-monolith/image-03.png";
import projectTwoImage from "../../assets/portfolio-home/the-monolith/image-04.png";
import projectThreeImage from "../../assets/portfolio-home/the-monolith/image-02.png";

export type NavItem = {
  label: string;
  href: string;
};

export type ProjectItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  timeline: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
};

export const hero = {
  title: "Jonathan Zapata",
  description: `Building reliable, scalable software—clean architecture, CI/CD, and systems that last.`,
  image: heroImage,
  imageAlt:
    "Black and white illustration of a vintage IBM personal computer with keyboard",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const projects: ProjectItem[] = [
  {
    id: "project-01",
    code: "01 / ARCH",
    title: "Metropolitan Grid",
    description: "A systematic overhaul of urban information architecture.",
    image: projectOneImage,
    alt: "Brutalist concrete building corner under a clear blue sky",
    href: "#",
  },
  {
    id: "project-02",
    code: "02 / UI",
    title: "Monolith UI",
    description: "Experimental design system built on 2px boundaries.",
    image: projectTwoImage,
    alt: "Dark graphic composition reading 01 with the caption Safe for work",
    href: "#",
  },
  {
    id: "project-03",
    code: "03 / GEN",
    title: "Synthetic Nature",
    description: "Exploration of procedural generation and organic forms.",
    image: projectThreeImage,
    alt: "Metallic monolithic facade with a central door and side-mounted utility panels",
    href: "#",
  },
  {
    id: "project-04",
    code: "04 / STRUC",
    title: "Linear Void",
    description:
      "Investigating the spatial depth within structural minimalist architecture.",
    image: heroImage,
    alt: "Black and white illustration of a vintage IBM personal computer with keyboard",
    href: "#",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "Daimler Truck",
    timeline: "08/2025 - 07/2026",
  },
];

export const technologies = [
  "C#",
  "Python",
  "TypeScript",
  "JavaScript",
  "ASP.NET",
  "React",
  "MySQL",
  "SQL Server",
  "Docker",
  "Kubernetes",
  "GitHub Actions",
  "Git",
  "Bash",
  "Linux",
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor's Degree in Computer Systems Engineering",
    institution: "Universidad Autonoma de Coahuila / 01/2022 - 07/2026",
  },
];

export type SocialLink = {
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jonathan-zapata-ponciano-676a511a7/",
  },
  { label: "GitHub", href: "https://github.com/AldairZP" },
  { label: "Email", href: "#" },
];
