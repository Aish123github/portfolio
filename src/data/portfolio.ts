import type { TechIconKey } from "@/components/icons/TechIcons";
import type { ProjectItem } from "@/types/project";

export const SITE_CONFIG = {
  name: "Aastha Kumari",
  initials: "AK",
  role: "Full Stack Developer",
  email: "kumariaastha8698@gmail.com",
  githubUsername: "Aish123github",
  githubUrl: "https://github.com/Aish123github",
  profileImage: "/images/profile.jpg",
  title: "Aastha Kumari | Full Stack Developer",
  description:
    "Personal portfolio of Aastha Kumari, a B.Tech CSE student and Full Stack Developer building clean, modern, and reliable web applications.",
} as const;

export interface CodingProfileItem {
  id: "github" | "leetcode" | "gfg" | "codeforces";
  name: string;
  handle: string;
  url: string;
}

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "@Aish123github",
    url: "https://github.com/Aish123github",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "uffaasthaa",
    url: "https://leetcode.com/u/uffaasthaa/",
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    handle: "aastha2004",
    url: "https://www.geeksforgeeks.org/profile/aastha2004",
  },
  {
    id: "codeforces",
    name: "Codeforces",
    handle: "kumariaastha8698",
    url: "https://codeforces.com/profile/kumariaastha8698",
  },
];

export const HERO_DATA = {
  greeting: "Hello, I'm",
  name: SITE_CONFIG.name,
  role: SITE_CONFIG.role,
  intro:
    "I'm a B.Tech Computer Science student focused on designing and engineering full-stack web applications that are clean, fast, and dependable.",
  subIntro:
    "I enjoy working across the entire stack—from crafting responsive interfaces with React and Next.js to structuring REST APIs, databases, and authentication flows with Node.js and MongoDB.",
  primaryCta: "Know More About Me",
  secondaryCta: "Drop Me a Message",
} as const;

export interface FloatingTechItem {
  name: string;
  icon: TechIconKey;
  positionClass: string;
  duration: number;
  delay: number;
  yOffset: number;
}

export const FLOATING_TECH_ICONS: FloatingTechItem[] = [
  {
    name: "React",
    icon: "react",
    positionClass: "-left-4 top-6 sm:-left-6 sm:top-8",
    duration: 5.2,
    delay: 0,
    yOffset: -6,
  },
  {
    name: "Next.js",
    icon: "nextjs",
    positionClass: "-right-4 top-8 sm:-right-6 sm:top-10",
    duration: 5.8,
    delay: 0.4,
    yOffset: 6,
  },
  {
    name: "Node.js",
    icon: "nodejs",
    positionClass: "-left-5 bottom-20 sm:-left-7 sm:bottom-24",
    duration: 6.1,
    delay: 0.2,
    yOffset: 5,
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    positionClass: "-right-4 bottom-16 sm:-right-6 sm:bottom-20",
    duration: 5.5,
    delay: 0.6,
    yOffset: -5,
  },
  {
    name: "JavaScript",
    icon: "javascript",
    positionClass: "left-10 -bottom-4 sm:left-12 sm:-bottom-5",
    duration: 6.4,
    delay: 0.3,
    yOffset: -4,
  },
  {
    name: "TypeScript",
    icon: "typescript",
    positionClass: "right-10 -top-4 sm:right-12 sm:-top-5",
    duration: 5.7,
    delay: 0.5,
    yOffset: 5,
  },
];

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  description: string;
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      {
        name: "HTML",
        icon: "html",
        description: "Used to structure the semantic content of web pages.",
      },
      {
        name: "CSS",
        icon: "css",
        description: "Used for layout, responsive styling, and visual presentation.",
      },
      {
        name: "JavaScript",
        icon: "javascript",
        description: "Used to build interactive browser behavior and application logic.",
      },
      {
        name: "React",
        icon: "react",
        description: "Used to build reusable, component-driven user interfaces.",
      },
      {
        name: "Next.js",
        icon: "nextjs",
        description: "Used for full-stack React apps with App Router, SSR, and API routes.",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwind",
        description: "Used to rapidly craft consistent, responsive utility-first UIs.",
      },
    ],
  },
  {
    title: "Backend",
    items: [
      {
        name: "Node.js",
        icon: "nodejs",
        description: "Used to run JavaScript server-side logic and backend services.",
      },
      {
        name: "Express.js",
        icon: "express",
        description: "Used to structure backend routing, middleware, and server APIs.",
      },
      {
        name: "REST APIs",
        icon: "rest",
        description: "Used to connect frontend interfaces with backend data over HTTP.",
      },
    ],
  },
  {
    title: "Database",
    items: [
      {
        name: "MongoDB",
        icon: "mongodb",
        description: "Used to store flexible document data in NoSQL collections.",
      },
      {
        name: "SQL",
        icon: "sql",
        description: "Used to query and manage structured relational databases.",
      },
    ],
  },
  {
    title: "Programming & CS Fundamentals",
    items: [
      {
        name: "C++",
        icon: "cpp",
        description: "Used for algorithmic problem solving and core CS practice.",
      },
      {
        name: "Python",
        icon: "python",
        description: "Used for scripting, rapid prototyping, and problem solving.",
      },
      {
        name: "Data Structures and Algorithms",
        icon: "dsa",
        description: "Used to write efficient, scalable logic and solve coding problems.",
      },
      {
        name: "OOP",
        icon: "oop",
        description: "Used to organize code around modular, reusable objects and classes.",
      },
      {
        name: "DBMS",
        icon: "dbms",
        description: "Used to understand schema design, indexing, and data integrity.",
      },
      {
        name: "Operating Systems",
        icon: "os",
        description: "Used to understand processes, threads, memory, and scheduling.",
      },
      {
        name: "Computer Networks",
        icon: "networks",
        description: "Used to understand HTTP, TCP/IP, DNS, and how web apps communicate.",
      },
    ],
  },
  {
    title: "Tools",
    items: [
      {
        name: "Git",
        icon: "git",
        description: "Used to track code changes, branches, and version history.",
      },
      {
        name: "GitHub",
        icon: "github",
        description: "Used to host repositories, collaborate, and share open-source code.",
      },
      {
        name: "VS Code",
        icon: "vscode",
        description: "Primary code editor for writing, debugging, and organizing projects.",
      },
      {
        name: "Postman",
        icon: "postman",
        description: "Used to test, inspect, and debug REST API endpoints.",
      },
      {
        name: "MongoDB Atlas",
        icon: "mongodb-atlas",
        description: "Used to host and manage cloud MongoDB databases reliably.",
      },
      {
        name: "Mailtrap",
        icon: "mailtrap",
        description: "Used to safely test and inspect transactional emails during development.",
      },
    ],
  },
];

const totalTechnologiesCount = SKILL_CATEGORIES.reduce(
  (sum, category) => sum + category.items.length,
  0
);

export interface QuickStatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export const QUICK_STATS: QuickStatItem[] = [
  {
    id: "projects",
    label: "Core Projects",
    value: "3",
    detail: "Backend & full-stack builds",
  },
  {
    id: "technologies",
    label: "Skills & CS Topics",
    value: String(totalTechnologiesCount),
    detail: "Frontend, backend, DB & CS",
  },
  {
    id: "github",
    label: "GitHub Profile",
    value: `@${SITE_CONFIG.githubUsername}`,
    detail: "Public repositories & activity",
  },
  {
    id: "focus",
    label: "Learning Focus",
    value: "Full Stack",
    detail: "Next.js, TypeScript & APIs",
  },
];

export const ABOUT_DATA = {
  heading: "About & Technical Skills",
  subheading: "Engineering across the stack with strong CS fundamentals.",
  paragraphs: [
    "I am a B.Tech Computer Science and Engineering student passionate about full-stack web development. I enjoy understanding how every layer of a web application fits together—from clean, accessible React components to secure Express.js and Next.js backend routes.",
    "Alongside building practical projects with MongoDB, Mongoose, JWT authentication, and REST APIs, I continuously strengthen my foundations in Data Structures, Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.",
  ],
  ctaLabel: "View My Projects",
} as const;

export interface LearningItem {
  title: string;
  focus: string;
  status: string;
}

export const CURRENTLY_LEARNING: LearningItem[] = [
  {
    title: "TypeScript & Next.js App Router",
    focus: "Building type-safe full-stack apps with Server Components and Route Handlers.",
    status: "In Progress",
  },
  {
    title: "Backend Architecture & Auth",
    focus: "Designing clean schemas, Zod validation, and HTTP-only cookie JWT flows.",
    status: "Practicing",
  },
  {
    title: "System Design & Core CS",
    focus: "Deepening knowledge of DBMS indexing, caching, and network fundamentals.",
    status: "Exploring",
  },
];

// Add or edit projects here (and manage them dynamically via MongoDB in Phase 8).
// Replace empty githubUrl / liveUrl strings with your actual links when ready.
export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "vediotube",
    title: "VedioTube",
    description:
      "A video-sharing backend application designed with modular REST APIs for user authentication, video handling, playlists, comments, and subscriptions.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    imageUrl: "/images/projects/vediotube.png",
    githubUrl: "",
    liveUrl: "",
    isPublic: true,
  },
  {
    id: "project-management-backend",
    title: "Project Management Backend",
    description:
      "A structured backend API for managing projects, tasks, and authenticated team workflows with Mongoose data modeling and JWT protection.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    imageUrl: "/images/projects/project-management.png",
    githubUrl: "",
    liveUrl: "",
    isPublic: true,
  },
  {
    id: "nextjs-authentication-system",
    title: "Next.js Authentication System",
    description:
      "A full-stack authentication system built with Next.js and TypeScript featuring bcrypt password hashing, JWT tokens, MongoDB persistence, and Nodemailer email flows.",
    techStack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "bcrypt",
      "JWT",
      "Nodemailer",
    ],
    imageUrl: "/images/projects/nextjs-auth.png",
    githubUrl: "",
    liveUrl: "",
    isPublic: true,
  },
];

export const PORTFOLIO_PROJECTS_SUMMARY = INITIAL_PROJECTS.filter(
  (project) => project.isPublic
).map((project) => ({
  title: project.title,
  summary: project.description,
  tech: project.techStack,
}));

export interface CurricularActivityItem {
  id: string;
  title: string;
  imageUrl: string;
  caption: string;
}

export const CURRICULAR_ACTIVITIES_DATA = {
  heading: "Curricular Activities",
  intro:
    "Beyond software development, I have actively managed stage anchoring, college club events, and campus announcements. Coordinating live sessions and engaging audiences has strengthened my communication, confidence, and teamwork.",
  // Replace the images in public/images/activities/ and edit captions below anytime.
  items: [
    {
      id: "anchoring",
      title: "Stage Anchoring & Hosting",
      imageUrl: "/images/activities/activity-1.jpg",
      caption:
        "Hosted and anchored college sessions, keeping event transitions smooth and audiences engaged.",
    },
    {
      id: "club-events",
      title: "Club Event Management",
      imageUrl: "/images/activities/activity-2.jpg",
      caption:
        "Coordinated schedules, stage flow, and team logistics for student club events.",
    },
    {
      id: "announcements",
      title: "Event Announcements",
      imageUrl: "/images/activities/activity-3.jpg",
      caption:
        "Managed timely announcements and clear communication during campus programs.",
    },
  ] as CurricularActivityItem[],
};

