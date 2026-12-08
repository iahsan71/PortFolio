"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { projectsData } from "../data/portfolioData";
import { ArrowLeft, ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WorkView() {
    const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const categories = useMemo(() => {
        const unique = Array.from(new Set(projectsData.map((p) => p.category)));
        return ["ALL", ...unique];
    }, []);

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { ALL: projectsData.length + 2 };
        projectsData.forEach((p) => {
            counts[p.category] = (counts[p.category] || 0) + 1;
        });
        counts["AI Products"] = (counts["AI Products"] || 0) + 2;
        return counts;
    }, []);

    const showDevReality = useMemo(() => {
        const matchesCategory = selectedCategory === "ALL" || selectedCategory === "AI Products";
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            "dev//reality".includes(q) ||
            "devreality".includes(q) ||
            "free ai developer profile and portfolio assessment".includes(q) ||
            "github audit portfolio review ai".includes(q);
        return matchesCategory && matchesSearch;
    }, [selectedCategory, searchQuery]);

    const showApiRadar = useMemo(() => {
        const matchesCategory = selectedCategory === "ALL" || selectedCategory === "AI Products";
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            "api radar".includes(q) ||
            "api//radar".includes(q) ||
            "free verified-api directory with an ai idea-to-api-stack tool".includes(q) ||
            "apis directory cors latency architect".includes(q);
        return matchesCategory && matchesSearch;
    }, [selectedCategory, searchQuery]);

    const filteredProjects = useMemo(() => {
        return projectsData.filter((project) => {
            const matchesCategory = selectedCategory === "ALL" || project.category === selectedCategory;
            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                project.title.toLowerCase().includes(q) ||
                project.shortDescription.toLowerCase().includes(q) ||
                project.technologies.some((t) => t.toLowerCase().includes(q));
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <div className="App">
            <Navbar />

            <main style={{ paddingTop: "clamp(5.5rem, 8vw, 7rem)", paddingBottom: "clamp(3.5rem, 6vw, 6rem)" }}>
                <div className="editorial-container">
                    {/* Breadcrumb */}
                    <div className="mb-4">
                        <Link
                            href="/"
                            className="font-mono-m d-inline-flex align-items-center gap-2"
                            style={{
                                fontSize: "0.775rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.18em",
                                color: "var(--m-muted)",
                                textDecoration: "none"
                            }}
                        >
                            <ArrowLeft size={14} style={{ marginRight: "0.25rem" }} />
                            <span>BACK TO HOME</span>
                        </Link>
                    </div>

                    {/* Page Header */}
                    <div className="mb-5">
                        <div className="m-section-tag">
                            <span className="m-tag-accent" />
                            <span>COMPLETE ARCHIVE</span>
                        </div>
                        <h1
                            className="font-display"
                            style={{
                                fontSize: "clamp(2rem, 5.5vw, 4rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.03em",
                                color: "var(--m-text)",
                                lineHeight: 1.1,
                                marginBottom: "1rem"
                            }}
                        >
                            Everything I&apos;ve Shipped
                        </h1>
                        <p style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)", color: "var(--m-muted)", maxWidth: "42rem", lineHeight: 1.6, margin: 0 }}>
                            Full-stack web applications, AI tools, real-time architectures, and client platforms engineered with Next.js, Node.js, Express, and MongoDB.
                        </p>
                    </div>

                    {/* Filter & Search Bar */}
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mb-5 pb-4" style={{ borderBottom: "1px solid var(--m-border)" }}>
                        {/* Category Pills */}
                        <div className="d-flex flex-wrap gap-2">
                            {categories.map((cat) => {
                                const isActive = selectedCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat)}
                                        className="font-mono-m"
                                        style={{
                                            border: `1px solid ${isActive ? "var(--m-accent)" : "var(--m-border)"}`,
                                            background: isActive ? "rgba(59, 130, 246, 0.15)" : "var(--m-surface)",
                                            color: isActive ? "var(--m-accent)" : "var(--m-muted)",
                                            borderRadius: "9999px",
                                            padding: "0.45rem 1rem",
                                            fontSize: "0.75rem",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.15em",
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.4rem"
                                        }}
                                    >
                                        <span>{cat}</span>
                                        <span style={{ opacity: 0.6 }}>{categoryCounts[cat] || 0}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search Input */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.6rem",
                                background: "var(--m-surface)",
                                border: "1px solid var(--m-border)",
                                borderRadius: "9999px",
                                padding: "0.45rem 1rem",
                                width: "100%",
                                maxWidth: "320px"
                            }}
                        >
                            <Search size={15} style={{ color: "var(--m-dim)" }} />
                            <input
                                id="project-search"
                                name="project-search"
                                aria-label="Search projects by title or technology"
                                type="text"
                                placeholder="Search stack, title..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    outline: "none",
                                    color: "var(--m-text)",
                                    fontSize: "0.85rem",
                                    width: "100%"
                                }}
                            />
                        </div>
                    </div>

                    {/* Project Grid */}
                    <h2 className="visually-hidden">Case Studies &amp; Projects Directory</h2>
                    {filteredProjects.length === 0 && !showDevReality && !showApiRadar ? (
                        <div className="text-center py-5" style={{ color: "var(--m-muted)" }}>
                            <p style={{ fontSize: "1.1rem" }}>No projects match your current filter criteria.</p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedCategory("ALL");
                                    setSearchQuery("");
                                }}
                                className="m-btn-secondary mt-2"
                            >
                                Reset filters
                            </button>
                        </div>
                    ) : (
                        <div className="row g-4">
                            <AnimatePresence>
                                {filteredProjects.map((project, idx) => (
                                    <div key={project.id} className="col-12 col-md-6">
                                        <motion.article
                                            className="m-project-card h-100"
                                            layout
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.98 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Top Card Meta Row */}
                                            <div className="d-flex flex-wrap justify-content-between align-items-center px-3 px-sm-4 pt-3 pb-2 font-mono-m gap-2" style={{ fontSize: "0.725rem", borderBottom: "1px solid var(--m-border)" }}>
                                                <div className="d-flex align-items-center gap-2">
                                                    <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: project.status === "OFFLINE" ? "var(--m-muted)" : "var(--m-accent)", boxShadow: project.status === "OFFLINE" ? "none" : "0 0 8px var(--m-accent)" }} />
                                                    <span style={{ color: project.status === "OFFLINE" ? "var(--m-muted)" : "var(--m-accent)", letterSpacing: "0.15em", fontWeight: 700 }}>{project.status || "LIVE"}</span>
                                                    <span style={{ opacity: 0.35, color: "var(--m-muted)" }}>•</span>
                                                    <span
                                                        style={{
                                                            fontSize: "0.68rem",
                                                            padding: "0.12rem 0.5rem",
                                                            borderRadius: "999px",
                                                            background: project.ownership === "Client Project" ? "rgba(16, 185, 129, 0.12)" : project.ownership === "Personal Project" ? "rgba(37, 99, 235, 0.12)" : "rgba(148, 163, 184, 0.12)",
                                                            color: project.ownership === "Client Project" ? "#10b981" : project.ownership === "Personal Project" ? "var(--m-accent)" : "var(--m-muted)",
                                                            fontWeight: 600,
                                                            letterSpacing: "0.04em"
                                                        }}
                                                    >
                                                        {project.ownership}
                                                    </span>
                                                </div>
                                                <span style={{ color: "var(--m-muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>{project.categoryTag}</span>
                                            </div>

                                            {/* Inset Preview Image */}
                                            <div style={{ padding: "0.85rem 0.85rem 0" }}>
                                                <div className="m-project-img-wrapper" style={{ borderRadius: "0.85rem", overflow: "hidden", border: "1px solid var(--m-border)", position: "relative", aspectRatio: "16 / 9" }}>
                                                    <Image
                                                        src={project.image}
                                                        alt={project.title}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="m-project-img"
                                                        style={{ objectFit: "cover" }}
                                                        priority={idx === 0}
                                                    />
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="m-project-body">
                                                <h3 className="m-project-title d-flex align-items-center gap-2">
                                                    <Link
                                                        href={`/work/${project.slug}/`}
                                                        aria-label={`View ${project.title} case study`}
                                                        style={{ color: "inherit", textDecoration: "none" }}
                                                    >
                                                        {project.title}
                                                    </Link>
                                                    {(project.hasAiTag || project.slug === "nextassist-ai" || project.slug === "nexa") && (
                                                        <span
                                                            className="font-mono-m d-inline-flex align-items-center"
                                                            style={{
                                                                fontSize: "0.625rem",
                                                                padding: "0.15rem 0.45rem",
                                                                borderRadius: "999px",
                                                                background: "rgba(59, 130, 246, 0.15)",
                                                                color: "var(--m-accent)",
                                                                border: "1px solid rgba(59, 130, 246, 0.4)",
                                                                fontWeight: 700,
                                                                letterSpacing: "0.08em",
                                                                lineHeight: 1
                                                            }}
                                                        >
                                                            AI
                                                        </span>
                                                    )}
                                                    <ArrowUpRight size={20} className="m-project-arrow transition-all ms-auto" />
                                                </h3>

                                                <p className="m-project-desc">
                                                    {project.shortDescription}
                                                </p>

                                                {/* Tech Stack */}
                                                <div className="m-project-tags">
                                                    {project.technologies.map((t, tIdx) => (
                                                        <span key={tIdx} className="m-tag">
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Footer Meta Row: CTA Button & Project Index */}
                                                <div className="d-flex justify-content-between align-items-center pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "auto" }}>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <Link
                                                            href={`/work/${project.slug}/`}
                                                            aria-label={`View ${project.title} case study`}
                                                            className="m-project-btn-cta"
                                                        >
                                                            <span>EXPLORE</span>
                                                            <ArrowUpRight size={14} />
                                                        </Link>
                                                        {project.liveUrl && (
                                                            <a
                                                                href={project.liveUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label={`Open ${project.title} live website`}
                                                                className="m-project-link font-mono-m"
                                                                style={{ fontSize: "0.775rem", padding: "0.4rem 0.6rem" }}
                                                            >
                                                                <ExternalLink size={13} />
                                                                <span>Demo</span>
                                                            </a>
                                                        )}
                                                    </div>

                                                    <span className="font-mono-m" style={{ fontSize: "0.8rem", color: "var(--m-dim)", fontWeight: 700 }}>
                                                        {project.projectNumber}
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.article>
                                    </div>
                                ))}
                                {showDevReality && (
                                    <div key="devreality-project" className="col-12 col-md-6">
                                        <motion.article
                                            className="m-project-card h-100"
                                            layout
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.98 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Top Card Meta Row */}
                                            <div className="d-flex flex-wrap justify-content-between align-items-center px-3 px-sm-4 pt-3 pb-2 font-mono-m gap-2" style={{ fontSize: "0.725rem", borderBottom: "1px solid var(--m-border)" }}>
                                                <div className="d-flex align-items-center gap-2">
                                                    <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
                                                    <span style={{ color: "#10b981", letterSpacing: "0.15em", fontWeight: 700 }}>LIVE</span>
                                                    <span style={{ opacity: 0.35, color: "var(--m-muted)" }}>•</span>
                                                    <span
                                                        style={{
                                                            fontSize: "0.68rem",
                                                            padding: "0.12rem 0.5rem",
                                                            borderRadius: "999px",
                                                            background: "rgba(37, 99, 235, 0.12)",
                                                            color: "var(--m-accent)",
                                                            fontWeight: 600,
                                                            letterSpacing: "0.04em"
                                                        }}
                                                    >
                                                        Personal Project
                                                    </span>
                                                </div>
                                                <span style={{ color: "var(--m-muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>AI ASSESSMENT TOOL</span>
                                            </div>

                                            {/* Visual Header Panel */}
                                            <div style={{ padding: "0.85rem 0.85rem 0" }}>
                                                <div
                                                    style={{
                                                        borderRadius: "0.85rem",
                                                        overflow: "hidden",
                                                        border: "1px solid var(--m-border)",
                                                        aspectRatio: "16 / 9",
                                                        background: "linear-gradient(135deg, #0B0F14 0%, #111827 65%, rgba(45, 212, 191, 0.16) 100%)",
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        justifyContent: "center",
                                                        padding: "1.75rem"
                                                    }}
                                                >
                                                    <span className="font-mono-m" style={{ fontSize: "0.72rem", color: "#2dd4bf", letterSpacing: "0.18em", marginBottom: "0.5rem" }}>
                                                        DEVREALITY.AHSANAFZAL.COM
                                                    </span>
                                                    <div className="font-display" style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                                                        DEV//REALITY
                                                    </div>
                                                    <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: "0.4rem 0 0", maxWidth: "24rem" }}>
                                                        Evidence-based GitHub audit, 30-second recruiter scan &amp; actionable portfolio roadmap.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="m-project-body">
                                                <h3 className="m-project-title d-flex align-items-center gap-2">
                                                    <a
                                                        href="https://devreality.ahsanafzal.com"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        style={{ color: "inherit", textDecoration: "none" }}
                                                    >
                                                        DEV//REALITY: free AI developer profile and portfolio assessment
                                                    </a>
                                                    <span
                                                        className="font-mono-m d-inline-flex align-items-center"
                                                        style={{
                                                            fontSize: "0.625rem",
                                                            padding: "0.15rem 0.45rem",
                                                            borderRadius: "999px",
                                                            background: "rgba(59, 130, 246, 0.15)",
                                                            color: "var(--m-accent)",
                                                            border: "1px solid rgba(59, 130, 246, 0.4)",
                                                            fontWeight: 700,
                                                            letterSpacing: "0.08em",
                                                            lineHeight: 1
                                                        }}
                                                    >
                                                        AI
                                                    </span>
                                                    <ArrowUpRight size={20} className="m-project-arrow transition-all ms-auto" />
                                                </h3>

                                                <p className="m-project-desc">
                                                    Inspects public GitHub repositories, README clarity, and portfolio performance to generate an evidence-based presentation score, code roast, and improvement roadmap.
                                                </p>

                                                <div className="m-project-tags">
                                                    {["AI Assessment", "GitHub Audit", "Portfolio Review", "Next.js"].map((tag) => (
                                                        <span key={tag} className="m-tag">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="d-flex justify-content-between align-items-center pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "auto" }}>
                                                    <a
                                                        href="https://devreality.ahsanafzal.com"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="Open DEV//REALITY live tool"
                                                        className="m-project-btn-cta"
                                                    >
                                                        <span>OPEN TOOL</span>
                                                        <ExternalLink size={14} />
                                                    </a>

                                                    <span className="font-mono-m" style={{ fontSize: "0.8rem", color: "var(--m-dim)", fontWeight: 700 }}>
                                                        07
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.article>
                                    </div>
                                )}
                                {showApiRadar && (
                                    <div key="apiradar-project" className="col-12 col-md-6">
                                        <motion.article
                                            className="m-project-card h-100"
                                            layout
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.98 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Top Card Meta Row */}
                                            <div className="d-flex flex-wrap justify-content-between align-items-center px-3 px-sm-4 pt-3 pb-2 font-mono-m gap-2" style={{ fontSize: "0.725rem", borderBottom: "1px solid var(--m-border)" }}>
                                                <div className="d-flex align-items-center gap-2">
                                                    <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
                                                    <span style={{ color: "#10b981", letterSpacing: "0.15em", fontWeight: 700 }}>LIVE</span>
                                                    <span style={{ opacity: 0.35, color: "var(--m-muted)" }}>•</span>
                                                    <span
                                                        style={{
                                                            fontSize: "0.68rem",
                                                            padding: "0.12rem 0.5rem",
                                                            borderRadius: "999px",
                                                            background: "rgba(37, 99, 235, 0.12)",
                                                            color: "var(--m-accent)",
                                                            fontWeight: 600,
                                                            letterSpacing: "0.04em"
                                                        }}
                                                    >
                                                        Personal Project
                                                    </span>
                                                </div>
                                                <span style={{ color: "var(--m-muted)", letterSpacing: "0.15em", textTransform: "uppercase" }}>API INTELLIGENCE DIRECTORY</span>
                                            </div>

                                            {/* Visual Header Panel */}
                                            <div style={{ padding: "0.85rem 0.85rem 0" }}>
                                                <div
                                                    style={{
                                                        borderRadius: "0.85rem",
                                                        overflow: "hidden",
                                                        border: "1px solid var(--m-border)",
                                                        aspectRatio: "16 / 9",
                                                        background: "linear-gradient(135deg, #0B0F14 0%, #0f172a 65%, rgba(59, 130, 246, 0.18) 100%)",
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        justifyContent: "center",
                                                        padding: "1.75rem"
                                                    }}
                                                >
                                                    <span className="font-mono-m" style={{ fontSize: "0.72rem", color: "#38bdf8", letterSpacing: "0.18em", marginBottom: "0.5rem" }}>
                                                        APIS.AHSANAFZAL.COM
                                                    </span>
                                                    <div className="font-display" style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                                                        API//RADAR
                                                    </div>
                                                    <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: "0.4rem 0 0", maxWidth: "24rem" }}>
                                                        Observed API availability, auth signals, CORS headers, HTTPS &amp; latency probes.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="m-project-body">
                                                <h3 className="m-project-title d-flex align-items-center gap-2">
                                                    <a
                                                        href="https://apis.ahsanafzal.com"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        style={{ color: "inherit", textDecoration: "none" }}
                                                    >
                                                        API Radar: free verified-API directory with an AI idea-to-API-stack tool
                                                    </a>
                                                    <span
                                                        className="font-mono-m d-inline-flex align-items-center"
                                                        style={{
                                                            fontSize: "0.625rem",
                                                            padding: "0.15rem 0.45rem",
                                                            borderRadius: "999px",
                                                            background: "rgba(59, 130, 246, 0.15)",
                                                            color: "var(--m-accent)",
                                                            border: "1px solid rgba(59, 130, 246, 0.4)",
                                                            fontWeight: 700,
                                                            letterSpacing: "0.08em",
                                                            lineHeight: 1
                                                        }}
                                                    >
                                                        AI
                                                    </span>
                                                    <ArrowUpRight size={20} className="m-project-arrow transition-all ms-auto" />
                                                </h3>

                                                <p className="m-project-desc">
                                                    Curated public API directory with automated availability, CORS, HTTPS, and latency checks alongside an AI Architect tool that maps app ideas to verified API stacks.
                                                </p>

                                                <div className="m-project-tags">
                                                    {["API Directory", "AI Architect", "MCP", "OpenAPI 3.1"].map((tag) => (
                                                        <span key={tag} className="m-tag">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="d-flex justify-content-between align-items-center pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "auto" }}>
                                                    <a
                                                        href="https://apis.ahsanafzal.com"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="Open API Radar live directory"
                                                        className="m-project-btn-cta"
                                                    >
                                                        <span>OPEN DIRECTORY</span>
                                                        <ExternalLink size={14} />
                                                    </a>

                                                    <span className="font-mono-m" style={{ fontSize: "0.8rem", color: "var(--m-dim)", fontWeight: 700 }}>
                                                        08
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.article>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
