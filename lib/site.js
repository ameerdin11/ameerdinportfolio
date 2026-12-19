// ===== Yahan apni details edit karo. Poora portfolio isi file se chalta hai. =====
export const site = {
  name: "Ameer Din",
  title: "Full-stack developer",
  location: "Ghotki, Pakistan",
  email: "your-email@example.com", // <-- apna real email yahan likho
  github: "https://github.com/ameerdin11",
  linkedin: "", // <-- LinkedIn URL likho, khali chhoda to button nahi dikhega
  openToWork: true,
  intro:
    "I build full-stack products and the AI that runs inside them. MERN, Next.js, FastAPI and Kotlin, with applied machine learning and computer vision alongside.",
  about: [
    "I am a BS Computer Science graduate from Sukkur IBA University. My work sits between three areas: web applications, native Android apps and applied machine learning.",
    "I like owning a product end to end, from the database schema to the screen the user taps. I co-founded ROZA, a Pakistani women's fashion brand, and built its Android store myself.",
    "Before software, I ran an independent photography business from 2016 to 2022. It taught me how to work with clients, meet deadlines and care about small visual details.",
  ],
};

export const skills = [
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "JavaScript", "HTML and CSS"] },
  { group: "Backend", items: ["Node.js and Express", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB"] },
  { group: "Mobile", items: ["Kotlin", "Jetpack Compose", "Android e-commerce"] },
  { group: "AI and automation", items: ["Computer vision", "Vision-language models", "n8n workflows", "Microsoft Foundry agents"] },
  { group: "Tooling", items: ["Docker", "Git and GitHub", "Alembic migrations", "Streamlit"] },
];

export const projects = [
  {
    title: "Pharmacy ERP",
    kind: "Full-stack",
    text: "A pharmacy management system with a separate frontend and backend, built to handle day-to-day store operations in one place.",
    stack: ["JavaScript", "Python", "REST API"],
    link: "https://github.com/ameerdin11/pharmacy-erp",
  },
  {
    title: "Inventory and Sales Tracker",
    kind: "Full-stack",
    text: "Manage products, stock, suppliers and sales. FastAPI serves the data, Streamlit is the interface, and Alembic keeps the PostgreSQL schema versioned.",
    stack: ["FastAPI", "Streamlit", "PostgreSQL", "Alembic"],
    link: "https://github.com/ameerdin11/inventory-sales-tracker",
  },
  {
    title: "HRMS with AI assistants",
    kind: "Automation",
    text: "A Human Resource Management System covering employees, leave, attendance and payroll. n8n workflows power natural-language assistants for each module.",
    stack: ["Streamlit", "n8n", "PostgreSQL"],
    link: "https://github.com/ameerdin11/hrms-n8n-streamlit-database-project",
  },
  {
    title: "ROZA Android app",
    kind: "Mobile",
    text: "The e-commerce app for ROZA, a women's fashion brand I co-founded. I designed and built it end to end.",
    stack: ["Kotlin", "Jetpack Compose"],
  },
  {
    title: "Medical imaging VLM benchmark",
    kind: "Machine learning",
    text: "My final year project: benchmarking vision-language models on medical imaging data from Pakistan.",
    stack: ["Python", "Vision-language models", "Computer vision"],
  },
  {
    title: "Local services marketplace",
    kind: "In progress",
    text: "A marketplace for finding plumbers, electricians and tutors, with city filters. Currently under development.",
    stack: ["Next.js", "MongoDB Atlas"],
  },
];

export const experience = [
  {
    role: "Co-founder and Android developer",
    org: "ROZA",
    period: "Ongoing",
    text: "Co-founded a Pakistani women's fashion brand and built its Android e-commerce app from scratch.",
  },
  {
    role: "Python Programming Intern",
    org: "Wisdom Tech",
    period: "Jun 2025 to Jul 2025",
    text: "Two-month internship focused on Python programming.",
  },
  {
    role: "Full Stack Development Intern",
    org: "Borlo Labs",
    period: "Internship",
    text: "Worked on full-stack web development.",
  },
  {
    role: "Photographer",
    org: "Independent business",
    period: "2016 to 2022",
    text: "Covered events and client shoots, handling everything from booking to final delivery.",
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "Sukkur IBA University",
  period: "2022 to 2026",
  note: "Final year project on vision-language models for medical imaging.",
};
