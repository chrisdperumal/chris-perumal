export const profile = {
  name: "Chris Davis Perumal",
  brand: "CHRIS PERUMAL",
  role: "Software Engineer · AI Systems & Research Software",
  tagline: "Product engineering. Research software. Applied AI.",
  headline:
    "Building AI-powered platforms and research software that turn complex systems into usable products.",
  summary:
    "I love building software that starts with a question rather than a specification. Throughout my career, I’ve enjoyed taking ambiguous ideas, exploring different approaches, and turning them into practical, maintainable systems. From enterprise web applications to AI-powered workflows and developer platforms, I’m driven by curiosity, continuous learning, and the challenge of creating software that people genuinely enjoy using.",
  location: "Pittsburgh, Pennsylvania, United States",
  email: "contact@chrisperumal.com",
  linkedin: "https://linkedin.com/in/chris-perumal",
  github: "https://github.com/chrisdperumal",
  resumeUrl: "/Chris-Perumal-Resume-2026.pdf",
  photo: "/chris-perumal.png",
  availability: ["Open to Work", "Remote Friendly", "Full-time"],
};

export const navItems = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const experience = [
  {
    title: "Software Developer",
    company: "IBACOS Inc",
    location: "Pittsburgh, PA",
    period: "Feb 2025 — July 2026",
    type: "Full-time",
    description:
      "Delivered full-stack web applications, AI-powered workflows, and cloud services for Perform, IBACOS’s building performance platform, using Laravel, React, PostgreSQL, MySQL, and AWS.",
    achievements: [
      "Led AI/ML initiatives spanning the IBACOS Agent, AI-powered media auto-tagging, AI-assisted checkpoint classification, human-in-the-loop validation, and a photo-first platform architecture",
      "Designed an AI-assisted media classification pipeline using semantic search, vector embeddings, and human feedback loops to reduce manual review effort and improve tagging accuracy",
      "Architected an enterprise AI agent with Model Context Protocol (MCP) and the Laravel AI SDK, enabling secure, extensible integration of AI capabilities into the Perform platform",
      "Built a Playwright end-to-end testing framework that expanded automated coverage of critical workflows and improved release confidence",
    ],
    technologies: [
      "Laravel",
      "React",
      "PostgreSQL",
      "MySQL",
      "AWS",
      "MCP",
      "Laravel AI SDK",
      "Playwright",
      "Vector embeddings",
    ],
  },
  {
    title: "Research Assistant",
    company: "Duquesne University",
    location: "Pittsburgh, PA",
    period: "Aug 2023 — July 2026",
    type: "Part-time",
    description:
      "Translated computational neuroscience requirements into production-quality software and visualization tools for agent-based pain modeling research.",
    achievements: [
      "Architected a platform exposing NetLogo3D agent-based pain simulations (neuropathic and bladder models) through Spring Boot REST APIs for programmatic execution and result retrieval",
      "Developed an interactive React/WebGL visualization of the central amygdala, rendering 3D neuron populations and neural connectivity to support computational neuroscience research",
      "Operated AWS-hosted production deployments (EC2, S3) for the research web application, including WebSocket-driven async simulation workflows and 3D asset delivery",
      "Collaborated with interdisciplinary researchers to ship maintainable research software used in publications and conference work",
    ],
    technologies: ["React", "WebGL", "Spring Boot", "NetLogo3D", "AWS", "WebSockets", "REST APIs"],
  },
  {
    title: "Developer",
    company: "SAP Labs India",
    location: "Bangalore, India",
    period: "Aug 2015 — Nov 2022",
    type: "Full-time",
    description:
      "Developed enterprise supply chain and manufacturing solutions on SAP S/4HANA Cloud using SAP Fiori, microservices, and full-stack development practices.",
    achievements: [
      "Delivered core product features including Audit Logging, Transportation Resource Planning (TRP), and SAP Fiori Elements extensions for enterprise customers",
      "Optimized application performance, reducing Supply and Demand page load times from 12 seconds to 4 seconds",
      "Mentored three business partners and two junior developers, accelerating team onboarding and delivery",
      "Partnered with enterprise stakeholders on-site to gather requirements, plan releases, and ensure successful project delivery",
    ],
    technologies: ["SAP Fiori", "S/4HANA", "JavaScript", "Microservices", "SAP UI5"],
  },
];

export const researchProjects = [
  {
    name: "NeuroPainModel",
    description:
      "A research platform that exposes NetLogo3D agent-based pain simulations through web APIs and interactive visualization—so collaborators can run neuropathic and bladder pain models, inspect results, and explore 3D neuron populations in the central amygdala without installing specialized desktop software.",
    stack: ["React", "WebGL", "Spring Boot", "NetLogo3D", "AWS", "WebSockets"],
    highlights: [
      "Browser-accessible simulation workflows with parameter controls and result retrieval via REST APIs",
      "Interactive React/WebGL visualization of central amygdala neuron populations and connectivity",
      "AWS-hosted production deployment with WebSocket-driven async simulation runs and 3D asset delivery",
      "Supports interdisciplinary collaboration between computational modelers and neuroscience researchers",
    ],
    links: {
      site: "https://neuropainmodel.com",
      paper: "https://doi.org/10.61403/2473-5493.1107",
    },
    image: "/neuropainmodel-screenshot.png",
    imageZoom: "/neuropainmodel-zoomed.png",
  },
  // Future: Inner Alignment — add when ready for public
];

export const publications = [
  {
    title:
      "Predicting Pain Using a Data-Driven Agent-Based Model of the Bilateral Central Amygdala",
    authors:
      "Blesson K Paul, Megan Kwiatkowski, Fatima Zhantibiyeva, Sudhuman Singh, Claire Nguyen, Sri Vaishnavi Devi Singari, Chris Davis Perumal, Iniya Anandan, Anisha P Adke, Katelyn E Sadler, Yarimar Carrasquillo, Rachael Miller Neilan, Benedict J Kolber",
    year: 2026,
    status: "In review" as const,
  },
  {
    title: "Web Application for Simulation of an Agent-Based Model in NetLogo3D",
    authors: "Perumal, Chris Davis; Nofal, Abraham; Kolber, Benedict J.; Miller Neilan, Rachael",
    venue: "Spora: A Journal of Biomathematics, Vol. 11, 64–75",
    year: 2025,
    status: "Published" as const,
    url: "https://doi.org/10.61403/2473-5493.1107",
  },
  {
    title:
      "Quantifying pro- vs. anti-nociceptive PKC-delta positive neurons in the central nucleus of the amygdala for use in a web-based virtual model of pain",
    authors: "Nofal, A.; Perumal, C. D.; Anandan, I.; Kraeuter, K.; Neilan, R.; Kolber, B. J.",
    venue: "Society for Neuroscience Conference, Chicago, IL",
    year: 2024,
    status: "Conference" as const,
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "PHP", "C"],
  },
  {
    category: "AI / ML",
    items: [
      "Model Context Protocol (MCP)",
      "Laravel AI SDK",
      "vector embeddings",
      "semantic search",
      "PostgreSQL pgvector",
      "human-in-the-loop validation",
    ],
  },
  {
    category: "Software Engineering",
    items: [
      "Laravel",
      "React",
      "Spring Boot",
      "Node.js",
      "Next.js",
      "React Native",
      "Playwright",
      "PostgreSQL",
      "MySQL",
      "REST APIs",
      "microservices",
    ],
  },
  {
    category: "Cloud / DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Docker", "Terraform", "Azure", "Cloud Foundry"],
  },
];

export const education = [
  {
    degree: "Master of Science",
    field: "Computer Science",
    school: "Duquesne University",
    location: "Pittsburgh, PA, United States",
    period: "Dec 2024",
    gpa: "3.9",
    detail:
      "Graduate study in computer science with applied research in agent-based modeling and research software engineering—work that contributed to a published web simulation platform.",
  },
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science",
    school: "Cambridge Institute of Technology",
    location: "Bangalore, India",
    period: "May 2015",
    gpa: "3.3",
    detail:
      "Foundational training in computer science and software development that launched a career in enterprise and product engineering.",
  },
];
