export const profile = {
  name: "Chris Perumal",
  brand: "CHRIS",
  role: "Software Developer",
  tagline: "Learn. Research. Develop.",
  headline: "Building reliable, user-focused software products.",
  summary:
    "I design and ship scalable web applications with a focus on product quality, maintainability, and clear user experiences—from polished React interfaces to dependable cloud-backed services.",
  location: "Pittsburgh, Pennsylvania, United States",
  email: "contact@chrisperumal.com",
  linkedin: "https://linkedin.com/in/chris-perumal",
  availability: ["Open to Work", "Remote Friendly", "Full-time", "Consulting"],
};

export const navItems = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const experience = [
  {
    title: "Software Developer",
    company: "IBACOS",
    location: "Pittsburgh, PA",
    period: "Feb 2025 — Present",
    type: "Full-time",
    description:
      "Building and maintaining product tooling that helps homebuilders improve construction quality and performance. Focused on reliable React experiences, thoughtful UX, and practical ML-assisted workflows.",
    achievements: [
      "Develop and maintain the PERFORM Tool with React for homebuilding innovation teams",
      "Support debugging and stability improvements across related React Native experiences",
      "Research and develop machine learning proof-of-concepts using AWS and TensorFlow",
      "Collaborate with cross-functional teams to ship features that improve builder workflows",
    ],
    technologies: ["React", "React Native", "AWS", "TensorFlow", "JavaScript", "Node.js"],
  },
  {
    title: "Software Engineer Intern",
    company: "IBACOS",
    location: "Pittsburgh, PA",
    period: "Jun 2023 — Aug 2024",
    type: "Internship",
    description:
      "Contributed to frontend product development and exploratory ML work while supporting production tooling used by homebuilding partners.",
    achievements: [
      "Maintained and extended the PERFORM Tool using React",
      "Assisted with debugging and quality improvements on a React Native app",
      "Built ML application POCs leveraging AWS services and TensorFlow",
      "Strengthened delivery habits around testing, iteration, and clear documentation",
    ],
    technologies: ["React", "React Native", "AWS", "TensorFlow", "Python"],
  },
  {
    title: "Developer",
    company: "SAP Labs India",
    location: "Bengaluru, India",
    period: "Aug 2015 — Nov 2022",
    type: "Full-time",
    description:
      "Front-end specialist building enterprise SAP applications for manufacturing and Shutdown Turnaround and Outages (STO) workflows, with supporting knowledge across SAP CDS, ABAP, and Gateway.",
    achievements: [
      "Delivered production SAP UI5 applications used in manufacturing operations",
      "Built features supporting Shutdown Turnaround and Outages (STO) processes",
      "Worked with SAP CDS, ABAP, and Gateway services to connect UI and business logic",
      "Collaborated across engineering teams to ship maintainable enterprise software",
    ],
    technologies: ["SAP UI5", "JavaScript", "ABAP", "CDS", "OData", "Gateway"],
  },
];

export const education = [
  {
    degree: "Master of Science",
    field: "Computer Science",
    school: "Duquesne University",
    period: "2022 — 2024",
    detail:
      "Graduate study focused on software systems, research collaboration, and applied computing—including work that led to a published web simulation platform.",
  },
  {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    school: "Cambridge Institute of Technology",
    period: "2011 — 2015",
    detail:
      "Foundational training in computer engineering, software development, and systems thinking that launched a career in enterprise and product engineering.",
  },
];

export const learningFocus = [
  "Machine Learning Applications",
  "Cloud Architecture on AWS",
  "Modern React Product Design",
  "Research-to-Product Delivery",
];

export const projects = [
  {
    name: "ABM Simulation Web App",
    category: "Research",
    description:
      "A browser-based platform that lets researchers run an agent-based NetLogo3D pain model without installing specialized software—adjust parameters, visualize output, and export results.",
    stack: ["React", "Web Apps", "NetLogo3D", "Data Visualization"],
    features: [
      "Parameter controls for accessible simulation runs in the browser",
      "Visualization and export workflows for research collaboration",
      "Published in Spora: A Journal of Biomathematics (2025)",
    ],
    links: {
      paper: "https://ir.library.illinoisstate.edu/spora/vol11/iss1/6/",
    },
  },
  {
    name: "PERFORM Tool",
    category: "Product",
    description:
      "Product tooling at IBACOS that helps homebuilding teams improve construction quality, process insight, and operational decision-making through a responsive React experience.",
    stack: ["React", "JavaScript", "AWS", "Product UX"],
    features: [
      "Maintained and extended core React workflows for builder teams",
      "Improved reliability through debugging and iterative delivery",
      "Explored ML-assisted enhancements with AWS and TensorFlow",
    ],
    links: {},
  },
  {
    name: "Customer Insights Dashboard",
    category: "Web",
    description:
      "Responsive analytics platform that unified product and support metrics to improve decision-making across stakeholders.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    features: [
      "Unified product and support metrics in one readable view",
      "Responsive layouts for desktop and mobile review sessions",
      "Clear visual hierarchy to speed up operational decisions",
    ],
    links: {},
  },
  {
    name: "Workflow Automation Service",
    category: "Backend",
    description:
      "Event-driven backend service that reduced manual operations and improved delivery reliability for recurring engineering workflows.",
    stack: ["Node.js", "AWS", "Serverless"],
    features: [
      "Event-driven architecture for scalable automation",
      "Reduced manual operational overhead across teams",
      "Improved reliability with cloud-native deployment patterns",
    ],
    links: {},
  },
  {
    name: "Developer Experience Toolkit",
    category: "DevOps",
    description:
      "Shared tooling for CI/CD, observability, and quality gates across multiple engineering teams.",
    stack: ["GitHub Actions", "Terraform", "OpenTelemetry"],
    features: [
      "Reusable CI/CD and quality-gate patterns",
      "Observability foundations for faster debugging",
      "Infrastructure-as-code practices for consistent environments",
    ],
    links: {},
  },
];

export const projectFilters = ["All", "Product", "Research", "Web", "Backend", "DevOps"] as const;

export const skillBars = [
  { name: "React / React Native", level: 92 },
  { name: "JavaScript / TypeScript", level: 90 },
  { name: "Node.js", level: 86 },
  { name: "SAP UI5", level: 88 },
  { name: "AWS", level: 80 },
  { name: "Python", level: 78 },
  { name: "TensorFlow / ML", level: 75 },
  { name: "PostgreSQL", level: 72 },
];

export const tools = [
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "AWS",
  "TensorFlow",
  "SAP UI5",
  "ABAP",
  "Spring Boot",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "GitHub Actions",
];

export const methodologies = [
  "Product-Focused Engineering",
  "Clean Architecture",
  "API Design",
  "CI/CD & Quality Gates",
  "Cloud-Native Delivery",
  "Research Prototyping",
  "ML Proof-of-Concepts",
  "Cross-Functional Collaboration",
];

export const expertise = [
  {
    title: "Frontend",
    items: ["React & React Native", "SAP UI5 Applications", "Responsive Product UI"],
  },
  {
    title: "Backend & Cloud",
    items: ["Node.js Services", "AWS Deployments", "API & Data Workflows"],
  },
  {
    title: "Applied AI",
    items: ["TensorFlow POCs", "Research-to-Product Paths", "Simulation Interfaces"],
  },
];
