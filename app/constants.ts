import { LogoItem } from "@/components/ui/LogoLoop"

export const CV_LINK: string = "/Nikodem_Karla_CV.pdf"

export const LOCATION_LINK: string = ""

export const TEXTS = ["Fullstack developer.", "Frontend developer."]

export const LOGOS: LogoItem[] = [
  {
    src: "/tech_stack_icons/Nextjs.svg",
    alt: "Next.js",
    href: "https://nextjs.org/",
  },
  {
    src: "/tech_stack_icons/react.svg",
    alt: "React",
    href: "https://react.dev/",
  },
  {
    src: "/tech_stack_icons/javascript.svg",
    alt: "JavaScript",
    href: "https://www.javascript.com/",
  },
  {
    src: "/tech_stack_icons/python.svg",
    alt: "Python",
    href: "https://www.python.org/",
  },
  {
    src: "/tech_stack_icons/fastapi.svg",
    alt: "FastAPI",
    href: "https://fastapi.tiangolo.com/",
  },
  {
    src: "/tech_stack_icons/postgresql.svg",
    alt: "PostgreSQL",
    href: "https://www.postgresql.org/",
  },
  {
    src: "/tech_stack_icons/tailwindCSS.svg",
    alt: "Tailwind CSS",
    href: "https://tailwindcss.com/",
  },
  { src: "/tech_stack_icons/bun.svg", alt: "Bun", href: "https://bun.com/" },
  {
    src: "/tech_stack_icons/git.svg",
    alt: "Git",
    href: "https://git-scm.com/",
  },
  {
    src: "/tech_stack_icons/linux.svg",
    alt: "Linux",
    href: "https://www.linux.com/",
  },
]

export const EXPERIENCES = [
  {
    title: "Software Developer Intern",
    company: "M87 Technologies",
    period: "19 Jan 2026 - 13 Feb 2026",
    description:
      "Engineered and deployed 15+ backend REST API endpoints with FastAPI, SQLAlchemy, and PostgreSQL. Built responsive admin features, drag-and-drop interactions, and an XML invoice parsing tool in Next.js and Tailwind CSS, speeding up invoice review by 40%. Set up automated CI workflows with GitHub Actions on pull requests and wrote unit test suites with Pytest.",
    technologies: [
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Pytest",
      "GitHub Actions",
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Wretch",
      "aiohttp",
      "PydanticAI",
    ],
    icon: "/experience_icons/work.svg",
    link: "https://m87.tech/",
  },
  {
    title: "1st Place - DigiEduHack",
    company: "Selleo EdTech & HRTech",
    period: "Nov 2025",
    description:
      "Won first place out of 10+ teams in an open 24-hour EdTech hackathon as team lead and frontend developer, building the MVP in React and TypeScript. Our personalized microlearning app for learning programming generates short, customized lessons and code examples based on the user's skill level, interests, and preferred language.",
    technologies: ["React", "TypeScript", "AI", "Microlearning", "EdTech"],
    icon: "/experience_icons/award.svg",
    link: "https://www.linkedin.com/posts/dariuszwylon_digieduhack-digitaleducation-hackathons-ugcPost-7394649874731896832-5Q6D?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEoe2ycBroGm_QzQFGkFGXLaW8UYOz7ijtk",
  },
  {
    title: "Prime Minister's Scholarship",
    company: "Stypendium Prezesa Rady Ministrów",
    period: "2023/2024 & 2025/2026",
    description:
      "Awarded the Prime Minister's Scholarship for the highest GPA in my school in the 2023/2024 and 2025/2026 academic years, ranking #1 in academic performance.",
    technologies: ["Highest GPA", "Ranked #1 in School"],
    icon: "/experience_icons/award.svg",
  },
  {
    title: "Free Listener",
    company:
      "Higher School of Information Technology and Management in Bielsko-Biala",
    period: "Oct 2025 - Present",
    description:
      "Enrolled as a free listener at the Higher School of Information Technology and Management in Bielsko-Biala, attending university coursework in software engineering and algorithms. This selective arrangement allows earning official grades in up to three subjects per semester, bridging high school studies with university-level programming coursework.",
    technologies: ["Software Engineering", "Algorithms", "Computer Science"],
    icon: "/experience_icons/graduateCap.svg",
    link: "https://wsi.edu.pl/",
  },
  {
    title: "Software Developer Intern",
    company: "Selleo",
    period: "Jul 2025 (4 weeks)",
    description:
      "Gained hands-on commercial experience at age 16 by contributing to Mentingo, a scalable LMS platform. Developed modular backend services and relational schemas with NestJS and Drizzle ORM, and built and styled 10+ interactive, reusable UI components in React and TypeScript within a 6-person Agile team.",
    technologies: [
      "NestJS",
      "Drizzle",
      "Postgres",
      "React",
      "TypeScript",
      "Vite",
      "Turbo",
      "Figma",
    ],
    icon: "/experience_icons/work.svg",
    link: "https://selleo.pl/",
  },
  {
    title: "3rd Place - CyberAdvent CTF",
    company: "WSIiZ Cybersecurity Challenge",
    period: "Dec 2024",
    description:
      "Took 3rd place in CyberAdvent, a capture-the-flag cybersecurity competition run by the Higher School of Information Technology and Management in Bielsko-Biala.",
    technologies: ["CTF", "Cybersecurity"],
    icon: "/experience_icons/award.svg",
    link: "https://wsi.edu.pl/",
  },
  {
    title: "Programmer Technician Student",
    company: "Private IT Technical School (Prywatne Technikum Informatyczne)",
    period: "Sep 2023 - May 2028 (expected)",
    description:
      "4th-year student in the Technik Programista (programmer technician) program at a specialized IT technical school, with daily hands-on coding alongside core academic subjects. Passed the INF.03 vocational exam in web development and databases in June 2026.",
    technologies: ["Programming", "Software Development", "INF.03 Passed"],
    icon: "/experience_icons/book.svg",
    link: "https://ptibb.edu.pl/index.php/news/",
  },
]

export const PROJECTS = [
  {
    index: 1,
    logo: "/project_logos/Jobfi_logo.png",
    title: "Jobfi",
    description:
      "Jobfi automatically scrapes Polish tech job boards every day, tracking 500+ offers, and sends personalized email alerts that match your exact preferences.",
    techstack: [
      "TypeScript",
      "Nextjs",
      "Tailwind",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    link: "https://github.com/N1KO7839/Jobfi",
    created: true,
    imageClassName: "dark:brightness-0 dark:invert h-12",
  },
  {
    index: 2,
    logo: "/project_logos/Mentingo.png",
    title: "Mentingo",
    description:
      "Mentingo is a fully customizable white-label enterprise LMS that directly converts corporate knowledge into interactive courses and trains employees via immersive AI simulations.",
    techstack: [
      "TypeScript",
      "React",
      "Tailwind",
      "NestJS",
      "PostgreSQL",
      "Docker",
    ],
    link: "https://github.com/Selleo/mentingo",
    created: false,
    imageClassName: "dark:brightness-0 dark:invert w-40",
  },
  {
    index: 3,
    logo: "/project_logos/HireAI_logo.png",
    title: "HireAI",
    description:
      "HireAI is an interactive AI web app that thoroughly prepares you for job interviews by automatically generating highly relevant questions and providing actionable hints.",
    techstack: ["TypeScript", "React", "Tailwind", "Nodejs", "Express"],
    link: "https://github.com/N1KO7839/HireAI",
    created: true,
    imageClassName: "h-13",
  },
]

export const TECH_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  Nextjs: "#A1A1AA",
  React: "#61DAFB",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  FastAPI: "#009688",
  PostgreSQL: "#336791",
  Tailwind: "#38B2AC",
  NestJS: "#E0234E",
  Postgres: "#336791",
  Docker: "#2496ED",
  Nodejs: "#83CD29",
  Express: "#4E4E4E",
}

export const getTechColor = (tech: string): string => {
  return TECH_COLORS[tech] ?? "#9CA3AF"
}

export const EMAIL_CONFIG = {
  from: "Portfolio <noreply@nkarla.dev>",
  to: "nikodemkarla@gmail.com",
}

export const RATE_LIMIT = { max: 3, windowMs: 3_600_000 }
