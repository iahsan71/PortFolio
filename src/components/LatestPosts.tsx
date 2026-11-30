"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface BlogPostPreview {
    title: string;
    url: string;
    description: string;
    category: string;
    date: string;
}

const LATEST_POSTS: BlogPostPreview[] = [
    {
        title: "Next.js Site Not Indexed: 6 Technical Fixes & Diagnostics",
        url: "https://blogs.ahsanafzal.com/blog/nextjs-site-not-indexed-by-google",
        description: "Discover why Google fails to index Next.js pages, from canonical redirects and sitemap lastmod errors to thin hubs.",
        category: "Next.js",
        date: "Nov 22, 2026"
    },
    {
        title: "Speeding up MongoDB queries with compound indexes",
        url: "https://blogs.ahsanafzal.com/blog/speeding-up-mongodb-queries-with-compound-indexes",
        description: "Learn how to optimize MongoDB queries with compound indexes using the ESR rule to eliminate in-memory sorts and full scans.",
        category: "Performance",
        date: "Nov 22, 2026"
    },
    {
        title: "What is an MCP server and how to build one in TypeScript",
        url: "https://blogs.ahsanafzal.com/blog/what-is-an-mcp-server-and-how-to-build-one-in-typescript",
        description: "Build a Model Context Protocol (MCP) server in TypeScript with the official SDK, stdio transport, and Zod schema validation.",
        category: "AI Agents",
        date: "Nov 22, 2026"
    }
];

const LatestPosts: React.FC = () => {
    return (
        <section id="insights" style={{ padding: "clamp(3.5rem, 7vw, 5rem) 1rem", position: "relative" }}>
            <div className="editorial-container">
                <SectionHeader
                    number="07"
                    tag="BUILD//LOG"
                    title="Latest posts"
                    subtitle="Engineering notes from building production AI agents, full-stack Next.js systems, and high-throughput databases."
                    rightAction={
                        <a
                            href="https://blogs.ahsanafzal.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="m-btn-secondary d-none d-sm-inline-flex"
                        >
                            <span>Read the blog</span>
                            <ArrowUpRight size={15} />
                        </a>
                    }
                />

                <div className="row g-3 g-md-4">
                    {LATEST_POSTS.map((post, idx) => (
                        <div key={post.url} className="col-12 col-md-4">
                            <motion.article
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
                                    <div className="d-flex justify-content-between align-items-center mb-3 font-mono-m" style={{ fontSize: "0.7rem" }}>
                                        <span className="m-pill m-pill-accent" style={{ padding: "0.2rem 0.55rem" }}>
                                            {post.category}
                                        </span>
                                        <span style={{ color: "var(--m-dim)" }}>{post.date}</span>
                                    </div>

                                    <h3
                                        style={{
                                            fontSize: "1.125rem",
                                            fontWeight: 700,
                                            lineHeight: 1.35,
                                            marginBottom: "0.75rem"
                                        }}
                                    >
                                        <a
                                            href={post.url}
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
                                            <span>{post.title}</span>
                                        </a>
                                    </h3>

                                    <p
                                        style={{
                                            fontSize: "0.875rem",
                                            color: "var(--m-muted)",
                                            lineHeight: 1.6,
                                            marginBottom: "1.25rem"
                                        }}
                                    >
                                        {post.description}
                                    </p>
                                </div>

                                <div className="pt-3" style={{ borderTop: "1px solid var(--m-border)" }}>
                                    <a
                                        href={post.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-mono-m d-inline-flex align-items-center gap-1"
                                        style={{
                                            fontSize: "0.75rem",
                                            color: "var(--m-accent)",
                                            textDecoration: "none",
                                            fontWeight: 600,
                                            letterSpacing: "0.06em"
                                        }}
                                    >
                                        <BookOpen size={13} />
                                        <span>READ POST</span>
                                        <ArrowUpRight size={13} />
                                    </a>
                                </div>
                            </motion.article>
                        </div>
                    ))}
                </div>

                {/* Mobile Blog CTA */}
                <div className="text-center d-sm-none mt-4">
                    <a
                        href="https://blogs.ahsanafzal.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-btn-secondary w-100"
                    >
                        <span>Read the blog</span>
                        <ArrowUpRight size={15} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LatestPosts;
