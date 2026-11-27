export const PERSONAL_INFO = {
  name: "Pallavi Bhandari",
  initials: "PB",
  degree: "B.Tech – Computer Science and Engineering (AI/ML)",
  shortDegree: "B.Tech – CSE (AI/ML)",
  year: "2nd Year",
  college: "Mirai School of Technology",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
  shortUniversity: "AKTU",
  expectedGraduation: "2029",
  email: "pallavibhandari072@gmail.com",
  tagline: "Turning ideas into meaningful digital experiences.",
  headline: "CSE (AI/ML) Student | Full-Stack Developer | DSA & Generative AI Enthusiast",
  introduction:
    "Focused on building reliable full-stack applications, strengthening algorithmic problem-solving in C++, and developing practical Generative AI solutions.",
};

export const SOCIAL_LINKS = {
  github: "https://github.com/pallavibhandari07",
  linkedin: "https://www.linkedin.com/in/pallavi-bhandari-8a4921380/",
  leetcode: "https://leetcode.com/u/pallavibhandari07/",
  email: "mailto:pallavibhandari072@gmail.com",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_HIGHLIGHTS = [
  {
    label: "Degree",
    value: "B.Tech – CSE (AI/ML)",
    detail: "2nd Year · Expected Graduation 2029",
  },
  {
    label: "Institution & University",
    value: "Mirai School of Technology",
    detail: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
  },
  {
    label: "Engineering",
    value: "Full-Stack & APIs",
    detail: "React, Vite, Node.js, Express.js & MongoDB",
  },
  {
    label: "Algorithms & AI",
    value: "C++ DSA · GenAI & RAG",
    detail: "LangChain, Gemini API & ChromaDB",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming",
    iconKey: "code",
    items: ["C++", "Python", "JavaScript"],
  },
  {
    title: "Frontend",
    iconKey: "layout",
    items: ["HTML", "CSS", "React", "Vite"],
  },
  {
    title: "Backend",
    iconKey: "server",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    iconKey: "database",
    items: ["MongoDB"],
  },
  {
    title: "AI / Generative AI",
    iconKey: "sparkles",
    items: [
      "LangChain",
      "Gemini API",
      "Retrieval-Augmented Generation (RAG)",
      "ChromaDB",
    ],
  },
  {
    title: "Core Areas",
    iconKey: "cpu",
    items: [
      "Data Structures and Algorithms",
      "Problem-Solving",
      "Full-Stack Development",
    ],
  },
  {
    title: "Tools",
    iconKey: "wrench",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "hr-policy-assistant",
    title: "HR Policy Assistant",
    category: "AI / RAG",
    roleLabel: "Individual Project",
    description:
      "An evidence-grounded Retrieval-Augmented Generation (RAG) system built with FastAPI, LangChain, Gemini API, and ChromaDB. Answers HR policy questions with page citations and strictly returns \"Not found\" when evidence is absent.",
    techStack: ["Python", "FastAPI", "LangChain", "Gemini API", "ChromaDB"],
    githubUrl: "https://github.com/pallavibhandari07/hr-policy-assistant",
    liveUrl: null,
    image: "/projects/hr-policy-assistant.webp",
    imageAlt: "HR Policy Assistant dark interface answering a leave policy query with page citations",
    previewType: "image",
  },
  {
    id: "event-venue-booking-system",
    title: "Event & Venue Booking System",
    category: "Full-Stack",
    roleLabel: "Individual Project",
    description:
      "Full-stack campus and community venue management platform built with Node.js, Express.js, MongoDB, and EJS using MVC architecture. Includes role-based authentication, booking conflict checks, maintenance blocking, and admin approval workflows.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "CSS3"],
    githubUrl: "https://github.com/pallavibhandari07/event-venue-booking-system",
    liveUrl: null,
    image: null,
    previewType: "venue",
  },
  {
    id: "showtime-tv-finder",
    title: "ShowTime — TV Show Finder",
    category: "Frontend",
    roleLabel: "Individual Project",
    description:
      "Responsive React Single-Page Application powered by the TVMaze REST API. Features dynamic series browsing, real-time search, genre filtering, embedded cast rosters, and client-side routing via React Router.",
    techStack: ["React", "Vite", "React Router", "JavaScript", "TVMaze API", "CSS3"],
    githubUrl: "https://github.com/pallavibhandari07/PS6-ShowTime-TV-show-finder",
    liveUrl: null,
    image: null,
    previewType: "showtime",
  },
  {
    id: "crm360-backend",
    title: "CRM360 Backend REST API",
    category: "Backend",
    roleLabel: "Individual Project",
    description:
      "Modular REST API for Customer Relationship Management built with Node.js, Express.js, and MongoDB. Implements JWT authentication, Bcrypt password hashing, MVC separation, and structured 404/error responses.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "REST APIs"],
    githubUrl: "https://github.com/pallavibhandari07/CRM360-Project",
    liveUrl: null,
    image: null,
    previewType: "crm360",
  },
  {
    id: "qr-code-generator",
    title: "Zero-Dependency QR Code Generator",
    category: "Frontend",
    roleLabel: "Individual Project",
    description:
      "100% client-side 2D QR matrix generator built in pure vanilla JavaScript without external libraries. Implements ISO/IEC 18004 encoding, Reed-Solomon error correction, HTML5 Canvas rendering, and high-resolution PNG export.",
    techStack: ["JavaScript", "HTML5 Canvas", "CSS3"],
    githubUrl: "https://github.com/pallavibhandari07/qr-code-generator",
    liveUrl: null,
    image: null,
    previewType: "qrcode",
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    category: "Full-Stack",
    roleLabel: "Collaborative Project · Backend PRs",
    contributionNote:
      "Contributed backend error-handling PRs (Mongoose CastError recovery & centralized JSON 404 handler) and team branch testing.",
    description:
      "Collaborative MERN stack employee directory featuring CRUD operations, search, and filtering. Authored the backend error-handling PRs for Mongoose CastError recovery and centralized JSON 404 route handling.",
    techStack: ["React", "Vite", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/pallavibhandari07/Employee-Management-System",
    liveUrl: "https://employee-management-system-ten-rho.vercel.app",
    image: null,
    previewType: "ems",
  },
];

export const EDUCATION_TIMELINE = [
  {
    level: "Graduation",
    period: "Expected Graduation: 2029",
    status: "Currently in 2nd Year",
    title: "B.Tech – Computer Science and Engineering (AI/ML)",
    institution: "Mirai School of Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    description:
      "Specializing in Artificial Intelligence and Machine Learning while developing practical projects across full-stack web engineering, backend REST APIs, and C++ Data Structures & Algorithms.",
    current: true,
  },
  {
    level: "Senior Secondary (12th)",
    period: "Higher Secondary",
    status: "Completed",
    title: "Class 12th — Senior Secondary Education",
    institution: "Shiksha Bharti Senior Secondary School",
    university: null,
    description:
      "Completed senior secondary schooling, building the analytical and quantitative foundation for computer science engineering.",
    current: false,
  },
  {
    level: "Secondary (10th)",
    period: "Secondary",
    status: "Completed",
    title: "Class 10th — Secondary Education",
    institution: "Shiksha Bharti Senior Secondary School",
    university: null,
    description:
      "Completed secondary education with an early interest in mathematics, logic, and computing.",
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: "EGICZ1448",
    title: "Web Development",
    issuer: "EdiGlobe",
    completionDate: "04 September 2026",
    certificateId: "EGICZ1448",
    pdfUrl: "/certificates/EdiGlobe-Certificate-Pallavi-Bhandari-EGICZ1448.pdf",
    previewImage: "/certificates/ediglobe-certificate-preview.png",
    summary:
      "Verified completion of structured training in Web Development covering core frontend and web application fundamentals.",
  },
];

export const DEVELOPER_PROFILES = [
  {
    name: "GitHub",
    handle: "@pallavibhandari07",
    url: "https://github.com/pallavibhandari07",
    description:
      "Explore my source code, full-stack applications, Generative AI experiments, and open-source pull requests.",
    cta: "View Repositories",
    accent: "from-zinc-200/15 to-zinc-400/5",
    iconKey: "github",
  },
  {
    name: "LinkedIn",
    handle: "Pallavi Bhandari",
    url: "https://www.linkedin.com/in/pallavi-bhandari-8a4921380/",
    description:
      "Connect with me for software engineering internships, hackathon collaborations, and technical discussions.",
    cta: "Connect on LinkedIn",
    accent: "from-sky-500/15 to-blue-600/5",
    iconKey: "linkedin",
  },
  {
    name: "LeetCode",
    handle: "@pallavibhandari07",
    url: "https://leetcode.com/u/pallavibhandari07/",
    description:
      "Follow my ongoing practice in Data Structures, Algorithms, and problem-solving primarily using C++.",
    cta: "View Profile",
    accent: "from-amber-500/15 to-orange-500/5",
    iconKey: "leetcode",
  },
];
