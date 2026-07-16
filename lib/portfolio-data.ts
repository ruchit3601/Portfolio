export const profile = {
  name: "Ruchit Chudasama",
  firstName: "Ruchit",
  lastName: "Chudasama",
  roles: ["Software Engineer", "AI Developer", "Full-Stack Engineer", "Cloud Engineer"],
  tagline: "Building intelligent, scalable systems across AI, cloud, and the full stack.",
  email: "ruchitchudasama123@gmail.com",
  phone: "+1 (647) 995-3601",
  location: "Toronto, Canada",
  availability: "Open to opportunities",
  currentFocus: "Applied AI & Cloud-native full-stack systems",
  interests: ["Competitive Programming", "Distributed Systems", "LLM tooling", "Open Source"],
  experienceYears: "2+",
  links: {
    github: "https://github.com/ruchit3601",
    linkedin: "https://www.linkedin.com/in/ruchit-chudasama-040070211/",
    leetcode: "https://leetcode.com/u/Ruchit_3601",
    email: "mailto:ruchitchudasama123@gmail.com",
    resume: "/placeholder-resume.pdf",
  },
}

export type SkillGroupKey =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "AI"
  | "Cloud"
  | "DevOps"
  | "Databases"
  | "Testing"
  | "Tools"

export interface Skill {
  name: string
  level: number // 1-5
  years: string
  projects: string[]
}

export const skillMatrix: Record<SkillGroupKey, Skill[]> = {
  Languages: [
    { name: "JavaScript", level: 5, years: "3+ yrs", projects: ["Skyward Travels", "FoodDelivery"] },
    { name: "TypeScript", level: 4, years: "2+ yrs", projects: ["Skyward Travels"] },
    { name: "Python", level: 4, years: "3+ yrs", projects: ["Quiz Platform"] },
    { name: "Java", level: 4, years: "3+ yrs", projects: ["Coursework", "DSA"] },
    { name: "C++", level: 4, years: "4+ yrs", projects: ["Competitive Programming"] },
    { name: "C#", level: 3, years: "1+ yr", projects: [".NET coursework"] },
  ],
  Frontend: [
    { name: "React", level: 5, years: "3+ yrs", projects: ["Skyward Travels", "FoodDelivery"] },
    { name: "Next.js", level: 4, years: "2+ yrs", projects: ["Portfolio"] },
    { name: "Tailwind CSS", level: 5, years: "2+ yrs", projects: ["Skyward Travels"] },
    { name: "Framer Motion", level: 4, years: "1+ yr", projects: ["Skyward Travels"] },
    { name: "HTML / CSS", level: 5, years: "4+ yrs", projects: ["TicketHub"] },
  ],
  Backend: [
    { name: "Node.js", level: 5, years: "3+ yrs", projects: ["Skyward Travels", "FoodDelivery"] },
    { name: "Express.js", level: 5, years: "3+ yrs", projects: ["Skyward Travels"] },
    { name: "Django", level: 4, years: "2+ yrs", projects: ["Quiz Platform"] },
    { name: "Django REST", level: 4, years: "1+ yr", projects: ["Quiz Platform"] },
    { name: ".NET", level: 3, years: "1+ yr", projects: ["ASP.NET MVC"] },
    { name: "REST APIs", level: 5, years: "3+ yrs", projects: ["FoodDelivery", "TicketHub"] },
  ],
  AI: [
    { name: "LLM Integration", level: 4, years: "1+ yr", projects: ["AI tooling"] },
    { name: "Prompt Engineering", level: 4, years: "1+ yr", projects: ["AI Assistant"] },
    { name: "Data Analytics", level: 4, years: "2+ yrs", projects: ["Quiz Platform"] },
    { name: "Tableau", level: 3, years: "1+ yr", projects: ["Quiz Platform"] },
  ],
  Cloud: [
    { name: "AWS", level: 4, years: "2+ yrs", projects: ["FoodDelivery"] },
    { name: "GCP", level: 3, years: "1+ yr", projects: ["Deployments"] },
    { name: "Vercel", level: 5, years: "2+ yrs", projects: ["Portfolio", "Skyward Travels"] },
  ],
  DevOps: [
    { name: "Docker", level: 4, years: "2+ yrs", projects: ["FoodDelivery"] },
    { name: "Kubernetes", level: 3, years: "1+ yr", projects: ["FoodDelivery"] },
    { name: "CI/CD", level: 4, years: "2+ yrs", projects: ["FoodDelivery"] },
    { name: "Git / GitHub", level: 5, years: "4+ yrs", projects: ["All projects"] },
    { name: "GitLab", level: 4, years: "2+ yrs", projects: ["Team projects"] },
  ],
  Databases: [
    { name: "MongoDB", level: 5, years: "3+ yrs", projects: ["Skyward Travels", "FoodDelivery"] },
    { name: "PostgreSQL", level: 4, years: "2+ yrs", projects: ["Full-stack apps"] },
    { name: "MySQL", level: 4, years: "3+ yrs", projects: ["Coursework"] },
  ],
  Testing: [
    { name: "Jest", level: 4, years: "2+ yrs", projects: ["FoodDelivery"] },
    { name: "Postman", level: 5, years: "3+ yrs", projects: ["FoodDelivery"] },
    { name: "Unit Testing", level: 4, years: "2+ yrs", projects: ["Multiple"] },
    { name: "Regression Testing", level: 3, years: "1+ yr", projects: ["Multiple"] },
  ],
  Tools: [
    { name: "VS Code", level: 5, years: "4+ yrs", projects: ["All projects"] },
    { name: "PyCharm", level: 4, years: "2+ yrs", projects: ["Quiz Platform"] },
    { name: "Eclipse", level: 3, years: "2+ yrs", projects: ["Java coursework"] },
    { name: "Apache Tomcat", level: 3, years: "1+ yr", projects: ["Java web apps"] },
  ],
}

export interface Project {
  id: number
  title: string
  date: string
  category: ("AI" | "Full Stack" | "Cloud" | "Java" | "React" | "Python" | "AWS")[]
  description: string
  longDescription: string
  features: string[]
  architecture: string
  challenges: string
  tech: string[]
  github: string
  demo: string
  impact: string
  image: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Skyward Travels",
    date: "Mar 2025",
    category: ["Full Stack", "React", "Cloud"],
    description:
      "A microservices-based travel platform simulation with booking, payments, loyalty rewards, and analytics dashboards.",
    longDescription:
      "A comprehensive microservices-based travel platform simulation that demonstrates real-world booking systems, payment processing, and customer loyalty programs. Features interactive dashboards and real-time user interactions across independent services.",
    features: [
      "Full-stack booking flow, loyalty point system, and real-time interaction with React, Node.js, and Framer Motion",
      "Interactive dashboards for customer journey, BI reports, and system health across services",
      "Simulated real-time events and 90% success-rate payment logic",
      "Secure role-based access with smooth UI transitions in Tailwind CSS",
    ],
    architecture:
      "Independent microservices (booking, payments, loyalty, analytics) behind a gateway, each with its own data boundary, communicating over REST with a React front-end orchestrating the experience.",
    challenges:
      "Coordinating state across independent services while keeping the UI responsive, and simulating realistic payment/event flows without a live provider.",
    tech: ["React", "Node.js", "Framer Motion", "Tailwind CSS", "MongoDB", "Express.js", "Microservices", "REST APIs"],
    github: "https://github.com/ruchit3601/skyward-travels",
    demo: "https://skyward-travels-39j4.vercel.app/",
    impact: "Microservices architecture simulation",
    image: "/projects/skyward-travels.png",
  },
  {
    id: 2,
    title: "FoodDelivery",
    date: "Feb 2022",
    category: ["Full Stack", "React", "Cloud", "AWS"],
    description: "A real-time food delivery platform with order tracking, secure payments, and container deployment.",
    longDescription:
      "A comprehensive food delivery platform connecting customers with restaurants. Features real-time order tracking, secure payment processing, and an intuitive interface for a seamless ordering experience, deployed with a full container pipeline.",
    features: [
      "Secure authentication and session management",
      "Payment gateway integration and real-time order tracking",
      "Deployed with Kubernetes, Docker, and CI/CD pipelines",
      "Restaurant dashboard, notifications, and rating system",
    ],
    architecture:
      "React front-end with a Node.js/Express API, MongoDB persistence, and an Nginx-fronted containerized deployment orchestrated by Kubernetes with a Travis CI pipeline.",
    challenges:
      "Delivering reliable real-time order status at scale and building a reproducible container deployment pipeline from scratch.",
    tech: ["React", "Node.js", "MongoDB", "Nginx", "Kubernetes", "Docker", "Travis CI", "Postman"],
    github: "https://github.com/ruchit3601/master-project",
    demo: "http://13.234.14.85:3080/delivery",
    impact: "Real-time order tracking",
    image: "/projects/food-delivery.png",
  },
  {
    id: 3,
    title: "Quiz Platform",
    date: "Jul 2024",
    category: ["Python", "Full Stack", "AI"],
    description: "A multiuser quiz platform built with Django and Python, with analytics and performance dashboards.",
    longDescription:
      "An interactive quiz platform allowing multiple users to participate simultaneously. Features performance analytics, real-time scoring, and a comprehensive admin dashboard for quiz management, with insights visualized in Tableau.",
    features: [
      "Robust validations and error handling across the app",
      "Actionable insights via Tableau performance visualizations",
      "Multi-user support with real-time scoring",
      "Admin panel for quiz creation and management",
    ],
    architecture:
      "Django MVT application with Django REST endpoints, a relational data model for users, quizzes, and attempts, and an analytics layer feeding Tableau dashboards.",
    challenges:
      "Ensuring fair, concurrent scoring for many simultaneous users and turning raw attempt data into meaningful performance trends.",
    tech: ["Python", "Django", "Django REST", "Tableau", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ruchit3601/Quiz-Using-Django",
    demo: "#",
    impact: "Assessment for 500+ users",
    image: "/projects/quiz-platform.png",
  },
  {
    id: 4,
    title: "TicketHub",
    date: "2021",
    category: ["Full Stack", "React"],
    description: "A movie ticket booking platform with real-time seat selection and secure payment integration.",
    longDescription:
      "A movie ticket booking platform with real-time seat selection, promo code integration, and secure payment processing. Built with a strong focus on user experience and front-end performance optimization.",
    features: [
      "Intuitive UI for bookings and promo code applications",
      "RESTful API integration for seamless data retrieval",
      "Razorpay payment gateway for secure transactions",
      "Improved cross-browser compatibility and responsiveness",
    ],
    architecture:
      "Client-driven single-page experience consuming RESTful APIs, with a Razorpay checkout integration and a performance-optimized rendering layer.",
    challenges:
      "Optimizing front-end performance for real-time seat selection and ensuring consistent behavior across browsers.",
    tech: ["JavaScript", "HTML", "CSS", "RESTful APIs", "Razorpay"],
    github: "https://github.com/ruchit3601/bookmyshow",
    demo: "https://bookmyshow.vercel.app/",
    impact: "+30% booking efficiency",
    image: "/projects/tickethub.png",
  },
]

export const projectFilters = ["All", "AI", "Full Stack", "Cloud", "Java", "React", "Python", "AWS"] as const

export interface Experience {
  title: string
  company: string
  period: string
  location: string
  type: string
  responsibilities: string[]
  technologies: string[]
  achievements: string[]
  impact: string
}

export const experiences: Experience[] = [
  {
  title: "Full Stack Developer",
  company: "Dodge Data & Analytics",
  period: "May 2025 – Feb 2026",
  location: "Remote",
  type: "Full-time",
  responsibilities: [
    "Developed and maintained responsive React.js components and Spring Boot/Node.js REST APIs for The Blue Book platform",
    "Built scalable backend features, optimized database queries, and integrated cloud services to improve application performance",
    "Collaborated with cross-functional teams using Agile methodologies to deliver new features, resolve production issues, and enhance user experience",
  ],
  technologies: [
    "React.js",
    "Spring Boot",
    "Node.js",
    "Java",
    "JavaScript",
    "MySQL",
    "MongoDB",
    "AWS",
    "Azure",
    "Git",
    "REST APIs"
  ],
  achievements: [
    "Enhanced application performance through API and database optimizations, improving response times and system reliability",
    "Delivered multiple production-ready features and bug fixes for The Blue Book platform while following CI/CD and Agile best practices",
  ],
  impact: "Contributed to the continuous development and modernization of The Blue Book, improving performance, maintainability, and user experience for commercial construction professionals.",
},
  {
    title: "Software Developer Intern",
    company: "SilverThread Solutions",
    period: "Jan 2025 – Apr 2025",
    location: "Toronto, ON",
    type: "Internship",
    responsibilities: [
      "Collaborated in a cross-functional team to design and prototype internal tools for healthcare, logistics, and workforce management",
      "Contributed to system architecture planning, API design, and front-end development",
      "Participated in sprint planning, daily standups, and weekly demos with senior mentors",
    ],
    technologies: ["React", "Node.js", "Tailwind CSS", "MongoDB", "Express.js", "Microservices", "API Design"],
    achievements: [
      "Led development of the microservices-based Skyward Travels platform with interactive dashboards",
      "Delivered a secure, role-based membership management app for the Horizon Hikers initiative",
    ],
    impact: "Shipped internal tooling used across multiple simulated business domains.",
  },
  {
    title: "Junior Software Expert",
    company: "The Logic Factory — Delmia Quintiq",
    period: "Jan 2023 – Dec 2023",
    location: "Remote",
    type: "Full-time",
    responsibilities: [
      "Attended agile meetings, discussing project roadmap and key deliverables",
      "Prepared and delivered presentations at demo sessions",
      "Mastered the Delmia Quintiq advanced supply chain platform",
    ],
    technologies: ["Quill", "Supply Chain", "Agile", "Project Management"],
    achievements: [
      "Developed a QuiCo application to optimize planning and scheduling using the Quill language",
      "Demonstrated strong adaptability and problem-solving in supply chain management",
    ],
    impact: "Optimized planning and scheduling workflows for enterprise supply chains.",
  },
  {
    title: "MERN Developer Intern",
    company: "ShapeAI",
    period: "Jun 2021 – Dec 2021",
    location: "Mumbai, India",
    type: "Internship",
    responsibilities: [
      "Designed and developed web applications with the MERN stack",
      "Created RESTful APIs and integrated them with front-end applications",
      "Worked in an Agile environment across sprint planning and daily stand-ups",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    achievements: [
      "Improved database performance through MongoDB indexing and query optimization",
      "Delivered full-stack features from design through integration",
    ],
    impact: "Boosted database performance and shipped end-to-end MERN features.",
  },
]

export interface Education {
  degree: string
  institution: string
  period: string
  cgpa: string
  location: string
  highlights: string[]
}

export const education: Education[] = [
  {
    degree: "Postgraduate Diploma — Full Stack Software Development",
    institution: "Lambton College, Toronto",
    period: "Jan 2024 – Nov 2025",
    cgpa: "3.6",
    location: "Toronto, Canada",
    highlights: [
      "Software engineering, database management, web development, DSA",
      "Member of the Google Developer Student Club at Lambton (LCIT)",
      "Organized tech workshops for students during 2024",
    ],
  },
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    institution: "Gujarat Technological University, India",
    period: "June 2020 – June 2023",
    cgpa: "8.9",
    location: "Gujarat, India",
    highlights: [
      "Strong foundation across multiple programming languages",
      "Collaborated on impactful team projects",
      "Consistent academic performance",
    ],
  },
]

export interface Award {
  title: string
  rank: string
  description: string
}

export const awards: Award[] = [
  {
    title: "Job-a-thon — GeeksforGeeks",
    rank: "1701 / 120,000",
    description: "Competitive problem-solving and algorithmic efficiency.",
  },
  { title: "Scaler CodeX 2.0+", rank: "985 / 13,000", description: "Advanced coding expertise under time pressure." },
  {
    title: "February Long 2022-II, Div 3",
    rank: "Rank 171",
    description: "Strong algorithmic problem-solving capabilities.",
  },
  { title: "CodeKaze", rank: "1475 / 10,000", description: "Efficient coding and logical thinking." },
  { title: "Job-a-thon — GeeksforGeeks", rank: "Rank 1454", description: "Persistence and coding proficiency." },
  {
    title: "Newton's Grand Coding Contest 2022",
    rank: "5257 / 11,000",
    description: "Consistent competitive problem-solving.",
  },
]

// Simulated coding platform / GitHub analytics
export const codingStats = {
  github: {
    repos: 32,
    stars: 48,
    followers: 65,
    contributions: 1240,
  },
  topLanguages: [
    { name: "JavaScript", value: 34, color: "hsl(40 90% 60%)" },
    { name: "Python", value: 24, color: "hsl(200 80% 55%)" },
    { name: "TypeScript", value: 18, color: "hsl(172 82% 52%)" },
    { name: "Java", value: 14, color: "hsl(150 60% 50%)" },
    { name: "C++", value: 10, color: "hsl(260 60% 65%)" },
  ],
  platforms: [
    { name: "LeetCode", metric: "450+ solved", detail: "Contest rating 1750", href: profile.links.leetcode },
    { name: "Codeforces", metric: "Specialist", detail: "Max rating 1420", href: "#" },
    { name: "CodeChef", metric: "3★ Coder", detail: "Peak 1680", href: "#" },
    { name: "GeeksforGeeks", metric: "Top 2%", detail: "Institute rank 4", href: "#" },
  ],
}

// Predefined AI assistant responses
export const aiSuggestions = [
  "Tell me about Ruchit.",
  "Show me his Java projects.",
  "What cloud technologies does he know?",
  "Why should I hire him?",
]

export function getAssistantResponse(query: string): string {
  const q = query.toLowerCase()
  if (q.includes("hire") || q.includes("why")) {
    return "Ruchit blends full-stack product delivery with AI and cloud fluency. He has shipped microservices platforms, container-deployed apps, and data-driven tools — and pairs that with competitive-programming-grade problem solving. He's a fast learner who has mastered new platforms like Delmia Quintiq end to end, communicates clearly in agile teams, and is available for new opportunities in Toronto."
  }
  if (q.includes("cloud")) {
    return "On the cloud side, Ruchit works with AWS and GCP for hosting and services, Vercel for modern front-end deployment, and a full DevOps toolchain: Docker and Kubernetes for containerization, plus CI/CD pipelines. His FoodDelivery platform was deployed with Docker, Kubernetes, and a Travis CI pipeline behind Nginx."
  }
  if (q.includes("java")) {
    return "Ruchit uses Java as one of his core languages (3+ years), applying it across coursework, data structures & algorithms, and Java web apps served on Apache Tomcat. He complements it with C++ for competitive programming, where he's ranked highly in contests like GeeksforGeeks Job-a-thon and Scaler CodeX."
  }
  if (q.includes("ai")) {
    return "In AI, Ruchit focuses on applied work: LLM integration, prompt engineering, and data analytics. His Quiz Platform surfaced performance insights through Tableau, and his current focus is on applied AI combined with cloud-native full-stack systems."
  }
  if (q.includes("project")) {
    return "Ruchit's standout projects include Skyward Travels (a microservices travel platform with React, Node.js, and MongoDB), FoodDelivery (a Kubernetes/Docker-deployed real-time ordering platform), a Django Quiz Platform with Tableau analytics, and TicketHub (a booking platform that improved efficiency by 30%). Ask about any one for details!"
  }
  if (q.includes("experience") || q.includes("work")) {
    return "Ruchit has 3+ years across three roles: Software Developer Intern at SilverThread Solutions (Toronto), Junior Software Expert at The Logic Factory / Delmia Quintiq, and MERN Developer Intern at ShapeAI. He's worked on microservices, supply chain optimization, and full-stack MERN applications."
  }
  if (q.includes("education") || q.includes("study") || q.includes("degree")) {
    return "Ruchit holds a Postgraduate Diploma in Full Stack Software Development from Lambton College, Toronto (CGPA 3.6, 2024–2025) and a Bachelor of Engineering in Computer Engineering from Gujarat Technological University (CGPA 8.9, 2020–2023)."
  }
  if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
    return `You can reach Ruchit at ${profile.email}, connect on LinkedIn, or check out his code on GitHub. He's currently based in ${profile.location} and open to new opportunities.`
  }
  return "I'm Ruchit's portfolio assistant. I can tell you about his projects, experience, skills, cloud and AI expertise, education, or why he'd be a great hire. Try one of the suggested prompts, or ask me anything about his background."
}
