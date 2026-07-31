import {
  SiBootstrap,
  SiCloudinary,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "Graduate", label: "DEPI", detail: "React Front-End track" },
  { value: "Graduate", label: "NTI", detail: "Web Design track" },
  { value: "01", label: "Freelance Project", detail: "5-star delivery" },
  { value: "02", label: "Personal Projects", detail: "Live applications" },
  { value: "20+", label: "Technologies", detail: "Across modern web stacks" },
];

export const skillGroups = [
  {
    title: "Frontend",
    eyebrow: "Interface engineering",
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Redux", icon: SiRedux },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    title: "Backend",
    eyebrow: "Connected products",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST API", icon: TbApi },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "Tools",
    eyebrow: "Daily workflow",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: VscCode },
      { name: "Figma", icon: SiFigma },
      { name: "Vercel", icon: SiVercel },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
  },
];

export const experiences = [
  {
    period: "Nov 2025 — Jul 2026",
    role: "React Front-End Developer — Trainee",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Remote",
    details: [
      "Built full-stack applications using React.js, Node.js, Express.js, and MySQL.",
      "Collaborated in Agile team projects and implemented REST APIs.",
    ],
  },
  {
    period: "Sep 2025 — Nov 2025",
    role: "Web Designer — Trainee",
    company: "National Telecommunication Institute (NTI)",
    location: "Assiut, Egypt",
    details: [
      "Built responsive websites using HTML, CSS, and JavaScript.",
      "Applied UI/UX best practices across multiple screen sizes.",
    ],
  },
  {
    period: "Jul 2025 — Aug 2025",
    role: "Summer Intern",
    company: "CIB Egypt",
    location: "Remote",
    details: [
      "Participated in financial case studies focused on sustainable finance and banking innovation.",
      "Collaborated with teams to analyze real business scenarios and present solutions.",
    ],
  },
  {
    period: "2026",
    role: "Freelance Presentation Designer",
    company: "Mostaql",
    location: "Remote",
    details: [
      "Converted Excel data into a clear executive PowerPoint presentation.",
      "Delivered the project successfully and earned a 5-star client rating.",
    ],
  },
  {
    period: "Feb 2024 — May 2024",
    role: "Customer Service Agent — Part-Time",
    company: "iSON Xperiences",
    location: "Assiut, Egypt",
    details: [
      "Handled 50+ customer inquiries daily via phone and email.",
      "Maintained high customer satisfaction while resolving complaints efficiently.",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  year: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  contribution: string[];
  challenges: string[];
  github?: string;
  demo?: string;
  status?: string;
  gallery: string[];
};

export const featuredProject: Project = {
  id: "hujrah",
  name: "Hujrah",
  year: "2026",
  category: "Smart Student Housing Platform",
  description:
    "A modern platform connecting students with trusted property owners while simplifying the search and booking journey for student accommodation.",
  features: [
    "Responsive accommodation discovery experience",
    "Authentication and protected user flows",
    "Payment and contact-unlock workflow",
    "Owner and student journeys powered by REST APIs",
  ],
  tech: [
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MySQL",
    "REST API",
    "JWT",
    "Cloudinary",
  ],
  contribution: [
    "Built the responsive interface and reusable UI system.",
    "Integrated REST APIs and authentication flows.",
    "Implemented the payment/contact-unlock experience.",
    "Optimized layouts across desktop, tablet, and mobile.",
  ],
  challenges: [
    "Coordinating multiple authenticated user journeys",
    "Keeping complex booking interactions clear on small screens",
    "Building scalable components for a growing product surface",
  ],
  github: "https://github.com/AmrKhaled85/Hujrah",
  demo: "https://hujrah.vercel.app/",
  gallery: ["Student discovery experience", "Property details & trust", "Secure contact unlock"],
};

export const projects: Project[] = [
  {
    id: "bookaura",
    name: "BookAura",
    year: "2025",
    category: "Online Book Store",
    description:
      "A responsive React bookstore with dynamic book browsing and a streamlined purchasing interface.",
    features: ["Dynamic book discovery", "Responsive catalog", "Purchasing interface", "Reusable UI components"],
    tech: ["React.js", "JavaScript", "CSS", "Vercel"],
    contribution: ["Developed 10+ UI components", "Built responsive layouts", "Implemented browsing and purchase interfaces"],
    challenges: ["Maintaining clarity across a growing catalog", "Adapting product views to multiple screen sizes"],
    github: "https://github.com/AmrKhaled85/BookAura",
    demo: "https://book-aura-cyan.vercel.app/",
    gallery: ["Storefront overview", "Book discovery", "Responsive purchasing flow"],
  },
  {
    id: "power-bi",
    name: "Power BI Dashboard",
    year: "Portfolio study",
    category: "Data Visualization",
    description:
      "A business intelligence dashboard concept focused on converting operational data into clear, decision-ready views.",
    features: ["KPI overview", "Visual data summaries", "Executive-friendly hierarchy"],
    tech: ["Power BI", "Excel", "Data Visualization"],
    contribution: ["Structured the dashboard narrative", "Designed clear KPI and reporting views"],
    challenges: ["Balancing information density with readability"],
    status: "Links and screenshots coming soon",
    gallery: ["Dashboard overview", "KPI detail", "Reporting view"],
  },
  {
    id: "executive-presentation",
    name: "Executive Presentation",
    year: "2026",
    category: "5-Star Freelance Project",
    description:
      "A real Mostaql engagement that transformed Excel data into a polished executive PowerPoint presentation.",
    features: ["Executive narrative", "Data-led slides", "Clear visual hierarchy", "Client-ready delivery"],
    tech: ["PowerPoint", "Excel", "Data Storytelling"],
    contribution: ["Analyzed the supplied data", "Designed the presentation system", "Delivered the final presentation successfully"],
    challenges: ["Turning dense spreadsheet data into a concise executive story"],
    status: "Client-approved work — screenshots coming soon",
    gallery: ["Executive overview", "Data storytelling", "Presentation system"],
  },
  {
    id: "future",
    name: "Next Build",
    year: "Coming soon",
    category: "Future Project",
    description:
      "A reserved space for the next product—designed to grow with new case studies without restructuring the portfolio.",
    features: ["Project scope to be announced", "Case study will be added after launch"],
    tech: ["React", "TypeScript", "Product Design"],
    contribution: ["In development"],
    challenges: ["Details will be documented after launch"],
    status: "In development",
    gallery: ["Project preview", "Feature exploration", "Launch case study"],
  },
];

export const certificates = [
  {
    title: "DEPI",
    subtitle: "React Front-End Developer Track",
    description: "Digital Egypt Pioneers Initiative training in full-stack application delivery and Agile teamwork.",
  },
  {
    title: "NTI",
    subtitle: "Web Designer Track",
    description: "National Telecommunication Institute training in responsive websites and UI/UX best practices.",
  },
  {
    title: "CIB",
    subtitle: "Summer Internship",
    description: "Case-study experience in sustainable finance, banking innovation, and team-based business analysis.",
  },
];
