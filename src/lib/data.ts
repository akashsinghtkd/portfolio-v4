// ═══════════════════════════════════════════════════
// PORTFOLIO DATA — Akash Singh
// Single source of truth. Keep in sync with the CV.
// ═══════════════════════════════════════════════════

export const personalInfo = {
  name: "Akash Singh",
  firstName: "Akash",
  lastName: "Singh",
  title: "Senior Full Stack Developer & Tech Lead",
  tagline: "I lead teams that ship production software.",
  subtitle: "Laravel, Node.js and React — with AI built in where it earns its place.",
  experience: "6+",
  email: "akashsinghtkd01@gmail.com",
  phone: "+91 90058 93137",
  phoneHref: "tel:+919005893137",
  whatsapp: "https://wa.me/919005893137",
  location: "Lucknow, India",
  availability: "Open to Senior Full Stack & Tech Lead roles",
  github: "https://github.com/akashsinghtkd",
  linkedin: "https://www.linkedin.com/in/akash-singh-37878a146/",
  resume: "/Akash-Singh-Senior-Full-Stack-Developer.pdf",
  // Short enough to carry display type. The detail lives in `bio` below.
  aboutLead: "I turn briefs into systems that stay up — and lead the people who build them.",
  bio:
    "I am a Senior Full Stack Developer and Tech Lead with 6+ years of experience building and " +
    "scaling production web and e-commerce systems. I have delivered 50+ industry-level applications " +
    "and 30+ CMS platforms for clients across Singapore, Malaysia, Australia, Germany, Italy, North " +
    "America and India — owning architecture, delivery and production infrastructure end to end.",
  bioSecondary:
    "My day-to-day is Laravel and PHP on the backend, React, Next.js and Vue on the front, MySQL and " +
    "PostgreSQL underneath, and Linux servers with CI/CD holding it together. Over the last two years " +
    "I have been integrating LLMs into those same products — chatbots, retrieval-augmented search and " +
    "document automation — where they solve a real problem, not as a demo.",
  stats: [
    { label: "Applications Shipped", value: "50+" },
    { label: "CMS Platforms Built", value: "30+" },
    { label: "Years Experience", value: "6+" },
    { label: "Countries Served", value: "7" },
  ],
};

// ─────────────────────────────────────────────── Skills

export interface SkillGroup {
  category: string;
  icon: string;
  summary: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "AI & Automation",
    icon: "AI",
    summary: "LLM features inside real products, not demos.",
    skills: [
      "OpenAI API",
      "Anthropic Claude API",
      "RAG & Vector Search",
      "Embeddings",
      "Prompt Engineering",
      "AI Chatbots",
      "OCR Pipelines",
      "n8n / Make.com",
      "Workflow Automation",
    ],
  },
  {
    category: "Backend",
    icon: "BE",
    summary: "Where most of my 6 years have gone.",
    skills: [
      "PHP 8",
      "Laravel",
      "Node.js",
      "Express.js",
      "REST API Design",
      "Queues & Job Workers",
      "JWT / OAuth 2.0",
      "Laravel Sanctum",
      "Livewire",
    ],
  },
  {
    category: "Frontend",
    icon: "FE",
    summary: "Interfaces that hold up under real traffic.",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Alpine.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive & Accessible UI",
    ],
  },
  {
    category: "Data",
    icon: "DB",
    summary: "Schema design through to million-row migrations.",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Schema Design",
      "Query Optimization",
      "Indexing",
      "Bulk Data Migration",
    ],
  },
  {
    category: "Commerce & CMS",
    icon: "EC",
    summary: "30+ storefronts across B2B and D2C.",
    skills: [
      "Shopify & Shopify Plus",
      "Liquid",
      "WordPress",
      "WooCommerce",
      "Custom Themes & Plugins",
      "Stripe / PayPal / Razorpay",
      "B2B & D2C Flows",
      "Multi-Currency",
    ],
  },
  {
    category: "Infrastructure",
    icon: "OPS",
    summary: "I set up the servers I deploy to.",
    skills: [
      "Linux Administration",
      "Nginx",
      "Git & Git Flow",
      "CI/CD Pipelines",
      "GitHub Actions",
      "AWS (EC2, S3, RDS)",
      "Vercel",
      "Docker",
      "SSL & Monitoring",
    ],
  },
  {
    category: "Leadership",
    icon: "LD",
    summary: "Tech lead on parallel client projects.",
    skills: [
      "Technical Team Leadership",
      "Sprint Planning",
      "Code Review",
      "Developer Mentoring",
      "Requirement Gathering",
      "Client Communication",
      "Release Management",
      "Project Estimation",
    ],
  },
];

// ─────────────────────────────────────────────── Experience

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  description: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    title: "Senior Software Engineer",
    company: "Jamtech Technologies Pvt. Ltd.",
    location: "Lucknow, India",
    period: "June 2021 — Present",
    current: true,
    summary:
      "Tech lead on 50+ industry-level applications and 30+ CMS platforms for clients across seven countries.",
    description: [
      "Lead developer on 50+ web, e-commerce and community applications and 30+ CMS platforms, owning architecture, delivery, deployment and maintenance",
      "Lead and mentor the development team across parallel client projects — sprint planning, task allocation, code review and release management; team delivery speed up 20%",
      "Integrated OpenAI and Claude APIs into live products for chatbots, content generation and smart search, cutting manual content and support effort by ~40%",
      "Built RAG pipelines with embeddings and vector search for natural-language product and knowledge-base search",
      "Cut average page load by up to 45% on high-traffic pages through MySQL query optimization and Redis caching",
      "Set up and hardened dedicated Linux servers and Git-based CI/CD, taking deployments from hours to under 10 minutes",
      "Migrated 1M+ record datasets through queue-based Laravel jobs, eliminating timeout failures",
      "Own client communication and requirement gathering, turning business goals into scope, timelines and releases",
    ],
  },
  {
    title: "Web Developer",
    company: "WebTechHive Technologies Pvt. Ltd.",
    location: "Lucknow, India",
    period: "March 2020 — June 2021",
    summary:
      "End-to-end website and CMS delivery for 20+ clients.",
    description: [
      "Delivered websites and CMS solutions for 20+ clients using PHP, JavaScript, MySQL, HTML5 and CSS3",
      "Built custom WordPress themes and plugins from scratch, replacing paid third-party tools",
      "Integrated third-party REST APIs for bookings, payments and CRM sync",
      "Improved PageSpeed scores through refactoring, caching and asset optimization",
    ],
  },
];

// ─────────────────────────────────────────────── Services

export interface Service {
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    title: "Full Stack Development",
    shortTitle: "Fullstack",
    description:
      "Frontend, backend, database and deployment handled by one person who has shipped 50+ of them.",
    icon: "01",
  },
  {
    title: "AI Integration",
    shortTitle: "AI",
    description:
      "Chatbots, retrieval-augmented search, document Q&A and content generation wired into products you already run.",
    icon: "02",
  },
  {
    title: "E-commerce Engineering",
    shortTitle: "Commerce",
    description:
      "Shopify Plus, WooCommerce and custom Laravel storefronts — B2B tiers, D2C flows, payments and multi-currency.",
    icon: "03",
  },
  {
    title: "Automation Systems",
    shortTitle: "Automation",
    description:
      "Workflow automation, data pipelines and scheduled jobs that remove repetitive manual work.",
    icon: "04",
  },
  {
    title: "API Development",
    shortTitle: "APIs",
    description:
      "Documented REST APIs with proper authentication, rate limiting and versioning.",
    icon: "05",
  },
  {
    title: "Technical Leadership",
    shortTitle: "Tech Lead",
    description:
      "Architecture decisions, code review, sprint planning and mentoring for teams that need a senior hand.",
    icon: "06",
  },
];

// ─────────────────────────────────────────────── Projects

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  region: string;
  technologies: string[];
  url?: string;
  featured?: boolean;
  color: string;
}

export const projects: Project[] = [
  {
    title: "Togoparts",
    subtitle: "Cycling Marketplace & Community",
    description:
      "Marketplace listings, member community and events for Singapore's cycling platform. Led feature development, API integration, performance tuning and server operations.",
    role: "Tech Lead Developer",
    region: "Singapore",
    technologies: ["Laravel", "Vue.js", "MySQL", "REST API"],
    url: "https://togoparts.com",
    featured: true,
    color: "#1a5276",
  },
  {
    title: "Ethical Swag",
    subtitle: "Sustainable Merch Platform",
    description:
      "North America's leading B Corp sustainable promo company. Full e-commerce application with a custom product builder.",
    role: "Tech Lead Developer",
    region: "North America",
    technologies: ["Node.js", "Next.js", "E-commerce", "Custom Builder"],
    url: "https://ethicalswag.com/",
    featured: true,
    color: "#2d5a27",
  },
  {
    title: "Dealord",
    subtitle: "Custom CRM System",
    description:
      "Multi-role access control, quotation pipelines, logistics assignment and invoice tracking in a single operations CRM.",
    role: "Tech Lead Developer",
    region: "Italy",
    technologies: ["Node.js", "React", "PostgreSQL", "REST API"],
    url: "https://developer.dealord.it/",
    featured: true,
    color: "#5a3d8a",
  },
  {
    title: "Full House Wholesale",
    subtitle: "B2B + D2C Commerce",
    description:
      "Shopify Plus running wholesale and direct-to-consumer side by side — pricing tiers, bulk ordering and customer-specific catalogs.",
    role: "Tech Lead Developer",
    region: "Australia",
    technologies: ["Shopify Plus", "Liquid", "B2B", "D2C"],
    url: "https://fullhousewholesale.shop/",
    featured: true,
    color: "#34495e",
  },
  {
    title: "AI Task Automation Agent",
    subtitle: "Operational Chatbot",
    description:
      "Chatbot that handles client follow-ups, manages operational tasks and automates routine communication.",
    role: "Developer",
    region: "Internal",
    technologies: ["React", "Xano", "OpenAI API", "Automation"],
    color: "#1f6f8b",
  },
  {
    title: "Handwriting Extractor",
    subtitle: "OCR Automation Tool",
    description:
      "Pulls contact details out of handwritten notes with OCR and pipes them into Make.com and n8n workflows.",
    role: "Developer",
    region: "Internal",
    technologies: ["Node.js", "React", "OCR", "n8n"],
    color: "#2c3e50",
  },
  {
    title: "The Designer Club",
    subtitle: "Fashion Platform",
    description:
      "Australian platform connecting designers with buyers — a headless Shopify store with a custom React front-end, collection showcases and multi-currency checkout.",
    role: "Tech Lead Developer",
    region: "Australia",
    technologies: ["Headless Shopify", "React", "GraphQL"],
    url: "https://thedesignerclub.com.au",
    color: "#922b21",
  },
  {
    title: "Remtra",
    subtitle: "Office Furniture Store",
    description:
      "Shopify store built from scratch — custom theme, optimized product pages and a cleaned-up checkout experience.",
    role: "Tech Lead Developer",
    region: "Germany",
    technologies: ["Shopify", "Liquid", "Theme Development"],
    color: "#4a6741",
  },
  {
    title: "Winnipeg Engagement Rings",
    subtitle: "Luxury Jewelry Commerce",
    description:
      "Jewelry store, formerly Pear Diamonds — Shopify setup and launch, a custom product variation system and a travel-ring feature.",
    role: "Tech Lead Developer",
    region: "Canada",
    technologies: ["Shopify", "Liquid", "Performance"],
    url: "https://www.winnipegengagementrings.com/",
    color: "#8b6914",
  },
  {
    title: "CycleHome SG",
    subtitle: "Bicycle E-commerce",
    description:
      "Bicycle and accessories store with catalog management, payment gateway integration and order management.",
    role: "Tech Lead Developer",
    region: "Singapore",
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL"],
    url: "https://www.cyclehome.sg",
    color: "#146c94",
  },
  {
    title: "Plezi Life",
    subtitle: "Lifestyle Brand",
    description:
      "First brand in its category in India. Shopify storefront with bold visuals and motion-led product pages.",
    role: "Tech Lead Developer",
    region: "India",
    technologies: ["Shopify", "Liquid", "UI/UX"],
    url: "https://plezilife.com/",
    color: "#6b2737",
  },
  {
    title: "CocoVeda",
    subtitle: "Wellness E-commerce",
    description:
      "Singapore wellness brand with custom product pages and subscription flows.",
    role: "Tech Lead Developer",
    region: "Singapore",
    technologies: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
    url: "https://cocoveda.sg",
    color: "#1e8449",
  },
  {
    title: "Yes.my",
    subtitle: "Business Web Platform",
    description:
      "Multi-module business platform with custom backend features, third-party integrations and a responsive front-end.",
    role: "Tech Lead Developer",
    region: "Malaysia",
    technologies: ["PHP", "MySQL", "JavaScript"],
    url: "https://www.yes.my",
    color: "#7d3c98",
  },
  {
    title: "101 Lab",
    subtitle: "Brand Website",
    description:
      "Custom website with CMS-driven content management and long-term maintenance.",
    role: "Tech Lead Developer",
    region: "Singapore",
    technologies: ["WordPress", "PHP", "Custom Theme"],
    url: "https://101lab.co/",
    color: "#117864",
  },
  {
    title: "All1House",
    subtitle: "E-commerce Store",
    description:
      "Online store with catalog management, payment integration and hosting setup handled end to end.",
    role: "Tech Lead Developer",
    region: "Singapore",
    technologies: ["WordPress", "WooCommerce", "PHP"],
    url: "https://all1house.com",
    color: "#b9770e",
  },
];

// ─────────────────────────────────────────────── Why work with me

export interface WhyReason {
  title: string;
  description: string;
  number: string;
}

export const whyReasons: WhyReason[] = [
  {
    title: "I Own The Whole Stack",
    description:
      "Architecture through deployment, servers included. No handing off the hard half to someone else.",
    number: "01",
  },
  {
    title: "I Lead Teams, Not Just Tickets",
    description:
      "Sprint planning, code review and mentoring across parallel projects — team delivery speed up 20%.",
    number: "02",
  },
  {
    title: "50+ Shipped, Not Prototyped",
    description:
      "Every project listed here runs in production for a paying client in one of seven countries.",
    number: "03",
  },
  {
    title: "AI Where It Pays Off",
    description:
      "LLM features that removed ~40% of manual content and support work — evaluated on outcome, not hype.",
    number: "04",
  },
  {
    title: "Performance Is A Requirement",
    description:
      "45% faster page loads, deployments under 10 minutes, million-row migrations that do not time out.",
    number: "05",
  },
  {
    title: "Clear Communication",
    description:
      "I work directly with clients across time zones and explain trade-offs without the jargon.",
    number: "06",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
