import { FaTwitter, FaFigma, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiGraphql,
} from "react-icons/si";

export const profile = {
  name: "Muhammad Mazaharul Islam",
  role: "Frontend Developer",
  tagline:
    "I craft fast, accessible, and delightful web experiences with a strong eye for detail.",
  email: "cptauntu94@gmail.com",
  location: "Dhaka, Bangladesh",
  about:
    "I'm a frontend developer with 5+ years of experience building modern web applications. I specialize in React, TypeScript, and design systems\u2014turning complex ideas into clean, performant interfaces. When I'm not shipping features, I'm exploring motion design, contributing to open source, or sketching new product ideas.",
  socials: [
    { label: "GitHub", href: "https://github.com", icon: FaGithub },
    { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
    { label: "Twitter", href: "https://twitter.com", icon: FaTwitter },
    { label: "Email", href: "mailto:cptauntu94@gmail.com", icon: FaEnvelope },
  ],
};

export const skills = [
  { name: "React", icon: SiReact, level: "Expert" },
  { name: "TypeScript", icon: SiTypescript, level: "Expert" },
  { name: "Next.js", icon: SiNextdotjs, level: "Advanced" },
  { name: "Tailwind CSS", icon: SiTailwindcss, level: "Expert" },
  { name: "Framer Motion", icon: SiFramer, level: "Advanced" },
  { name: "Node.js", icon: SiNodedotjs, level: "Intermediate" },
  { name: "Figma", icon: FaFigma, level: "Advanced" },
  { name: "GraphQL", icon: SiGraphql, level: "Intermediate" },
];

export const projects = [
  {
    id: 1,
    title: "Lumen Analytics",
    description:
      "A real-time analytics dashboard with custom charting, role-based access, and a polished design system used by 12k+ daily users.",
    tech: ["React", "TypeScript", "Tailwind", "D3.js"],
    demo: "https://example.com",
    github: "https://github.com",
    cover:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 2,
    title: "Northwind Commerce",
    description:
      "A high-performance headless storefront with edge rendering, optimistic cart updates, and an animated checkout flow.",
    tech: ["Next.js", "Stripe", "Tailwind", "Framer Motion"],
    demo: "https://example.com",
    github: "https://github.com",
    cover:
      "https://images.unsplash.com/photo-1523289333742-be1143f6b766?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 3,
    title: "Orbit Design System",
    description:
      "An open-source component library with 60+ accessible primitives, dark mode, and full Storybook documentation.",
    tech: ["React", "Radix UI", "Storybook", "Vite"],
    demo: "https://example.com",
    github: "https://github.com",
    cover:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=80",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];