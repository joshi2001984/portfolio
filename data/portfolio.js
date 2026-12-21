export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const EMAIL = "joshimaya984@gmail.com";
export const GITHUB_URL = "https://github.com/joshi2001984";

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#expertise" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const snapshot = [
  {
    label: "Current Role",
    title: "Junior MERN Stack Developer",
    meta: "Ekarigar Technologies, Noida · 1.5 Years",
    primary: true,
  },
  {
    label: "Core Stack",
    title: "MERN, Next.js & SQL",
    meta: "React.js · Node.js · Express.js · MongoDB · SQL",
    primary: false,
  },
  {
    label: "Status",
    title: "Open to Opportunities",
    meta: "Full-stack & frontend roles · Collaborations",
    primary: false,
  },
];

export const capabilities = [
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end applications built with Next.js, React.js, Node.js, and Express.js—from responsive forms to server logic and email workflows.",
    tags: ["Next.js", "React.js", "Node.js", "Nodemailer"],
  },
  {
    title: "Modern UI & Interactions",
    description:
      "Clean, mobile-first interfaces with smooth scroll animations, accessible layouts, and reusable component architecture.",
    tags: ["Tailwind CSS", "Framer Motion", "GSAP", "Redux"],
  },
  {
    title: "APIs & Databases",
    description:
      "RESTful API integration paired with structured relational schemas and flexible NoSQL data models for reliable production apps.",
    tags: ["REST APIs", "SQL", "MongoDB", "Mongoose"],
  },
  {
    title: "Production & Client Delivery",
    description:
      "Hands-on experience shipping client sites, deploying to Vercel and cPanel, collaborating via Git, and adapting across project stacks.",
    tags: ["GitHub", "Postman", "Vercel", "cPanel"],
  },
];

export const skillCategories = [
  {
    title: "Frontend Development",
    icon: "layout",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "HTML5/CSS3"],
  },
  {
    title: "Backend Development",
    icon: "server",
    skills: ["Node.js", "Express.js", "RESTful APIs", "Nodemailer"],
  },
  {
    title: "Database & Cloud",
    icon: "database",
    skills: ["MongoDB", "SQL", "Mongoose", "Deployment (Vercel, cPanel)"],
  },
  {
    title: "Mobile & Other",
    icon: "smartphone",
    skills: ["Ionic + Angular", "WordPress", "CodeIgniter"],
  },
];

export const experiences = [
  {
    title: "Junior MERN Stack Developer",
    company: "Ekarigar Technologies, Noida",
    period: "1 Year 6 Months",
    description:
      "Contributing to full-stack web development using MongoDB, Express, React, and Node.js. Focused on building scalable and maintainable web solutions.",
    icon: "briefcase",
  },
  {
    title: "6 Months Training",
    company: "Ziion Technology, Mohali",
    period: "6 Months",
    description:
      "Intensive training in MERN stack development, gaining hands-on experience with modern web technologies and industry standards.",
    icon: "graduation",
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Govt. P.G. College, Ambala",
    period: "2020 - 2023",
    location: "Ambala, Haryana",
    description:
      "Completed undergraduate studies with a focus on computer applications, programming fundamentals, and database management.",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "BSEH",
    period: "2019 - 2020",
    location: "Haryana, India",
    description:
      "Completed higher secondary education with a focus on core academic subjects.",
  },
  {
    degree: "Secondary (10th)",
    institution: "BSEH",
    period: "2017 - 2018",
    location: "Haryana, India",
    description: "Completed foundational secondary education.",
  },
];

export const featuredProjects = [
  {
    id: "project-foodie",
    title: "FOODIE",
    description:
      "A Next.js-based restaurant website that allows users to explore menus and book tables online. Featuring SQL database integration and automated confirmation emails.",
    tech: ["Next.js", "Node.js", "SQL", "Nodemailer", "Tailwind CSS"],
    link: "https://foodie-delta-one.vercel.app/",
    image: "/foodie.png",
  },
  {
    id: "project-hyve-ai",
    title: "HYVE AI",
    description:
      "A modern animated UI project featuring smooth transitions and responsive design to deliver an interactive and visually engaging user experience.",
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    link: "https://hyve-topaz.vercel.app/",
    image: "/hyve.png",
  },
  {
    id: "project-tripo",
    title: "TRIPO",
    description:
      "A Next.js-based travel website that generates personalized trip itineraries based on user journey details and sends the customized plan directly to their email.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "Nodemailer"],
    link: "https://tripo-kohl.vercel.app/",
    image: "/tripo.png",
  },
];

export const liveProjects = [
  {
    company: "E-karigar Technologies",
    badge: "08/2025 - Present · Client & Internal Work",
    items: [
      {
        title: "LexiRating.com",
        type: "Web App",
        summary:
          "Maintained the Next.js frontend and enhanced website functionality with new features.",
        tech: ["Next.js", "MongoDB"],
        link: "https://lexirating.com",
      },
      {
        title: "Cinema Merger Game",
        type: "Web Simulation",
        summary:
          "Developed a business simulation game with a facilitator console and support for virtual gameplay.",
        tech: ["Next.js", "SQL"],
      },
      {
        title: "E-karigar Project Management Tool",
        type: "Internal Tool",
        summary:
          "Worked on paid/unpaid leave selection and user/project summary modules.",
        tech: ["CodeIgniter", "MySQL"],
      },
      {
        title: "Just a Little Om",
        type: "WordPress Site",
        summary:
          "Developed and launched a WordPress website using plugins to deliver the required website functionality.",
        tech: ["WordPress"],
        link: "https://justalittleom.com",
      },
    ],
  },
  {
    company: "Ziion Technology",
    badge: "02/2025 - 07/2025 · Internship",
    items: [
      {
        title: "Company Website Frontend",
        type: "Frontend",
        summary:
          "Contributed to the company website frontend using React.js, building responsive UI pages.",
        tech: ["React.js"],
      },
      {
        title: "Chatbot Interface",
        type: "Frontend + DB",
        summary:
          "Developed an interactive chatbot interface using React.js and MongoDB for storing and managing application data.",
        tech: ["React.js", "MongoDB"],
      },
    ],
  },
];

export const contactInfo = [
  { icon: "mail", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: "phone", label: "Phone", value: "+91-8569903984", href: "tel:+918569903984" },
  {
    icon: "external",
    label: "LinkedIn",
    value: "linkedin.com/in/maya-joshi",
    href: "https://www.linkedin.com/in/maya-joshi-416400254/",
    external: true,
  },
  {
    icon: "code",
    label: "GitHub",
    value: "github.com/joshi2001984",
    href: GITHUB_URL,
    external: true,
  },
];
