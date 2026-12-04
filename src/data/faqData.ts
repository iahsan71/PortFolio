export interface FAQItem {
    question: string;
    answer: string;
}

export const faqData: FAQItem[] = [
    {
        question: "What is your core technical specialization?",
        answer: "I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) paired with Next.js 14 App Router, TypeScript, and modern state architecture. My daily engineering focuses on resilient REST APIs, real-time websockets with Socket.io, MongoDB aggregation optimization, and accessible, high-performance user interface systems for production applications."
    },
    {
        question: "What AI features have you built?",
        answer: "I build production AI chatbots, WhatsApp Cloud API integrations, and Model Context Protocol (MCP) servers for business workflows. At NextPak Agile Solutions, I contributed to NextAssist AI for automated ticket triage and customer bookings, built MCP servers connecting AI agents to internal APIs and data, and shipped standalone AI developer tools."
    },
    {
        question: "How are client and company projects distinguished from personal projects in your portfolio?",
        answer: "Every project card displays an explicit ownership badge separating Company Projects, Client Projects, and Personal Projects. Company platforms like NextAssist AI, Nexa, Tealpot, and Vootee were built with product teams, Lord's Hub was built as a freelance client project, while this portfolio, DEV//REALITY, and API Radar are independent personal builds."
    },
    {
        question: "Are you available for full-time engineering roles or contracts?",
        answer: "Yes, I am currently available for full-time Full Stack AI Developer roles and select engineering contracts. I bring over 3 years of hands-on production experience across NextPak Agile Solutions and remote freelance engagements, delivering full-stack MERN and Next.js platforms alongside AI chatbots, WhatsApp automations, and backend API architectures."
    },
    {
        question: "How do you ensure web performance and accessibility?",
        answer: "I engineer applications using Next.js static generation, self-hosted Google Fonts, optimized images, and MongoDB compound indexing to keep database queries and page loads fast. For accessibility, I follow semantic HTML5 landmarks, keyboard navigation support, a Ctrl+K command palette, and proper color contrast ratios across both light and dark themes."
    },
    {
        question: "What AI-augmented engineering workflows do you use?",
        answer: "I integrate Cursor AI, Claude Code, Antigravity, and Kiro into my daily development workflow alongside structured prompt engineering. These tools accelerate boilerplate generation, deep refactoring, and API testing with Postman while I retain strict architectural control over TypeScript types, authentication security, code reviews, and production deployment quality."
    }
];
