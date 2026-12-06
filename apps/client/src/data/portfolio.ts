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
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "04", label: "Freelance Projects", detail: "Delivered & verified" },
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

export type ExperienceProject = {
  title: string;
  details: string[];
  actionBtn?: {
    label: string;
    href: string;
  };
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  location: string;
  details?: string[];
  projects?: ExperienceProject[];
  actionBtn?: {
    label: string;
    href: string;
  };
};

export const experiences: ExperienceItem[] = [
  {
    period: "Dec 2025 – Present",
    role: "Freelance",
    company: "Mostaql",
    location: "Remote",
    projects: [
      {
        title: "Achievement Report Presentation Design",
        details: [
          "Designed and delivered a professional PowerPoint report based on client requirements.",
          "Successfully completed the project on time with positive client feedback.",
        ],
        actionBtn: {
          label: "View Review",
          href: "https://mostaql.com/u/Amr_Khaled_73/reviews/9987223",
        },
      },
    ],
  },
  {
    period: "Dec 2025 – Present",
    role: "Freelance",
    company: "Freelance Yard",
    location: "Remote",
    projects: [
      {
        title: "Basic Button Styling",
        details: [
          "Designed and implemented interactive, reusable button components with custom hover and focus states.",
        ],
        actionBtn: {
          label: "View Proof",
          href: "https://freelanceyard.com/en/account/jobs/basic-button-styling-60/proof",
        },
      },
      {
        title: "Basic Image Carousel Creation",
        details: [
          "Built a responsive image slider with smooth slide transitions and navigation controls.",
        ],
        actionBtn: {
          label: "View Proof",
          href: "https://freelanceyard.com/en/account/jobs/basic-image-carousel-creation-58/proof",
        },
      },
      {
        title: "Basic Font Pairing",
        details: [
          "Curated typography scale guidelines and paired font families for optimal web readability.",
        ],
        actionBtn: {
          label: "View Proof",
          href: "https://freelanceyard.com/en/account/jobs/basic-font-pairing-43/proof",
        },
      },
    ],
  },
  {
    period: "Nov 2025 — Jul 2026",
    role: "React Front-End Developer — Trainee",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Remote",
    details: [
      "Built full-stack applications using React.js, Node.js, Express.js, and MySQL.",
      "Collaborated in Agile team projects and implemented REST APIs.",
    ],
    actionBtn: {
      label: "View Certificate",
      href: "https://drive.google.com/file/d/1e_PKIT0b3XVDfFLFbCOB7Hri1tONLTSw/view?usp=sharing",
    },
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
    actionBtn: {
      label: "View Certificate",
      href: "https://drive.google.com/file/d/1Ft1SzLYKkA9HnKVEx8P719ofiNHFo351/view?usp=sharing",
    },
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
    actionBtn: {
      label: "View Certificate",
      href: "https://drive.google.com/file/d/11h5YRI6mT3TbYbRpUqWrI6JMFx_xIU1R/view?usp=sharing",
    },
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
  image: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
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
    image: "/images/2.png",
    gallery: ["/images/2.png", "/images/3.png", "/images/4.png"],
  },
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
    image: "/images/5.png",
    gallery: ["/images/5.png", "/images/6.png", "/images/7.png"],
  },
  {
    id: "tastee",
    name: "Tastee",
    year: "2025",
    category: "Food Delivery & Recipe Platform",
    description:
      "A modern, interactive food ordering and recipe application featuring dynamic menu browsing, cart management, and responsive UI design.",
    features: [
      "Interactive food menu discovery",
      "Dynamic item filtering & search",
      "Streamlined cart & checkout experience",
      "Responsive mobile-first layout",
    ],
    tech: ["React.js", "JavaScript", "Tailwind CSS", "REST API"],
    contribution: [
      "Built responsive frontend components",
      "Integrated cart state management",
      "Designed intuitive ordering workflows",
    ],
    challenges: [
      "Managing interactive state across cart & filters",
      "Ensuring fast load times for rich visual media",
    ],
    github: "https://github.com/AmrKhaled85/Tastee",
    demo: "https://tastee-food-delivery.vercel.app/",
    image: "/images/8.png",
    gallery: ["/images/8.png", "/images/9.png", "/images/10.png"],
  },
  {
    id: "aetheria",
    name: "Aetheria",
    year: "2026",
    category: "Immersive Web Experience",
    description:
      "A visually striking web application featuring dynamic motion design, modern glassmorphism aesthetics, and scalable React architecture.",
    features: [
      "Fluid Framer Motion animations",
      "Glassmorphism UI design system",
      "Responsive component hierarchy",
      "Interactive visual sections",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    contribution: [
      "Implemented custom design system and layout components",
      "Engineered smooth scroll and entrance animations",
      "Optimized render performance across mobile and desktop",
    ],
    challenges: [
      "Maintaining 60fps animations across devices",
      "Structuring clean, reusable motion primitives",
    ],
    github: "https://github.com/AmrKhaled85/Aetheria",
    demo: "https://aetheria-luxury-travel.vercel.app/",
    image: "/images/11.png",
    gallery: ["/images/11.png", "/images/12.png", "/images/13.png"],
  },
];
