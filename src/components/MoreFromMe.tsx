"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Cpu, Globe, ImageIcon } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface HubSite {
    icon: React.ReactNode;
    tag: string;
    anchorText: string;
    href: string;
    description: string;
}

const HUB_SITES: HubSite[] = [
    {
        icon: <BookOpen size={20} />,
        tag: "ENGINEERING NOTES",
        anchorText: "BUILD//LOG — Read engineering notes on AI agents and MERN systems",
        href: "https://blogs.ahsanafzal.com",
        description: "Practical write-ups covering MCP servers in TypeScript, WhatsApp Cloud API webhooks, MongoDB indexing, and Next.js indexing fixes."
    },
    {
        icon: <Cpu size={20} />,
        tag: "DEVELOPER AUDIT",
        anchorText: "DEV//REALITY — Try the free AI developer profile checker",
        href: "https://devreality.ahsanafzal.com",
        description: "Automated audit for public GitHub repositories and developer portfolios with an evidence-based presentation score and improvement roadmap."
    },
    {
        icon: <Globe size={20} />,
        tag: "PUBLIC API DIRECTORY",
        anchorText: "API//RADAR — Browse the verified free API directory",
        href: "https://apis.ahsanafzal.com",
        description: "Curated public API catalog checking live availability, auth requirements, CORS headers, HTTPS support, latency, and AI stack matching."
    },
    {
        icon: <ImageIcon size={20} />,
        tag: "FORM UPLOAD TOOLS",
        anchorText: "FormFix: free photo and PDF resizer for forms",
        href: "https://formfix.ahsanafzal.com",
        description: "Compress, resize and convert photos and PDFs to meet form, visa and portal upload rules. Files are processed in your browser and never uploaded."
    }
];

// Direct links into the companion sites, with anchor text that says what the page is.
const POPULAR_LINKS: { label: string; href: string }[] = [
    {
        label: "WhatsApp Cloud API with Node.js: webhook setup, signature checks and sending messages",
        href: "https://blogs.ahsanafzal.com/blog/whatsapp-cloud-api-with-nodejs-webhook-setup-verification-and-sending-messages"
    },
    {
        label: "Free APIs that need no API key, re-tested with CORS results",
        href: "https://blogs.ahsanafzal.com/blog/free-apis-no-api-key-verified"
    },
    { label: "Compress a photo to under 100 KB", href: "https://formfix.ahsanafzal.com/compress-image-to-100kb" },
    { label: "Make a PDF smaller than 500 KB for an upload form", href: "https://formfix.ahsanafzal.com/compress-pdf-to-500kb" },
    { label: "Shrink an image to 30 KB", href: "https://formfix.ahsanafzal.com/compress-image-to-30kb" },
    { label: "Fit a signature or ID photo into 10 KB", href: "https://formfix.ahsanafzal.com/compress-image-to-10kb" },
    { label: "UK passport photo size and crop tool", href: "https://formfix.ahsanafzal.com/uk-passport-photo" },
    { label: "Canadian passport photo rules and cropper", href: "https://formfix.ahsanafzal.com/canada-passport-photo" }
];

const MoreFromMe: React.FC = () => {
    return (
        <section id="more" style={{ padding: "clamp(3rem, 6vw, 4.5rem) 1rem", position: "relative" }}>
            <div className="editorial-container">
                <SectionHeader
                    number="09"
                    tag="ECOSYSTEM"
                    title="More from me"
                    subtitle="Companion sites, engineering publications, and free developer tools maintained alongside client work."
                />

                <div className="row g-3 g-md-4">
                    {HUB_SITES.map((site, idx) => (
                        <div key={site.href} className="col-12 col-md-6 col-lg-3">
                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="m-card h-100 d-flex flex-column justify-content-between"
                                style={{
                                    padding: "1.5rem",
                                    border: "1px solid var(--m-border)",
                                    background: "var(--m-surface)"
                                }}
                            >
                                <div>
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <span
                                            style={{
                                                width: "36px",
                                                height: "36px",
                                                borderRadius: "9px",
                                                background: "rgba(59, 130, 246, 0.12)",
                                                color: "var(--m-accent)",
                                                display: "inline-flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            {site.icon}
                                        </span>
                                        <span className="font-mono-m" style={{ fontSize: "0.7rem", letterSpacing: "0.14em", color: "var(--m-dim)", fontWeight: 700 }}>
                                            {site.tag}
                                        </span>
                                    </div>

                                    <h3 style={{ fontSize: "1.075rem", fontWeight: 700, lineHeight: 1.4, marginBottom: "0.65rem" }}>
                                        <a
                                            href={site.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                color: "var(--m-text)",
                                                textDecoration: "none",
                                                display: "inline-flex",
                                                alignItems: "flex-start",
                                                gap: "0.35rem"
                                            }}
                                        >
                                            <span>{site.anchorText}</span>
                                            <ArrowUpRight size={16} style={{ flexShrink: 0, marginTop: "0.15rem", color: "var(--m-accent)" }} />
                                        </a>
                                    </h3>

                                    <p style={{ fontSize: "0.875rem", color: "var(--m-muted)", lineHeight: 1.6, margin: 0 }}>
                                        {site.description}
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>

                <h3 style={{ fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--m-dim)", margin: "2rem 0 0.75rem" }} className="font-mono-m">
                    Popular guides and tools
                </h3>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "0.4rem" }}>
                    {POPULAR_LINKS.map((link) => (
                        <li key={link.href} style={{ fontSize: "0.9rem", lineHeight: 1.5 }}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--m-accent)", textDecoration: "underline", textUnderlineOffset: "0.18em" }}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default MoreFromMe;
