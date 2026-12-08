import React from "react";
import { CheckCircle2, HelpCircle, ChevronDown } from "lucide-react";
import type { Project } from "../types/portfolio";

/**
 * Additive sections for case studies that keep the original ("legacy") layout.
 * Renders only the optional fields that exist on the project, after all existing content,
 * so nothing that is already on the page moves or changes. Case studies that use the
 * structured layout render these sections themselves and never use this component.
 */
export default function CaseStudyExtras({ project }: { project: Project }) {
    const { roleOwnership, whatIBuilt, architectureDiagram, faqs } = project;
    const hasBuilt = Boolean(whatIBuilt && whatIBuilt.length > 0);
    const hasFaqs = Boolean(faqs && faqs.length > 0);
    if (!roleOwnership && !hasBuilt && !architectureDiagram && !hasFaqs) return null;

    const h2Style = { fontSize: "1.65rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" } as const;
    const tag = (label: string) => (
        <div className="m-section-tag">
            <span className="m-tag-accent" />
            <span>{label}</span>
        </div>
    );

    return (
        <>
            {roleOwnership && (
                <section aria-labelledby="extra-role">
                    {tag("MY ROLE")}
                    <h2 id="extra-role" className="font-display" style={h2Style}>
                        Role &amp; Ownership
                    </h2>
                    <div className="m-card" style={{ padding: "1.5rem" }}>
                        <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--m-text)", margin: 0 }}>{roleOwnership}</p>
                    </div>
                </section>
            )}

            {hasBuilt && whatIBuilt && (
                <section aria-labelledby="extra-built">
                    {tag("WHAT I BUILT")}
                    <h2 id="extra-built" className="font-display" style={h2Style}>
                        What I Built
                    </h2>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                        {whatIBuilt.map((item) => (
                            <li key={item} className="m-card d-flex align-items-start gap-3" style={{ padding: "1.15rem 1.35rem" }}>
                                <CheckCircle2 size={18} style={{ color: "var(--m-accent)", marginTop: "2px", flexShrink: 0 }} aria-hidden="true" />
                                <span style={{ fontSize: "0.98rem", color: "var(--m-text)", lineHeight: 1.55 }}>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {architectureDiagram && (
                <section aria-labelledby="extra-architecture">
                    {tag("ARCHITECTURE")}
                    <h2 id="extra-architecture" className="font-display" style={h2Style}>
                        System Architecture
                    </h2>
                    <div className="m-card mb-3" style={{ padding: "1.25rem", overflowX: "auto" }}>
                        <pre
                            className="font-mono-m"
                            role="img"
                            aria-label={architectureDiagram.alt ?? `Architecture flow: ${architectureDiagram.layers.map((l) => l.layer).join(", ")}`}
                            style={{ fontSize: "0.8rem", color: "var(--m-accent)", margin: 0, lineHeight: 1.65, whiteSpace: "pre" }}
                        >
                            {architectureDiagram.flow}
                        </pre>
                    </div>
                    <div className="row g-3">
                        {architectureDiagram.layers.map((node) => (
                            <div key={node.layer} className="col-md-6">
                                <div className="m-card h-100" style={{ padding: "1.15rem" }}>
                                    <span
                                        className="font-mono-m d-block mb-1"
                                        style={{ fontSize: "0.75rem", color: "var(--m-accent)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}
                                    >
                                        {node.layer}
                                    </span>
                                    <p style={{ fontSize: "0.9rem", color: "var(--m-muted)", margin: 0, lineHeight: 1.55 }}>{node.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {hasFaqs && faqs && (
                <section aria-labelledby="extra-faq">
                    {tag("FAQ")}
                    <h2 id="extra-faq" className="font-display" style={h2Style}>
                        Frequently Asked Questions
                    </h2>
                    <div className="d-flex flex-column gap-3">
                        {faqs.map((faq, i) => (
                            <details key={faq.question} open={i === 0} className="m-card m-faq-details" style={{ padding: 0, overflow: "hidden" }}>
                                <summary
                                    className="w-100 text-start d-flex align-items-center justify-content-between"
                                    style={{ background: "transparent", color: "var(--m-text)", cursor: "pointer", padding: "clamp(0.75rem, 2.5vw, 1.15rem)", gap: "0.65rem" }}
                                >
                                    <span className="d-flex align-items-center" style={{ gap: "0.65rem" }}>
                                        <HelpCircle size={16} className="m-faq-icon" style={{ flexShrink: 0 }} aria-hidden="true" />
                                        <span style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)", fontWeight: 600, lineHeight: 1.4 }}>{faq.question}</span>
                                    </span>
                                    <ChevronDown size={16} className="m-faq-chevron" style={{ flexShrink: 0 }} aria-hidden="true" />
                                </summary>
                                <div
                                    style={{
                                        padding: "0 clamp(0.75rem, 2.5vw, 1.25rem) clamp(0.75rem, 2.5vw, 1.25rem)",
                                        color: "var(--m-muted)",
                                        fontSize: "0.925rem",
                                        lineHeight: 1.6,
                                        borderTop: "1px solid var(--m-border)",
                                    }}
                                >
                                    <div style={{ paddingTop: "0.75rem" }}>{faq.answer}</div>
                                </div>
                            </details>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}
