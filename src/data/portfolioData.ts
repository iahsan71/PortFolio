import nextassistImg from "../assets/img/nextassist.png";
import nexaImg from "../assets/img/nexa.png";
import lordshubImg from "../assets/img/lordshub.png";
import vooteeImg from "../assets/img/vootee.png";
import tealpotImg from "../assets/img/tealpot.png";
import portfolioImg from "../assets/img/portfolio.png";
import {
    PersonalInfo,
    AchievementMetric,
    SkillCategory,
    Experience,
    Project,
    Award,
    Education,
    Language,
    NavItem
} from "../types/portfolio";

export const personalInfo: PersonalInfo = {
    name: "Ahsan Afzal",
    initials: "AA",
    title: "Full Stack AI Developer",
    shortRole: "Full Stack AI Developer",
    subline: "AI Chatbots, WhatsApp Automation & MCP Servers | React, Next.js, Node.js",
    company: "NextPak Agile Solutions",
    companyUrl: "https://nextpak.org",
    experienceYears: "3+",
    location: "Pakistan",
    availability: "Available for work",
    bio: "I build high-performance full-stack web applications, scalable REST APIs, and responsive digital products with MongoDB, Express.js, React, Next.js, and Node.js.",
    shortBio: "Full Stack AI Developer architecting robust digital platforms.",
    longBio: "I am a results-driven Full Stack AI Developer with 3+ years of professional experience engineering resilient web architectures. At NextPak Agile Solutions, I lead and contribute to production products including NextAssist AI, Tealpot, and Nexa. I specialize in designing end-to-end full-stack systems, optimizing database pipelines, securing user authentication flows, and crafting delightful, responsive user interfaces.",
    email: "imahsan000@gmail.com",
    phone: "+92 349 3082202",
    whatsapp: "+92 349 3082202",
    whatsappUrl: "https://wa.me/923493082202",
    resumeUrl: "/Ahsan_Afzal_Resume.pdf",
    github: "https://github.com/iahsan71",
    linkedin: "https://www.linkedin.com/in/dev-ahsanafzal/",
    formspreeEndpoint: "https://formspree.io/f/xzzbojvp",
    stats: [
        { value: "3+ years", numeric: 3, suffix: "+ years", label: "Years Experience", description: "Building full-stack web apps and AI products since Jan 2022" },
        { value: "8", numeric: 8, suffix: "", label: "Shipped Projects", description: "6 case studies and 2 live AI developer tools featured on /work" },
        { value: "35", numeric: 35, suffix: "", label: "Technologies Listed", description: "Unique skills across AI engineering, React, Next.js, Node.js, and MongoDB" },
    ]
};

export interface SkillItem {
    name: string;
    level: number;
}

export interface SkillGroup {
    title: string;
    skills: SkillItem[];
}

export const skillsData: { categories: SkillGroup[]; marquee: string[] } = {
    categories: [
        {
            title: "AI Engineering",
            skills: [
                { name: "AI Chatbot Development", level: 95 },
                { name: "WhatsApp Integration", level: 92 },
                { name: "MCP Server Development", level: 90 },
                { name: "Prompt Engineering", level: 95 },
                { name: "AI-Assisted Development", level: 95 },
                { name: "AI Feature Integration", level: 92 }
            ]
        },
        {
            title: "Frontend Engineering",
            skills: [
                { name: "React.js", level: 95 },
                { name: "Next.js", level: 90 },
                { name: "JavaScript (ES6+)", level: 95 },
                { name: "TypeScript", level: 88 },
                { name: "HTML5 / Semantic UI", level: 95 },
                { name: "Tailwind CSS", level: 92 },
                { name: "SCSS / CSS3", level: 90 },
                { name: "Redux Toolkit", level: 90 },
                { name: "React Query", level: 85 },
                { name: "Bootstrap & MUI", level: 88 }
            ]
        },
        {
            title: "Backend & APIs",
            skills: [
                { name: "Node.js", level: 92 },
                { name: "Express.js", level: 92 },
                { name: "RESTful API Design", level: 95 },
                { name: "Socket.io (Real-time)", level: 86 },
                { name: "JWT & OAuth Security", level: 90 },
                { name: "Middleware Architecture", level: 90 },
                { name: "Microservices Concepts", level: 82 }
            ]
        },
        {
            title: "Databases & Cloud",
            skills: [
                { name: "MongoDB & Mongoose", level: 90 },
                { name: "Aggregation Pipelines", level: 88 },
                { name: "Firebase (Firestore, Auth)", level: 88 },
                { name: "Redis Caching", level: 80 },
                { name: "Vercel & Netlify", level: 90 },
                { name: "Firebase Hosting", level: 90 }
            ]
        },
        {
            title: "AI Tools & Dev Ecosystem",
            skills: [
                { name: "Cursor AI & Copilot", level: 95 },
                { name: "Claude Code & ChatGPT", level: 95 },
                { name: "Antigravity & Kiro", level: 92 },
                { name: "Prompt Engineering", level: 92 },
                { name: "Git & GitHub CI/CD", level: 92 },
                { name: "Postman API Testing", level: 92 },
                { name: "Performance & SEO Optimization", level: 88 }
            ]
        }
    ],
    marquee: [
        "AI Chatbots", "WhatsApp Automations", "MCP Servers", "React.js", "Next.js 14", "Node.js", "Express.js", "MongoDB", "TypeScript",
        "JavaScript", "Redux Toolkit", "Socket.io", "Tailwind CSS", "Firebase",
        "JWT Auth", "REST APIs", "Cursor AI", "Claude Code", "Git", "GitHub", "Postman", "SCSS"
    ]
};

export const experiencesData: Experience[] = [
    {
        period: "March 2023 to Present",
        role: "Senior Full Stack Engineer",
        company: "NextPak Agile Solutions",
        location: "Pakistan (Hybrid)",
        type: "Full-time",
        description: "Architecting and engineering end-to-end full-stack web applications, REST APIs, and database schemas for flagship client platforms.",
        responsibilities: [
            "AI chatbot used by different businesses for bookings and orders.",
            "WhatsApp integration for messages, scheduling, and customer communication.",
            "MCP server connecting AI agents to tools, APIs, and internal data.",
            "Full-stack modules for flagship products including NextAssist AI, Tealpot and Nexa.",
            "JWT sessions and RBAC (role-based access control) protecting internal platform endpoints.",
            "Real-time websocket telemetry dashboards with live metrics and data visualization.",
            "MongoDB compound indexing reducing high-load aggregation query latency by up to 45%.",
            "AI tooling (Cursor, Claude Code, Antigravity) with structured prompt engineering to accelerate shipping velocity."
        ],
        technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "Redux Toolkit"]
    },
    {
        period: "Jan 2022 to Feb 2025",
        role: "Full Stack Developer",
        company: "Self-employed",
        location: "Remote",
        type: "Contract",
        description: "Designed, engineered, and delivered custom web platforms, e-commerce portals, and marketplace solutions for international clients.",
        responsibilities: [
            "Built custom web platforms, e-commerce portals and marketplace solutions for international clients.",
            "Firebase real-time databases and serverless functions for concurrent transactions.",
            "Pixel-perfect React front ends from Figma wireframes and design systems.",
            "Structured communication, API testing, on-time delivery across multiple time zones."
        ],
        technologies: ["React.js", "Next.js", "JavaScript", "Firebase", "Node.js", "CSS3 / SCSS", "REST APIs"]
    }
];

export const projectsData: Project[] = [
    {
        id: "prof-1",
        slug: "nextassist-ai",
        title: "NextAssist AI",
        category: "AI Products",
        categoryTag: "AI PRODUCT",
        status: "LIVE",
        badge: "PRODUCTION",
        hasAiTag: true,
        shortDescription: "Enterprise business automation and ticket routing platform with real-time analytics graphs, AI-assisted triage, and live customer booking dashboard.",
        metaDescription: "NextAssist AI case study: 24/7 AI support agent for web chat and WhatsApp, built on MCP servers and Next.js, with up to 45% lower MongoDB query latency.",
        fullDescription: "NextAssist AI is an enterprise AI virtual-employee and business automation platform built at NextPak Agile Solutions. It handles 24/7 customer support, lead qualification, appointment bookings, orders, and ticket routing across web chat and WhatsApp, backed by Model Context Protocol (MCP) servers, real-time WebSocket telemetry dashboards, and JWT role-based access control.",
        summaryParagraph: "NextAssist AI is an enterprise AI virtual-employee and business automation platform built at NextPak Agile Solutions. It handles 24/7 customer support, lead qualification, appointment bookings, orders, and ticket routing across web chat and WhatsApp, backed by Model Context Protocol (MCP) servers, real-time WebSocket telemetry dashboards, and JWT role-based access control.",
        image: nextassistImg,
        featured: true,
        projectNumber: "01",
        ownership: "Company Project",
        liveUrl: "https://nextassistai.nextpak.org/",
        githubUrl: null,
        client: "NextPak Agile Solutions",
        timeline: "March 2023 — Present",
        role: "Senior Full Stack Engineer",
        roleOwnership: "Senior Full Stack Engineer at NextPak Agile Solutions (March 2023 to Present). Owned end-to-end full-stack modules from MongoDB schema design and compound indexing to Express.js REST APIs, JWT/RBAC authorization, Socket.io telemetry dashboards, AI chatbot workflows, WhatsApp integrations, MCP server tool connectivity, and Next.js/React interfaces.",
        technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "Framer Motion"],
        problem: "Customer service teams needed an automated way to handle customer bookings, orders, and FAQs around the clock without manual ticket triage bottlenecks, disconnected web and WhatsApp messaging channels, slow aggregation queries on high-load datasets, or unrefreshing dashboards.",
        whatIBuilt: [
            "AI chatbot workflows automating 24/7 customer interactions for bookings, orders, lead qualification, and FAQs; tested booking and order workflows, response accuracy, and task completion rates.",
            "WhatsApp webhook integration supporting automated customer messaging, appointment scheduling, and dispatch; tested message delivery, scheduling accuracy, and webhook response handling.",
            "Model Context Protocol (MCP) server providing unified AI-agent access to tools, APIs, and internal data; tested tool discovery, execution success, API responses, and error handling.",
            "Real-time WebSocket (Socket.io) telemetry dashboards delivering live updates without manual page refreshes; tested event delivery latency, connection stability, and update frequency.",
            "JWT sessions and role-based access control (RBAC) across protected internal endpoints alongside MongoDB compound indexes; tested JWT validation, token expiration, role permissions, and unauthorized access attempts."
        ],
        solution: "Built AI chatbots, WhatsApp integrations, MCP server tooling, Socket.io real-time telemetry dashboards, JWT/RBAC security, and MongoDB compound indexing across a unified Next.js and Express architecture.",
        architecture: "Modular multi-tier stack with Next.js/React on the client, Node.js/Express REST APIs with JWT/RBAC, Socket.io WebSocket rooms, WhatsApp & MCP agent integrations, and MongoDB compound-indexed collections.",
        architectureDiagram: {
            flow: "[Next.js / React UI] ──(REST + JWT/RBAC)──▶ [Node.js / Express API] ──▶ [MongoDB + Compound Indexes]\n        ▲                                                 │\n        └──────────────(Socket.io Telemetry)──────────────┴──▶ [WhatsApp Integration + AI Chatbot + MCP Server]",
            layers: [
                { layer: "Frontend UI", detail: "Next.js & React.js client dashboards styled with Tailwind CSS and Framer Motion." },
                { layer: "API & Auth", detail: "Node.js & Express.js REST endpoints guarded by JWT sessions and role-based access control." },
                { layer: "Real-Time & AI", detail: "Socket.io WebSockets for live telemetry plus AI chatbots, WhatsApp webhooks, and MCP server tool calls." },
                { layer: "Database", detail: "MongoDB schemas with compound indexes tuned for high-load aggregation queries." }
            ]
        },
        features: [
            "Real-time ticket dispatch and live agent presence monitoring via Socket.io",
            "Granular Role-Based Access Control (RBAC) across protected internal endpoints",
            "Executive metrics telemetry without manual page refreshes",
            "AI chatbot workflows, WhatsApp messaging/scheduling, and MCP server tool access"
        ],
        challenges: [],
        verifiedResults: [
            {
                claim: "MongoDB compound indexing",
                baselineAndResult: "Up to 45% reduction in aggregation query latency",
                howMeasured: "Compared MongoDB aggregation execution times before and after compound indexing using the same dataset and queries."
            }
        ],
        results: "Up to 45% reduction in MongoDB aggregation query latency compared across the same dataset and queries.",
        faqs: [
            {
                question: "What does NextAssist AI automate for businesses?",
                answer: "NextAssist AI automates 24/7 customer support, lead qualification, appointment scheduling, order handling, and FAQ responses across web chat and WhatsApp. Built with React, Next.js, Node.js, and MongoDB, it also connects AI workflows to internal tools through an MCP server and streams live operational telemetry to team dashboards via WebSockets."
            },
            {
                question: "How was MongoDB aggregation latency reduced in NextAssist AI?",
                answer: "We created targeted MongoDB compound indexes matched to the platform's high-load aggregation queries. By comparing aggregation execution times before and after adding compound indexes on the exact same dataset and query workloads, query latency dropped by up to 45%, keeping analytics and search views responsive under production traffic."
            },
            {
                question: "How are internal endpoints and live dashboards secured?",
                answer: "All protected internal APIs use stateless JWT sessions paired with role-based access control (RBAC) across admin and team roles. Security was verified by testing JWT signature validation, token expiration handling, role permission boundaries, and unauthorized access attempts, while real-time dashboards receive live Socket.io updates without manual refreshes."
            }
        ]
    },
    {
        id: "prof-2",
        slug: "nexa",
        title: "Nexa",
        category: "AI Products",
        categoryTag: "RECRUITING SAAS",
        status: "LIVE",
        badge: "PRODUCTION",
        hasAiTag: true,
        shortDescription: "Next-generation hiring and applicant tracking system featuring candidate profile scoring, interview pipeline stages, and resume parsing.",
        metaDescription: "Nexa case study: AI hiring and applicant tracking platform with resume parsing, job-fit scoring and drag-and-drop interview pipelines on Next.js.",
        fullDescription: "Nexa is an AI hiring and applicant tracking platform built during my work at NextPak Agile Solutions. It helps recruiting teams source, screen, and evaluate candidates through automated resume parsing, job-fit scoring, drag-and-drop interview pipelines, team evaluation scorecards, and JWT-authenticated recruiting workspaces.",
        summaryParagraph: "Nexa is an AI hiring and applicant tracking platform built during my work at NextPak Agile Solutions. It helps recruiting teams source, screen, and evaluate candidates through automated resume parsing, job-fit scoring, drag-and-drop interview pipelines, team evaluation scorecards, and JWT-authenticated recruiting workspaces.",
        image: nexaImg,
        featured: true,
        projectNumber: "02",
        ownership: "Company Project",
        liveUrl: "https://trynexa.com/",
        githubUrl: null,
        client: "Nexa Technologies",
        timeline: "March 2023 — Present",
        role: "Senior Full Stack Engineer",
        roleOwnership: "Senior Full Stack Engineer at NextPak Agile Solutions (March 2023 to Present). Owned React.js and Next.js frontend interfaces integrated with Node.js/Express REST APIs for resume parsing and AI job-fit scoring, interactive candidate pipeline boards, and JWT-authenticated recruiting workflows.",
        technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
        problem: "Recruiting teams faced manual overhead sorting unstructured PDF resumes across disconnected spreadsheets without unified candidate scoring, structured pipeline boards, or role-protected collaboration.",
        whatIBuilt: [
            "React.js and Next.js frontend interfaces integrated with backend REST APIs for resume parsing and job-fit scoring.",
            "Interactive recruiting pipeline boards enabling hiring teams to track applicants across screening and interview stages.",
            "Team collaboration evaluation scorecards and structured candidate profile comments.",
            "JWT sessions and role-based access control (RBAC) across protected internal endpoints; tested JWT validation, token expiration, role permissions, and unauthorized access attempts."
        ],
        solution: "Built a unified recruitment interface integrating resume parsing, candidate fit scoring, drag-and-drop review pipelines, and protected JWT/RBAC session endpoints.",
        architecture: "React 18 and Next.js frontend connected to an Express/Node.js REST API layer and MongoDB document store with JWT authentication.",
        architectureDiagram: {
            flow: "[Next.js / React Pipeline UI] ──(REST + JWT/RBAC)──▶ [Node.js / Express API] ──▶ [MongoDB Candidate Store]",
            layers: [
                { layer: "Frontend UI", detail: "React.js & Next.js application with candidate pipeline boards and scoring views styled in Tailwind CSS." },
                { layer: "API & Auth", detail: "Express.js REST endpoints enforcing JWT sessions and role-based access control." },
                { layer: "Database", detail: "MongoDB document schemas storing parsed candidate profiles, scores, and evaluation notes." }
            ]
        },
        features: [
            "Candidate qualification summary and automated skill extraction views",
            "Interactive hiring pipeline board for tracking applicants through review stages",
            "JWT session authentication and role-based access control on internal routes",
            "Team collaboration comments and candidate rating scorecards"
        ],
        challenges: [],
        verifiedResults: [],
        results: "",
        faqs: [
            {
                question: "What is my role on the Nexa hiring platform?",
                answer: "As a Senior Full Stack Engineer at NextPak Agile Solutions (March 2023 to Present), I built React and Next.js modules for Nexa integrated with Node.js and Express backend APIs. My work covered candidate resume parsing views, job-fit scoring interfaces, interactive pipeline boards, team evaluation scorecards, and protected JWT authentication flows."
            },
            {
                question: "How does Nexa protect candidate and recruiting data?",
                answer: "Nexa secures internal recruiting endpoints with JWT sessions and role-based access control (RBAC) backed by HTTP-only session handling. Endpoint security was verified by testing JWT token validation, token expiration behavior, role permission boundaries across team accounts, and blocking unauthorized API access attempts before production deployment."
            }
        ]
    },
    {
        id: "prof-4",
        slug: "tealpot",
        title: "Tealpot",
        category: "Full-Stack",
        categoryTag: "MARKETPLACE",
        status: "LIVE",
        badge: "PRODUCTION",
        shortDescription: "On-demand local services marketplace connecting homeowners with vetted professionals for home maintenance, repair, and short-term jobs.",
        metaDescription: "Tealpot case study: on-demand local services marketplace built with Next.js, Node.js and MongoDB, with up to 45% lower aggregation query latency for search.",
        fullDescription: "Tealpot is an on-demand local services marketplace connecting homeowners with verified local professionals for home maintenance, repairs, and short-term jobs. Engineered with Next.js, Node.js, Express, and MongoDB at NextPak Agile Solutions, it powers category and location discovery, work order management, provider verification, and booking notifications.",
        summaryParagraph: "Tealpot is an on-demand local services marketplace connecting homeowners with verified local professionals for home maintenance, repairs, and short-term jobs. Engineered with Next.js, Node.js, Express, and MongoDB at NextPak Agile Solutions, it powers category and location discovery, work order management, provider verification, and booking notifications.",
        image: tealpotImg,
        featured: true,
        projectNumber: "03",
        ownership: "Company Project",
        liveUrl: "https://tealpot.com/",
        githubUrl: null,
        client: "Tealpot Global",
        timeline: "March 2023 — Present",
        role: "Senior Full Stack Engineer",
        roleOwnership: "Senior Full Stack Engineer at NextPak Agile Solutions (March 2023 to Present). Owned full-stack marketplace modules spanning Next.js App Router pages, Node.js/Express listing and work-order REST APIs, MongoDB compound indexing for multi-filter queries, and responsive booking flows.",
        technologies: ["Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
        problem: "Homeowners needed a reliable platform to find verified local service providers by location and trade, while tradespeople needed organized work-order scheduling and responsive multi-filter queries on growing MongoDB collections.",
        whatIBuilt: [
            "Responsive Next.js marketplace pages built with Tailwind CSS for mobile-first home service discovery and bookings.",
            "Category and location-filtered contractor search APIs on Node.js and Express.",
            "Work-order scheduling workflows, provider verification badges, and customer rating systems.",
            "MongoDB compound indexing tuned for high-load aggregation and marketplace search queries."
        ],
        solution: "Engineered a Next.js marketplace application connected to Node.js/Express work-order services and compound-indexed MongoDB collections.",
        architecture: "Next.js App Router client UI communicating with Node.js/Express REST services and compound-indexed MongoDB collections.",
        architectureDiagram: {
            flow: "[Next.js Marketplace UI] ──(REST API)──▶ [Node.js / Express Services] ──▶ [MongoDB + Compound Indexes]",
            layers: [
                { layer: "Frontend", detail: "Next.js App Router pages styled with Tailwind CSS for mobile-first service bookings." },
                { layer: "Backend Services", detail: "Node.js & Express APIs managing provider listings, work orders, verification, and notifications." },
                { layer: "Database", detail: "MongoDB collections using compound indexing across category and location fields." }
            ]
        },
        features: [
            "Category and location-based contractor search",
            "Work order generation, scheduling, and milestone tracking",
            "Provider verification badges and customer rating systems",
            "Booking confirmation dispatch via SMS and email"
        ],
        challenges: [],
        verifiedResults: [
            {
                claim: "MongoDB compound indexing",
                baselineAndResult: "Up to 45% reduction in aggregation query latency",
                howMeasured: "Compared MongoDB aggregation execution times before and after compound indexing using the same dataset and queries."
            }
        ],
        results: "Achieved up to 45% reduction in MongoDB aggregation query latency for marketplace search and listing workloads.",
        faqs: [
            {
                question: "How does Tealpot keep multi-filter service searches responsive?",
                answer: "Tealpot uses MongoDB compound indexing tuned for category and location query filters across service provider listings. Comparing MongoDB aggregation execution times on the same dataset before and after introducing compound indexes showed up to a 45% reduction in aggregation query latency for marketplace search workloads."
            },
            {
                question: "What full-stack features did I work on in Tealpot?",
                answer: "As Senior Full Stack Engineer at NextPak Agile Solutions (March 2023 to Present), I developed Next.js marketplace pages, Node.js and Express REST APIs, work-order booking flows, provider verification displays, notification triggers, and MongoDB compound indexes supporting mobile-first customer and tradesperson scheduling."
            }
        ]
    },
    {
        id: "prof-3",
        slug: "vootee",
        title: "Vootee",
        category: "Full-Stack",
        categoryTag: "SAAS PLATFORM",
        status: "LIVE",
        badge: "VERIFIED",
        shortDescription: "Secure real-time digital polling and voting portal featuring live SVG charts, anti-fraud vote protection, and custom team workspaces.",
        metaDescription: "Vootee case study: real-time online polling and voting platform with live SVG charts and Redis-backed duplicate-vote protection, built with React.",
        fullDescription: "Vootee is a real-time digital polling and online voting platform built for communities, teams, and live events. Focused on instant smartphone browser participation without app downloads, it combines reusable React component architecture, SEO-friendly rendering, live SVG bar-chart visualizations, and Redis-backed duplicate-vote protection.",
        summaryParagraph: "Vootee is a real-time digital polling and online voting platform built for communities, teams, and live events. Focused on instant smartphone browser participation without app downloads, it combines reusable React component architecture, SEO-friendly rendering, live SVG bar-chart visualizations, and Redis-backed duplicate-vote protection.",
        image: vooteeImg,
        featured: true,
        projectNumber: "04",
        ownership: "Company Project",
        liveUrl: "https://vootee.com/",
        githubUrl: null,
        client: "Vootee Inc.",
        timeline: "2024",
        role: "Frontend & Full-Stack Lead",
        roleOwnership: "Frontend & Full-Stack Lead (2024). Owned reusable React component architecture, SEO-friendly client rendering, animated SVG bar-chart tally visualizations, multi-layer duplicate-vote validation APIs, and Redis-backed ballot handling.",
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "SVG Charts", "CSS3"],
        problem: "Organizers needed an accessible online polling tool that worked smoothly inside mobile web browsers without forcing attendees to install native apps, while keeping live ballot tallies responsive and preventing duplicate votes.",
        whatIBuilt: [
            "Reusable React web interface and SEO-friendly component structure designed for direct smartphone browser participation.",
            "Poll creation workflows supporting custom option cards, QR code join links, and countdown timers.",
            "Live SVG bar-chart visualizations and exportable voting audit logs.",
            "Node.js and Express voting endpoints backed by Redis ballot de-duplication and MongoDB storage."
        ],
        solution: "Built a lightweight React polling interface with animated SVG charts, Express REST endpoints, and Redis-based duplicate-vote checks.",
        architecture: "React frontend with SVG tally visualizations backed by an Express API, Redis de-duplication layer, and MongoDB ballot storage.",
        architectureDiagram: {
            flow: "[React Browser UI + SVG Charts] ──(REST API)──▶ [Node.js / Express API] ──▶ [Redis De-duplication + MongoDB]",
            layers: [
                { layer: "Frontend UI", detail: "Reusable React.js components with CSS3 styling and animated SVG tally charts." },
                { layer: "API & Cache", detail: "Node.js & Express API validating votes and buffering tallies in Redis." },
                { layer: "Database", detail: "MongoDB persistent storage for polls, ballots, and exportable audit summaries." }
            ]
        },
        features: [
            "Instant poll creation with custom option cards and countdown timers",
            "Live vote aggregation with smooth SVG chart displays",
            "Multi-factor duplicate-vote validation via Redis",
            "Exportable voting audit logs and poll summaries"
        ],
        challenges: [],
        results: "",
        faqs: [
            {
                question: "How does Vootee render live poll results cleanly in browsers?",
                answer: "Vootee renders poll tallies using lightweight custom SVG bar charts directly inside a React web interface styled with CSS3. Attendees participate immediately through mobile web browsers without downloading any native application, while batch-processed votes update chart displays smoothly across community and event polls."
            },
            {
                question: "How does Vootee prevent duplicate ballot submissions?",
                answer: "The Node.js and Express backend runs multi-layer ballot validation using in-memory Redis checks before persisting finalized tally transactions to MongoDB. Keeping duplicate detection in Redis avoids database bottlenecks during concentrated voting periods while maintaining exportable audit logs for poll organizers."
            }
        ]
    },
    {
        id: "prof-5",
        slug: "lordshub",
        title: "Lord's Hub",
        category: "Client Work",
        categoryTag: "GAMING MARKETPLACE",
        status: "LIVE",
        badge: "DEPLOYED",
        shortDescription: "Gaming marketplace for Lords Mobile accounts, gems and automated bot services.",
        metaDescription: "Lord's Hub case study: client gaming marketplace for Lords Mobile accounts and gems with real-time order tracking, built with React.",
        fullDescription: "Lord's Hub is a specialized gaming marketplace and automation service portal built for competitive gamers. It provides authenticated order pipelines, real-time inventory listings for Lords Mobile accounts and gems, and automated bot delivery services.",
        image: lordshubImg,
        featured: true,
        projectNumber: "05",
        ownership: "Client Project",
        liveUrl: "https://lordshub.store",
        githubUrl: "https://github.com/iahsan71",
        client: "Lordhub (Client Project)",
        timeline: "2023 — 2024",
        role: "Full-Stack Developer",
        technologies: ["React.js", "Next.js", "Firebase", "Node.js", "REST APIs", "SCSS"],
        problem: "Gamers relied on unvetted Discord direct messages for account services, suffering frequent payment fraud and zero order visibility.",
        solution: "Engineered a dedicated escrow marketplace featuring verified listing status, automated order progress stages, and direct support integration.",
        architecture: "React SPA deployed on Firebase Hosting with Firestore real-time synchronization and Cloud Functions for order state transitions.",
        features: [
            "Comprehensive product catalog with multi-attribute filtering (tier, rank, price)",
            "Real-time order status tracking from submission to fulfillment",
            "Integrated customer reviews, star ratings, and seller badges",
            "Responsive layout crafted with custom SCSS utility components"
        ],
        challenges: [
            {
                challenge: "Real-time synchronization of fast-moving inventory items caused unnecessary UI re-renders.",
                solution: "Implemented memoized selector hooks and targeted Firestore snapshot listeners scoped to active categories."
            }
        ],
        results: ""
    },
    {
        id: "prof-6",
        slug: "developer-portfolio",
        title: "Editorial Developer Portfolio",
        category: "Open Source",
        categoryTag: "PRODUCTION SYSTEM",
        status: "LIVE",
        badge: "OPEN SOURCE",
        shortDescription: "Bespoke high-performance developer portfolio featuring custom cursor dynamics, keyboard-accessible command palette, and editorial typography.",
        fullDescription: "The engineering behind this very portfolio. Designed to demonstrate production-grade Next.js 14 App Router capabilities, TypeScript architecture, fluid motion physics, and accessible semantic markup.",
        image: portfolioImg,
        featured: true,
        projectNumber: "06",
        ownership: "Personal Project",
        liveUrl: "https://github.com/iahsan71/PortFolio",
        githubUrl: "https://github.com/iahsan71/PortFolio",
        client: "Ahsan Afzal (Personal)",
        timeline: "2026",
        role: "Software Architect & Engineer",
        technologies: ["Next.js 14", "TypeScript", "React 18", "Framer Motion", "SCSS", "Lucide React"],
        problem: "Most portfolio websites are generic templates that lack interactivity, keyboard accessibility, or genuine editorial depth.",
        solution: "Engineered a bespoke portfolio with custom cursor physics, an accessible command palette (Ctrl+K), and editorial layout hierarchy.",
        architecture: "Next.js App Router static site generation, SCSS design tokens, and modular React components.",
        features: [
            "Command Palette (Ctrl+K) for lightning-fast keyboard navigation",
            "Fluid responsive typography and accessible color contrast ratios",
            "Infinite smooth skills marquee with zero-jump looping",
            "Interactive case study routing for every major project"
        ],
        challenges: [
            {
                challenge: "A full-screen canvas particle background can cost more than it should on small or low-powered screens.",
                solution: "The particle count scales with the screen area (between 40 and 85 particles) and the effect is skipped when the visitor prefers reduced motion. It still renders on mobile screens. The custom cursor, by contrast, is switched off on touch devices and below 1024 px."
            }
        ],
        roleOwnership: "Personal project. I designed and built this portfolio myself: the typed data layer, the page and component structure, the styling, the routing for every case study and the static export. The Git history for this repository was written by me alone.",
        whatIBuilt: [
            "A command palette opened with Ctrl+K or Cmd+K and driven with the arrow keys, Enter and Escape.",
            "A custom cursor that is switched off on touch devices and on screens narrower than 1024 px.",
            "A canvas particle background whose particle count scales with the screen area (between 40 and 85) and which is skipped when the visitor prefers reduced motion.",
            "A skills marquee built from the same typed data as the rest of the site, with the list duplicated so the loop is seamless.",
            "One statically generated page per case study, each with its own metadata, breadcrumb structured data and, where FAQs exist, FAQ structured data.",
            "A static export (output: export, trailing slashes) with unoptimized images, so the site needs no image server."
        ],
        architectureDiagram: {
            flow: "[Typed data modules: src/data + src/types]\n            |\n            v\n[Next.js 14 App Router + React 18 components (SCSS, Bootstrap, Framer Motion)]\n            |\n            v\n[Static export: output \"export\" -> out/ (HTML, CSS, JS)]",
            alt: "Architecture flow: typed data modules feed Next.js 14 App Router pages and React components, which are exported as static HTML, CSS and JavaScript.",
            layers: [
                { layer: "Data", detail: "Portfolio content lives in typed TypeScript modules in src/data, with their interfaces in src/types/portfolio.ts." },
                { layer: "UI", detail: "React 18 components styled with SCSS and Bootstrap, with Framer Motion for animation." },
                { layer: "Rendering", detail: "Next.js 14 App Router pages generated at build time (generateStaticParams for each case study)." },
                { layer: "Output", detail: "A static export written to the out folder: plain HTML, CSS and JavaScript files." }
            ]
        },
        faqs: [
            {
                question: "What is this portfolio built with?",
                answer: "Next.js 14 with the App Router, React 18 and TypeScript, styled with SCSS and Bootstrap, with Framer Motion for animation. The site is exported as static HTML, CSS and JavaScript."
            },
            {
                question: "Can the site be navigated with a keyboard?",
                answer: "Yes. The command palette opens with Ctrl+K or Cmd+K, moves with the arrow keys, selects with Enter and closes with Escape."
            },
            {
                question: "How are the case study pages generated?",
                answer: "At build time from typed data. Each case study is a statically generated page with its own metadata and breadcrumb structured data, plus FAQ structured data when the case study has FAQs."
            }
        ],
        results: "Lab results, not field data: Lighthouse 12.8.2, mobile emulation, median of 3 runs on 6 December 2026 against the production site. This page scored Performance 87, Accessibility 100, Best Practices 96 and SEO 100. The home page scored Performance 80, Accessibility 100, Best Practices 96 and SEO 100."
    }
];

export const awardsData: Award[] = [
    {
        year: "2025",
        title: "Outstanding Performance Award",
        issuer: "NextPak Agile Solutions",
        description: "Recognized for exceptional contribution in architecting NextAssist AI and improving backend performance."
    },
    {
        year: "2024",
        title: "Top Rated Full-Stack Developer",
        issuer: "Independent Freelance Network",
        description: ""
    },
    {
        year: "2023",
        title: "Certified MERN Stack Specialist",
        issuer: "Advanced Web Engineering Certification",
        description: "Comprehensive certification covering React, Node.js, Express, MongoDB architectures, and JWT security."
    }
];

export const educationData: Education[] = [
    {
        period: "2023 — 2027 (Expected)",
        degree: "Bachelor of Science in Computer Science (BS CS)",
        institution: "Virtual University of Pakistan",
        description: "Focused on Software Engineering, Data Structures & Algorithms, Database Systems, Web Technologies, and Computer Architecture."
    }
];

export const languagesData: Language[] = [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Urdu", level: "Native / Bilingual" },
    { name: "Punjabi", level: "Native" }
];

export const navItems: NavItem[] = [
    { id: "home", label: "Home", type: "scroll" },
    { id: "about", label: "About", type: "scroll" },
    { id: "skills", label: "Skills", type: "scroll" },
    { id: "experience", label: "Experience", type: "scroll" },
    { id: "projects", label: "Projects", type: "scroll" },
    { id: "work", label: "Work", type: "link", href: "/work" },
    { id: "games", label: "Games", type: "link", href: "/games" },
    { id: "blog", label: "Blog", type: "link", href: "https://blogs.ahsanafzal.com", external: true },
    { id: "contact", label: "Contact", type: "scroll" }
];

