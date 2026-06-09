export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
};

export type ProjectItem = {
  name: string;
  year: string;
  type: string;
  description: string;
  contribution: string;
  technologies: string[];
  repository?: string;
  liveUrl?: string;
};

export type AchievementItem = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export type CertificationItem = {
  title: string;
  completed: string;
  provider: string;
  certificateFile: string;
  certificateName: string;
};

export const profile = {
  name: "Christy Kingsley",
  role: "Software Engineer & Business Intelligence Analyst",
  shortRole: "Software Engineering Graduate",
  image: "/img/home_image.jpeg",
  email: "christy.tck@gmail.com",
  location: "Sri Lanka",
  github: "https://github.com/IT22051448",
  linkedin: "https://www.linkedin.com/in/christy-kingsley-062b98341/",
  resume: "/img/Christy Kingsley_Latest CV.pdf",
  resumeFileName: "Christy Kingsley_Latest CV.pdf",
  heroIntroduction:
    "Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT) with professional experience spanning software development, data analytics, business intelligence, and financial services. Currently a Business Intelligence Analyst at London Stock Exchange Group (LSEG), where I design dashboards, automations, and data-driven solutions that improve efficiency and support better decision-making. My background combines technical engineering with hands-on operational experience in KYC, transaction monitoring, and process automation — enabling me to bridge business requirements with reliable, user-friendly technology.",
  introduction:
    "Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT), one of Sri Lanka’s leading higher education institutions. I possess professional experience spanning software development, data analytics, business intelligence, process automation, transaction monitoring, KYC operations, and broader financial services functions. Currently, I work as a Business Intelligence Analyst at London Stock Exchange Group (LSEG), where I support business and operational teams by designing and developing dashboards, automations, data-driven insights, and software solutions that improve efficiency, enhance decision-making, and streamline business processes. My background combines technical expertise with operational and analytical experience, enabling me to bridge the gap between business requirements and technology-driven solutions",
  about:
    "My background combines software engineering knowledge with hands-on business intelligence and operations experience. Through university projects, I have worked with full-stack development, microservices, cloud deployment, system design, testing, and data-driven applications. At work, I build Power BI dashboards, Power Apps solutions, Power Automate flows, data models, and operational reporting tools for KYC teams.",
};

export const aboutSections = {
  academic: {
    title: "Academic foundation",
    eyebrow: "Education",
    image: "/img/sliit_image.jpeg",
    imageAlt: "SLIIT campus",
    imagePosition: "center 15%",
    imageScale: 0.82,
    imageWidth: "280px",
    imageHeight: "340px",
    content: [
      "I am a Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT), where I built a strong foundation in programming, system design, databases, distributed systems, and secure software development.",
      "Through university projects, I gained hands-on experience with full-stack development, microservices architecture, cloud deployment, containerisation, testing, and data-driven applications — including team-based final-year research and individual software projects.",
      "My academic journey strengthened both my technical depth and my ability to collaborate, document solutions, and deliver software that meets real requirements.",
    ],
  },
  work: {
    title: "Professional experience",
    eyebrow: "Career",
    image: "/img/hsbc_image.jpeg",
    imageAlt: "Professional work environment",
    imagePosition: "center 12%",
    imageScale: 0.82,
    imageWidth: "360px",
    imageHeight: "340px",
    content: [
      "I began my professional career in financial-services operations at HSBC, where I developed attention to detail, risk awareness, communication, quality control, and stakeholder-management skills in transaction monitoring and compliance.",
      "I later joined London Stock Exchange Group (LSEG), progressing from KYC operations into business intelligence — combining operational knowledge with data analysis, low-code development, automation, and reporting.",
      "Today I build Power BI dashboards, Power Apps solutions, Power Automate flows, data models, and operational reporting tools that help teams make better decisions and work more efficiently.",
    ],
  },
};

export const softSkillCertifications: CertificationItem[] = [
  {
    title: "Communication Foundations",
    completed: "May 2026",
    provider: "LinkedIn Learning",
    certificateFile: "/img/Communication_Foundations_Certificate.png",
    certificateName: "Communication_Foundations_Certificate.png",
  },
  {
    title: "Leadership Foundations",
    completed: "May 2026",
    provider: "LinkedIn Learning",
    certificateFile: "/img/Leadership_Foundations_Certificate.png",
    certificateName: "Leadership_Foundations_Certificate.png",
  },
];

export const technicalSkillCertifications: CertificationItem[] = [
  {
    title: "Power BI Desktop for Business Intelligence",
    completed: "May 2026",
    provider: "Udemy",
    certificateFile: "/img/PowerBI_Certificate.jpg",
    certificateName: "PowerBI_Certificate.jpg",
  },
];

export const stats = [
  { value: "3.32", label: "Cumulative GPA" },
  { value: "3+", label: "Years of professional experience" },
  { value: "3", label: "Featured software projects" },
  { value: "20+", label: "Tools and technologies" },
];

export const skillGroups = [
  {
    title: "Programming",
    skills: [
      "Java",
      "Python",
      "C",
      "C++",
      "Kotlin",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Go",
      "Gin",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "WebSocket",
    ],
  },
  {
    title: "Data & Databases",
    skills: [
      "Power BI",
      "DAX",
      "Power Query",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Redis",
    ],
  },
  {
    title: "Cloud, DevOps & Tools",
    skills: [
      "Docker",
      "Kubernetes",
      "Git",
      "GitHub",
      "Render",
      "Graphviz",
      "Jira",
      "Linux",
    ],
  },
  {
    title: "Microsoft Power Platform",
    skills: [
      "Power Apps",
      "Power Automate",
      "SharePoint",
      "Advanced Excel",
      "Data Modelling",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "London Stock Exchange Group",
    role: "Business Intelligence Analyst | KYC Operations",
    period: "Aug 2025 – Present",
    location: "Colombo, Sri Lanka",
    summary:
      "Developing data and automation solutions that improve operational reporting, case tracking, attendance visibility, and performance monitoring.",
    highlights: [
      "Designed Power BI dashboards with data models, DAX measures, KPI cards, drill-through pages, and role-based views.",
      "Built Power Apps and Power Automate solutions for operational workflows and reporting processes.",
      "Supported reconciliation, exception reporting, SOP preparation, data governance, and stakeholder decision-making.",
    ],
    technologies: [
      "Power BI",
      "Power Apps",
      "Power Automate",
      "DAX",
      "Power Query",
      "SharePoint",
      "Excel",
    ],
  },
  {
    company: "London Stock Exchange Group",
    role: "Intern, Executive & Senior Executive | KYC Operations",
    period: "Mar 2023 – Aug 2025",
    location: "Colombo, Sri Lanka",
    summary:
      "Supported customer onboarding and KYC due-diligence processes in a regulated financial-services environment.",
    highlights: [
      "Performed identity verification, regulatory checks, risk assessment, and screening for PEP, sanctions, and adverse media risks.",
      "Worked with internal teams, cross-border stakeholders, and clients to resolve data gaps and maintain accurate KYC records.",
      "Contributed to process-improvement and email-to-case automation initiatives using Salesforce and Jira.",
    ],
    technologies: [
      "Salesforce",
      "Jira",
      "KYC",
      "AML",
      "Data Quality",
      "Process Improvement",
    ],
  },
  {
    company: "HSBC Global Service Centre",
    role: "Associate & Analyst | Transaction Monitoring Operations",
    period: "Aug 2021 – Mar 2023",
    location: "Colombo, Sri Lanka",
    summary:
      "Reviewed financial activity and supported transaction-monitoring, sanctions-risk, and regulatory-compliance processes.",
    highlights: [
      "Monitored global financial transactions to identify unusual activity and potential AML or sanctions-related risk.",
      "Escalated higher-risk cases and collaborated with cross-functional teams across multiple regions.",
      "Maintained accuracy, quality, and compliance while working with financial-crime detection tools.",
    ],
    technologies: [
      "Transaction Monitoring",
      "AML",
      "Sanctions Screening",
      "Risk Assessment",
      "Case Review",
    ],
  },
];

export const education = {
  institution: "Sri Lanka Institute of Information Technology (SLIIT)",
  qualification: "BSc (Hons) in Information Technology",
  specialization: "Software Engineering",
  period: "2022 – Awaiting final results",
  cumulativeGpa: "3.32 / 4.00",
  latestSemesterGpa: "3.15 / 4.00",
  relevantModules: [
    "Software Engineering",
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Computer Networks",
    "Operating Systems",
    "Distributed Systems",
    "Software Architecture",
    "Application Frameworks",
    "Secure Software Development",
    "Deep Learning",
  ],
};

export const academicProjects: ProjectItem[] = [
  {
    name: "ArchFind",
    year: "2026",
    type: "Final-year research project | Team of 4",
    description:
      "A pre-deployment decision-support platform for analysing microservice architectures before implementation and deployment.",
    contribution:
      "Developed the Architecture Model Generation and Anti-Pattern Detection module. It converts YAML architecture specifications into graph models, detects structural anti-patterns, visualises findings, provides explanations and suggestions, and supports architecture refinement and re-analysis.",
    technologies: [
      "Go",
      "Gin",
      "PostgreSQL",
      "Redis",
      "YAML",
      "Graphviz",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cytoscape.js",
      "Docker",
    ],
    repository: "https://github.com/GoSim-25-26J-441",
    liveUrl: "https://arcfind.dev/",
  },
  {
    name: "CountryWise",
    year: "2025",
    type: "Individual project",
    description:
      "A responsive country-information application that retrieves and displays dynamic data using the REST Countries API.",
    contribution:
      "Implemented data fetching with RTK Query, state management with Redux Toolkit, responsive interfaces with Tailwind CSS, and component testing with Jest. Deployed the application on Render.",
    technologies: [
      "JavaScript",
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Jest",
      "Tailwind CSS",
      "REST API",
      "Render",
    ],
    repository: "https://github.com/IT22051448/CountryWise",
    liveUrl: "https://country-wise.onrender.com/",
  },
  {
    name: "GrubGo",
    year: "2025",
    type: "University project | Team of 4",
    description:
      "A microservice-based food-delivery platform developed with containerised services and Kubernetes deployment concepts.",
    contribution:
      "Developed the Delivery and Maps services with Google Maps integration, real-time driver tracking, WebSocket status updates, and geocoding-based address support.",
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "Google Maps API",
      "WebSocket",
    ],
    repository: "https://github.com/IT22051448/GrubGo",
  },
];

export const personalProjects: ProjectItem[] = [];

/** @deprecated Use academicProjects or personalProjects */
export const projects = academicProjects;

export const achievements: AchievementItem[] = [
  {
    title: "Dean's List Certificate",
    organization: "SLIIT",
    period: "2024",
    description:
      "Recognised for outstanding academic performance during the second year, second semester of the Software Engineering degree programme.",
  },
  {
    title: "Email-to-Case Automation Initiative",
    organization: "LSEG",
    period: "2024",
    description:
      "Represented the KYC team in an initiative to automate client-email-to-case generation in Salesforce. Contributed to user-story review, test execution, and progress tracking in Jira.",
  },
  {
    title: "Performance and Quality Recognition",
    organization: "LSEG",
    period: "2023 – 2025",
    description:
      "Received multiple bronze and silver recognitions for achieving monthly performance targets while maintaining quality standards.",
  },
];
