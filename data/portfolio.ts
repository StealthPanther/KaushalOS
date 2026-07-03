import { Code2, Database, Layout, Terminal, Wrench, Server } from "lucide-react";

export const personalInfo = {
  name: "Kaushal Kundan Waykole",
  role: "Software Engineer",
  email: "kaushalwaykole@gmail.com",
  location: "Pune, Maharashtra, India",
  github: "https://github.com/StealthPanther",
  linkedin: "https://www.linkedin.com/in/kaushal-waykole-1a1857254?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resume: "/resume.pdf",
};

export const aboutMe = {
  tagline: "Engineering with Purpose",
  intro: "I'm a B.E. Computer Engineering student at PICT with hands-on experience in building full-stack web applications using React, Next.js, FastAPI, and MongoDB.",
  paragraphs: [
    "My journey in software engineering started with a fascination for how digital systems solve real-world problems. Today, I focus on building scalable web applications, designing robust architectures, and creating seamless user experiences.",
    "I'm passionate about backend development, AI-powered applications, and solving real-world problems through software development. I thrive in environments where I can tackle complex technical challenges, collaborate with driven teams, and continuously learn new paradigms."
  ],
  education: {
    degree: "B.E. Computer Engineering",
    year: "Expected 2027"
  },
  focus: {
    title: "Full Stack & AI",
    stack: "Next.js, FastAPI, MongoDB"
  },
  goal: "To join a forward-thinking engineering team where I can contribute to impactful products while continuing to grow as a technical leader."
};

export const techStack = [
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React.js", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "FastAPI", "Python", "C++"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "SQL"],
  },
  {
    title: "Core Concepts",
    icon: Code2,
    skills: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks"],
  },
  {
    title: "DevOps & Cloud",
    icon: Terminal,
    skills: ["Git", "GitHub", "Docker (Basic)", "Linux (Basic)", "AWS (Basics)", "Vercel", "Render"],
  },
  {
    title: "AI Integration",
    icon: Wrench,
    skills: ["OpenAI API", "Gemini API", "LLM Integration", "VS Code"],
  },
];

export const projects = [
  {
    title: "AI Career Navigator",
    description: "Built a full-stack AI platform using Next.js, FastAPI, and MongoDB for resume analysis and personalized career guidance. Integrated LLM APIs to generate skill-gap analysis, learning roadmaps, and AI-powered chatbot responses.",
    technologies: ["Next.js", "FastAPI", "MongoDB", "LLM APIs", "Vercel", "Render"],
    githubUrl: "https://github.com/StealthPanther/ai-career-navigator.git",
    liveUrl: "https://ai-career-navigator-wine.vercel.app/dashboard",
    imageUrl: "/ai_career_navigator.png",
    featured: true,
  },
  {
    title: "PLUGchat",
    description: "Developed an AI chatbot SaaS platform enabling businesses to integrate AI assistants into their websites. Implemented Gemini API integration, secure authentication, lead capture functionality, and analytics dashboard.",
    technologies: ["Next.js", "Gemini API", "Backend APIs"],
    githubUrl: "https://github.com/StealthPanther/PLUGchat.git",
    liveUrl: "https://plugchat-ashy.vercel.app/",
    imageUrl: "/plugchat.png",
    featured: true,
  }
];

export const experience = [
  {
    title: "Participant",
    company: "Mastercard Code for Change 2.0",
    period: "2025",
    description: [
      "Collaborated in a team to prototype a technology solution for real-world challenges.",
    ],
  }
];

export const certifications = [
  {
    title: "Web Developer Bootcamp",
    issuer: "Udemy",
    date: "2023",
    url: "#",
  }
];

export const profiles = {
  leetcode: {
    url: "#",
    stats: "Active Problem Solver"
  },
  geeksforgeeks: {
    url: "#",
    stats: "Active Learner"
  }
};
