import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { faqData } from "../data/faqData";

const FAQ: React.FC = () => {
    return (
        <section id="faq" style={{ padding: "clamp(3.5rem, 7vw, 5rem) 1rem", position: "relative" }}>
            <div className="editorial-container-narrow">
                <SectionHeader
                    number="08"
                    tag="COMMON INQUIRIES"
                    title="Frequently Asked Questions"
                    subtitle="Clear answers regarding technical capabilities, project ownership, availability, and engineering practices."
                />

                <div className="d-flex flex-column gap-3">
                    {faqData.map((item, idx) => (
                        <details
                            key={item.question}
                            open={idx === 0}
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
                                    <HelpCircle
                                        size={16}
                                        className="m-faq-icon"
                                        style={{ flexShrink: 0 }}
                                        aria-hidden="true"
                                    />
                                    <span style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)", fontWeight: 600, lineHeight: 1.4 }}>
                                        {item.question}
                                    </span>
                                </span>
                                <ChevronDown
                                    size={16}
                                    className="m-faq-chevron"
                                    style={{ flexShrink: 0 }}
                                    aria-hidden="true"
                                />
                            </summary>

                            <div
                                style={{
                                    padding: "0 clamp(0.75rem, 2.5vw, 1.25rem) clamp(0.75rem, 2.5vw, 1.25rem)",
                                    color: "var(--m-muted)",
                                    fontSize: "clamp(0.825rem, 1.8vw, 0.9rem)",
                                    lineHeight: 1.6,
                                    borderTop: "1px solid var(--m-border)"
                                }}
                            >
                                <div style={{ paddingTop: "0.75rem" }}>{item.answer}</div>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
