import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { personalInfo, projectsData } from "../../../data/portfolioData";
import { getRelatedCaseStudies } from "../../../data/caseStudyLinks";
import CaseStudyExtras from "../../../components/CaseStudyExtras";
import {
    ArrowLeft,
    ArrowUpRight,
    ChevronDown,
    ExternalLink,
    Github,
    CheckCircle2,
    HelpCircle
} from "lucide-react";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return projectsData.map((p) => ({
        slug: p.slug
    }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const params = await props.params;
    const project = projectsData.find((p) => p.slug === params.slug);
    if (!project) return { title: "Project Not Found" };

    return {
        title: `${project.title} — Case Study`,
        description: project.metaDescription || project.summaryParagraph || project.shortDescription,
        alternates: {
            canonical: `https://www.ahsanafzal.com/work/${project.slug}/`
        },
        openGraph: {
            title: `${project.title} — Case Study | ${personalInfo.name}`,
            description: project.summaryParagraph || project.shortDescription,
            url: `https://www.ahsanafzal.com/work/${project.slug}/`,
            type: "article",
            images: [
                {
                    url: "https://www.ahsanafzal.com/og-image.png",
                    width: 1200,
                    height: 630,
                    alt: project.title
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: `${project.title} — Case Study | ${personalInfo.name}`,
            description: project.summaryParagraph || project.shortDescription,
            images: ["https://www.ahsanafzal.com/og-image.png"]
        }
    };
}

export default async function ProjectCaseStudyPage(props: PageProps) {
    const params = await props.params;
    const project = projectsData.find((p) => p.slug === params.slug);
    if (!project) notFound();

    const relatedCaseStudies = getRelatedCaseStudies(project.slug);
    const related = projectsData.filter((p) => p.slug !== project.slug).slice(0, 2);

    const softwareAppJsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": project.title,
        "applicationCategory": "WebApplication",
        "operatingSystem": "All modern browsers",
        "author": {
            "@id": "https://www.ahsanafzal.com/#person"
        },
        "description": project.summaryParagraph || project.shortDescription,
        "url": project.liveUrl || `https://www.ahsanafzal.com/work/${project.slug}/`
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.ahsanafzal.com/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Work",
                "item": "https://www.ahsanafzal.com/work/"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": project.title,
                "item": `https://www.ahsanafzal.com/work/${project.slug}/`
            }
        ]
    };

    const faqJsonLd = project.faqs && project.faqs.length > 0
        ? {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": project.faqs.map((item) => ({
                "@type": "Question",
                "name": item.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.answer
                }
            }))
        }
        : null;

    const isStructuredCaseStudy = Boolean(project.summaryParagraph);

    const structuredTags = (() => {
        let idx = 0;
        const next = (show: boolean, label: string) =>
            show ? `${String(++idx).padStart(2, "0")} · ${label}` : "";
        return {
            summary: next(true, "SUMMARY"),
            role: next(Boolean(project.roleOwnership), "MY ROLE"),
            problem: next(Boolean(project.problem), "PROBLEM"),
            whatIBuilt: next(Boolean(project.whatIBuilt && project.whatIBuilt.length > 0), "WHAT I BUILT"),
            architecture: next(Boolean(project.architectureDiagram), "ARCHITECTURE"),
            result: next(Boolean(project.verifiedResults && project.verifiedResults.length > 0), "RESULT"),
            stack: next(Boolean(project.technologies && project.technologies.length > 0), "STACK"),
            lessons: next(Boolean(project.lessons && project.lessons.length > 0), "LESSONS"),
            faq: next(Boolean(project.faqs && project.faqs.length > 0), "FAQ")
        };
    })();

    const legacyTags = (() => {
        let idx = 0;
        const next = (show: boolean, label: string) =>
            show ? `${String(++idx).padStart(2, "0")} · ${label}` : "";
        return {
            overview: next(true, "OVERVIEW"),
            capabilities: next(true, "CAPABILITIES"),
            architecture: next(true, "ARCHITECTURE & TECH STACK"),
            challenges: next(project.challenges.length > 0, "CHALLENGES & OVERCOMING BOTTLENECKS")
        };
    })();

    return (
        <div className="App">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            {faqJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                />
            )}

            <Navbar />

            <main style={{ paddingTop: "clamp(5.5rem, 8vw, 7rem)", paddingBottom: "clamp(3.5rem, 6vw, 6rem)" }}>
                <div className="editorial-container-narrow">
                    {/* Breadcrumb Navigation */}
                    <nav aria-label="Breadcrumb" className="d-flex align-items-center gap-2 mb-4 font-mono-m" style={{ fontSize: "clamp(0.7rem, 1.8vw, 0.775rem)", color: "var(--m-muted)" }}>
                        <Link href="/" style={{ color: "var(--m-muted)", textDecoration: "none" }}>
                            HOME
                        </Link>
                        <span>/</span>
                        <Link href="/work/" style={{ color: "var(--m-muted)", textDecoration: "none" }}>
                            WORK
                        </Link>
                        <span>/</span>
                        <span style={{ color: "var(--m-accent)" }}>{project.title}</span>
                    </nav>

                    {/* Project Header */}
                    <div className="mb-4">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                            <span className="m-pill m-pill-accent">
                                {project.categoryTag}
                            </span>
                            <span className="m-pill">
                                <span>STATUS:</span>
                                <span style={{ color: project.status === "OFFLINE" ? "var(--m-muted)" : "#10b981", fontWeight: 700 }}>{project.status}</span>
                            </span>
                            <span className="m-pill">
                                <span>TYPE:</span>
                                <span style={{ color: project.ownership === "Client Project" ? "#10b981" : project.ownership === "Personal Project" ? "var(--m-accent)" : "var(--m-text)", fontWeight: 700 }}>
                                    {project.ownership}
                                </span>
                            </span>
                            {(project.hasAiTag || project.slug === "nextassist-ai" || project.slug === "nexa") && (
                                <span className="m-pill" style={{ borderColor: "rgba(59, 130, 246, 0.4)", background: "rgba(59, 130, 246, 0.15)", color: "var(--m-accent)", fontWeight: 700 }}>
                                    AI
                                </span>
                            )}
                        </div>

                        <h1
                            className="font-display"
                            style={{
                                fontSize: "clamp(1.85rem, 5vw, 4.25rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.035em",
                                color: "var(--m-text)",
                                lineHeight: 1.08,
                                marginBottom: "1rem"
                            }}
                        >
                            {project.title}
                        </h1>

                        <p style={{ fontSize: "clamp(0.95rem, 2.2vw, 1.2rem)", color: "var(--m-muted)", lineHeight: 1.65, maxWidth: "44rem" }}>
                            {project.shortDescription}
                        </p>
                    </div>

                    {/* Metadata Strip */}
                    <div
                        className="row g-3 py-3 mb-5"
                        style={{
                            borderTop: "1px solid var(--m-border)",
                            borderBottom: "1px solid var(--m-border)",
                            margin: 0
                        }}
                    >
                        <div className="col-6 col-md-3">
                            <span className="font-mono-m d-block" style={{ fontSize: "0.7rem", color: "var(--m-dim)", textTransform: "uppercase" }}>
                                CLIENT / ORG
                            </span>
                            <span style={{ fontSize: "0.95rem", color: "var(--m-text)", fontWeight: 600 }}>
                                {project.client}
                            </span>
                        </div>
                        <div className="col-6 col-md-3">
                            <span className="font-mono-m d-block" style={{ fontSize: "0.7rem", color: "var(--m-dim)", textTransform: "uppercase" }}>
                                MY ROLE
                            </span>
                            <span style={{ fontSize: "0.95rem", color: "var(--m-text)", fontWeight: 600 }}>
                                {project.role}
                            </span>
                        </div>
                        <div className="col-6 col-md-3">
                            <span className="font-mono-m d-block" style={{ fontSize: "0.7rem", color: "var(--m-dim)", textTransform: "uppercase" }}>
                                TIMELINE
                            </span>
                            <span style={{ fontSize: "0.95rem", color: "var(--m-text)", fontWeight: 600 }}>
                                {project.timeline}
                            </span>
                        </div>
                        <div className="col-6 col-md-3">
                            <span className="font-mono-m d-block" style={{ fontSize: "0.7rem", color: "var(--m-dim)", textTransform: "uppercase" }}>
                                ACTION
                            </span>
                            <div className="d-flex align-items-center gap-2">
                                {!project.liveUrl && project.liveNote && (
                                    <span style={{ fontSize: "0.95rem", color: "var(--m-muted)" }}>{project.liveNote}</span>
                                )}
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${project.title} live website`}
                                        className="m-pill m-pill-accent"
                                        style={{ padding: "0.2rem 0.5rem", textDecoration: "none" }}
                                    >
                                        <span>Live Product</span>
                                        <ArrowUpRight size={12} />
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} GitHub repository`}
                                        className="m-pill"
                                        style={{ padding: "0.2rem 0.5rem", textDecoration: "none" }}
                                    >
                                        <Github size={12} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Hero Screenshot */}
                    <div
                        className="mb-5 rounded-4 overflow-hidden position-relative"
                        style={{
                            aspectRatio: "16 / 9",
                            width: "100%",
                            border: "1px solid var(--m-border-strong)",
                            background: "#0e0f12"
                        }}
                    >
                        <Image
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 850px"
                            style={{ objectFit: "cover" }}
                        />
                    </div>

                    {isStructuredCaseStudy ? (
                        /* Structured Case Study Order: Summary -> My role -> Problem -> What I built -> Architecture -> Result -> Stack -> Lessons -> FAQ */
                        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
                            {/* 1. Summary */}
                            <section aria-labelledby="section-summary">
                                <div className="m-section-tag">
                                    <span className="m-tag-accent" />
                                    <span>{structuredTags.summary}</span>
                                </div>
                                <h2 id="section-summary" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.85rem" }}>
                                    Product Overview
                                </h2>
                                <p style={{ fontSize: "1.08rem", lineHeight: 1.75, color: "var(--m-muted)", margin: 0 }}>
                                    {project.summaryParagraph}
                                </p>
                            </section>

                            {/* 2. My Role */}
                            {project.roleOwnership && (
                                <section aria-labelledby="section-role">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.role}</span>
                                    </div>
                                    <h2 id="section-role" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.85rem" }}>
                                        Role &amp; Ownership
                                    </h2>
                                    <div className="m-card" style={{ padding: "1.5rem" }}>
                                        <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--m-text)", margin: 0 }}>
                                            {project.roleOwnership}
                                        </p>
                                    </div>
                                </section>
                            )}

                            {/* 3. Problem */}
                            {project.problem && (
                                <section aria-labelledby="section-problem">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.problem}</span>
                                    </div>
                                    <h2 id="section-problem" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.85rem" }}>
                                        The Engineering Problem
                                    </h2>
                                    <div className="m-card" style={{ padding: "1.5rem", borderColor: "rgba(239, 68, 68, 0.25)" }}>
                                        <p style={{ fontSize: "1rem", color: "var(--m-muted)", lineHeight: 1.7, margin: 0 }}>
                                            {project.problem}
                                        </p>
                                    </div>
                                </section>
                            )}

                            {/* 4. What I Built */}
                            {project.whatIBuilt && project.whatIBuilt.length > 0 && (
                                <section aria-labelledby="section-built">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.whatIBuilt}</span>
                                    </div>
                                    <h2 id="section-built" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        What I Built
                                    </h2>
                                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                                        {project.whatIBuilt.map((item, idx) => (
                                            <li
                                                key={idx}
                                                className="m-card d-flex align-items-start gap-3"
                                                style={{ padding: "1.15rem 1.35rem" }}
                                            >
                                                <CheckCircle2 size={18} style={{ color: "var(--m-accent)", marginTop: "2px", flexShrink: 0 }} />
                                                <span style={{ fontSize: "0.98rem", color: "var(--m-text)", lineHeight: 1.55 }}>
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {/* 5. Architecture */}
                            {project.architectureDiagram && (
                                <section aria-labelledby="section-architecture">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.architecture}</span>
                                    </div>
                                    <h2 id="section-architecture" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        System Architecture
                                    </h2>

                                    <div className="m-card mb-3" style={{ padding: "1.25rem", overflowX: "auto" }}>
                                        <pre
                                            className="font-mono-m"
                                            style={{
                                                fontSize: "0.8rem",
                                                color: "var(--m-accent)",
                                                margin: 0,
                                                lineHeight: 1.65,
                                                whiteSpace: "pre"
                                            }}
                                        >
                                            {project.architectureDiagram.flow}
                                        </pre>
                                    </div>

                                    <div className="row g-3">
                                        {project.architectureDiagram.layers.map((node) => (
                                            <div key={node.layer} className="col-md-6">
                                                <div className="m-card h-100" style={{ padding: "1.15rem" }}>
                                                    <span className="font-mono-m d-block mb-1" style={{ fontSize: "0.75rem", color: "var(--m-accent)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                                                        {node.layer}
                                                    </span>
                                                    <p style={{ fontSize: "0.9rem", color: "var(--m-muted)", margin: 0, lineHeight: 1.55 }}>
                                                        {node.detail}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* 6. Result (Omitted automatically if verifiedResults is empty) */}
                            {project.verifiedResults && project.verifiedResults.length > 0 && (
                                <section aria-labelledby="section-result">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.result}</span>
                                    </div>
                                    <h2 id="section-result" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        Measured Results &amp; Verification
                                    </h2>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                                        {project.verifiedResults.map((res) => (
                                            <div
                                                key={res.claim}
                                                className="m-card"
                                                style={{
                                                    padding: "1.25rem 1.4rem",
                                                    background: "rgba(16, 185, 129, 0.04)",
                                                    border: "1px solid rgba(16, 185, 129, 0.22)"
                                                }}
                                            >
                                                <div className="font-mono-m mb-1" style={{ fontSize: "0.75rem", color: "#34d399", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                                                    {res.claim}
                                                </div>
                                                <div style={{ fontSize: "1.02rem", color: "var(--m-text)", fontWeight: 600, marginBottom: "0.35rem" }}>
                                                    Baseline &amp; Result: {res.baselineAndResult}
                                                </div>
                                                <p style={{ fontSize: "0.9rem", color: "var(--m-muted)", margin: 0, lineHeight: 1.55 }}>
                                                    <strong style={{ color: "var(--m-text)" }}>How measured:</strong> {res.howMeasured}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* 7. Stack */}
                            {project.technologies && project.technologies.length > 0 && (
                                <section aria-labelledby="section-stack">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.stack}</span>
                                    </div>
                                    <h2 id="section-stack" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        Technology Stack
                                    </h2>
                                    <div className="m-card" style={{ padding: "1.35rem" }}>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                            {project.technologies.map((tech, tIdx) => (
                                                <span
                                                    key={tIdx}
                                                    className="m-tag font-mono-m"
                                                    style={{
                                                        padding: "0.45rem 0.85rem",
                                                        fontSize: "0.825rem",
                                                        background: "rgba(255, 255, 255, 0.04)",
                                                        border: "1px solid var(--m-border)"
                                                    }}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            )}

                            {/* 8. Lessons (Omitted when empty) */}
                            {project.lessons && project.lessons.length > 0 && (
                                <section aria-labelledby="section-lessons">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.lessons}</span>
                                    </div>
                                    <h2 id="section-lessons" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        Lessons Learned
                                    </h2>
                                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                        {project.lessons.map((lesson, lIdx) => (
                                            <li key={lIdx} className="m-card" style={{ padding: "1.15rem", color: "var(--m-muted)", fontSize: "0.95rem" }}>
                                                {lesson}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {/* 9. FAQ */}
                            {project.faqs && project.faqs.length > 0 && (
                                <section aria-labelledby="section-faq">
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{structuredTags.faq}</span>
                                    </div>
                                    <h2 id="section-faq" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                        Frequently Asked Questions
                                    </h2>
                                    <div className="d-flex flex-column gap-3">
                                        {project.faqs.map((faq, fIdx) => (
                                            <details
                                                key={faq.question}
                                                open={fIdx === 0}
                                                className="m-card m-faq-details"
                                                style={{ padding: 0, overflow: "hidden" }}
                                            >
                                                <summary
                                                    className="w-100 text-start d-flex align-items-center justify-content-between"
                                                    style={{
                                                        background: "transparent",
                                                        color: "var(--m-text)",
                                                        cursor: "pointer",
                                                        padding: "clamp(0.75rem, 2.5vw, 1.15rem)",
                                                        gap: "0.65rem"
                                                    }}
                                                >
                                                    <span className="d-flex align-items-center" style={{ gap: "0.65rem" }}>
                                                        <HelpCircle size={16} className="m-faq-icon" style={{ flexShrink: 0 }} aria-hidden="true" />
                                                        <span style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)", fontWeight: 600, lineHeight: 1.4 }}>
                                                            {faq.question}
                                                        </span>
                                                    </span>
                                                    <ChevronDown size={16} className="m-faq-chevron" style={{ flexShrink: 0 }} aria-hidden="true" />
                                                </summary>
                                                <div
                                                    style={{
                                                        padding: "0 clamp(0.75rem, 2.5vw, 1.25rem) clamp(0.75rem, 2.5vw, 1.25rem)",
                                                        color: "var(--m-muted)",
                                                        fontSize: "0.925rem",
                                                        lineHeight: 1.6,
                                                        borderTop: "1px solid var(--m-border)"
                                                    }}
                                                >
                                                    <div style={{ paddingTop: "0.75rem" }}>{faq.answer}</div>
                                                </div>
                                            </details>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    ) : (
                        /* Existing layout preserved for non-upgraded entries (Lord's Hub & Portfolio) */
                        <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
                            <div>
                                <div className="m-section-tag">
                                    <span className="m-tag-accent" />
                                    <span>{legacyTags.overview}</span>
                                </div>
                                <h2 className="font-display" style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                    Project Background &amp; Mission
                                </h2>
                                <p style={{ fontSize: "1.1rem", lineHeight: 1.75, color: "var(--m-muted)", margin: 0 }}>
                                    {project.fullDescription}
                                </p>
                            </div>

                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="m-card h-100" style={{ padding: "1.75rem", borderColor: "rgba(239, 68, 68, 0.25)" }}>
                                        <span className="font-mono-m d-block mb-2" style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#f87171", fontWeight: 700 }}>
                                            THE CORE BOTTLENECK
                                        </span>
                                        <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.75rem" }}>
                                            The Challenge
                                        </h3>
                                        <p style={{ fontSize: "0.95rem", color: "var(--m-muted)", lineHeight: 1.65, margin: 0 }}>
                                            {project.problem}
                                        </p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="m-card h-100" style={{ padding: "1.75rem", borderColor: "rgba(16, 185, 129, 0.25)" }}>
                                        <span className="font-mono-m d-block mb-2" style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#34d399", fontWeight: 700 }}>
                                            ENGINEERED RESOLUTION
                                        </span>
                                        <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.75rem" }}>
                                            The Solution
                                        </h3>
                                        <p style={{ fontSize: "0.95rem", color: "var(--m-muted)", lineHeight: 1.65, margin: 0 }}>
                                            {project.solution}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="m-section-tag">
                                    <span className="m-tag-accent" />
                                    <span>{legacyTags.capabilities}</span>
                                </div>
                                <h2 className="font-display" style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1.25rem" }}>
                                    Key System Capabilities
                                </h2>
                                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                                    {project.features.map((feat, idx) => (
                                        <div key={idx} className="m-card d-flex align-items-start gap-3" style={{ padding: "1.25rem" }}>
                                            <CheckCircle2 size={18} style={{ color: "var(--m-accent)", marginTop: "2px", flexShrink: 0 }} />
                                            <span style={{ fontSize: "1rem", color: "var(--m-text)", lineHeight: 1.5 }}>{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="m-section-tag">
                                    <span className="m-tag-accent" />
                                    <span>{legacyTags.architecture}</span>
                                </div>
                                <h2 className="font-display" style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                                    Technical Implementation
                                </h2>
                                <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "var(--m-muted)", marginBottom: "1.5rem" }}>
                                    {project.architecture}
                                </p>
                                <div className="m-card" style={{ padding: "1.5rem" }}>
                                    <span className="font-mono-m d-block mb-3" style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--m-dim)" }}>
                                        STACK USED ON THIS SYSTEM
                                    </span>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                        {project.technologies.map((tech, tIdx) => (
                                            <span key={tIdx} className="m-tag font-mono-m" style={{ padding: "0.45rem 0.85rem", fontSize: "0.825rem", background: "rgba(255, 255, 255, 0.04)", border: "1px solid var(--m-border)" }}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {project.challenges.length > 0 && (
                                <div>
                                    <div className="m-section-tag">
                                        <span className="m-tag-accent" />
                                        <span>{legacyTags.challenges}</span>
                                    </div>
                                    <h2 className="font-display" style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1.25rem" }}>
                                        Engineering Hurdles Solved
                                    </h2>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                        {project.challenges.map((c, idx) => (
                                            <div key={idx} className="m-card" style={{ padding: "1.5rem" }}>
                                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.5rem" }}>
                                                    Issue {idx + 1}: {c.challenge}
                                                </h3>
                                                <p style={{ fontSize: "0.925rem", color: "var(--m-muted)", lineHeight: 1.6, margin: 0 }}>
                                                    <strong style={{ color: "var(--m-accent)" }}>Resolution:</strong> {c.solution}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {project.results && (
                                <div className="m-card p-4 rounded-4" style={{ background: "rgba(16, 185, 129, 0.05)", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
                                    <span className="font-mono-m d-block mb-1 text-success" style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>
                                        IMPACT &amp; RESULTS
                                    </span>
                                    <p style={{ fontSize: "1.1rem", color: "var(--m-text)", fontWeight: 500, margin: 0, lineHeight: 1.6 }}>
                                        {project.results}
                                    </p>
                                </div>
                            )}

                            {/* Additive sections (role, what I built, architecture, FAQ) when the entry provides them */}
                            <CaseStudyExtras project={project} />
                        </div>
                    )}

                    {/* Action CTAs */}
                    <div className="d-flex flex-wrap align-items-center gap-3 pt-4 mt-5" style={{ borderTop: "1px solid var(--m-border)" }}>
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live website`}
                                className="m-btn-primary"
                            >
                                <span>Launch Live App</span>
                                <ExternalLink size={15} />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Inspect ${project.title} repository`}
                                className="m-btn-secondary"
                            >
                                <Github size={15} />
                                <span>Inspect Repository</span>
                            </a>
                        )}
                        <Link href="/work/" className="m-btn-secondary" style={{ marginLeft: "auto", gap: "0.5rem" }}>
                            <ArrowLeft size={15} style={{ marginRight: "0.25rem" }} />
                            <span>Back to all projects</span>
                        </Link>
                    </div>

                    {/* Related Projects */}
                    <div className="mt-5 pt-5" style={{ borderTop: "1px solid var(--m-border)" }}>
                        <div className="m-section-tag">
                            <span className="m-tag-accent" />
                            <span>EXPLORE MORE</span>
                        </div>
                        <h3 className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1.5rem" }}>
                            Related Systems
                        </h3>

                        <div className="row g-3">
                            {related.map((rel) => (
                                <div key={rel.id} className="col-md-6">
                                    <Link
                                        href={`/work/${rel.slug}/`}
                                        aria-label={`Read the ${rel.title} case study`}
                                        className="m-card d-block h-100"
                                        style={{ padding: "1.25rem", textDecoration: "none" }}
                                    >
                                        <span className="font-mono-m d-block mb-1" style={{ fontSize: "0.7rem", color: "var(--m-accent)" }}>
                                            {rel.categoryTag}
                                        </span>
                                        <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.4rem" }}>
                                            {rel.title}
                                        </h4>
                                        <p style={{ fontSize: "0.85rem", color: "var(--m-muted)", margin: 0, lineHeight: 1.5 }}>
                                            {rel.shortDescription}
                                        </p>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Related case studies (links only) */}
                    <nav aria-label="Related case studies" className="mt-4 pt-4" style={{ borderTop: "1px solid var(--m-border)" }}>
                        <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.75rem" }}>
                            Related case studies
                        </h3>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.5rem" }}>
                            {relatedCaseStudies.map((c) => (
                                <li key={c.slug}>
                                    <Link href={`/work/${c.slug}/`} style={{ color: "var(--m-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                                        {c.anchor}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </main>

            <Footer />
        </div>
    );
}
