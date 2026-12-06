import React from "react";
import Link from "next/link";
import { CASE_STUDY_LINKS } from "../data/caseStudyLinks";

/** Plain server-rendered link block: every case study, with a descriptive anchor. */
const SelectedWork: React.FC = () => (
    <section id="selected-work" aria-labelledby="selected-work-heading" style={{ padding: "0 1rem clamp(3rem, 6vw, 4.5rem)" }}>
        <div className="editorial-container">
            <h2 id="selected-work-heading" className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                Selected work
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.6rem" }}>
                {CASE_STUDY_LINKS.map((c) => (
                    <li key={c.slug}>
                        <Link href={`/work/${c.slug}/`} style={{ color: "var(--m-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                            {c.anchor}
                        </Link>
                    </li>
                ))}
            </ul>
            <p style={{ marginTop: "1rem", marginBottom: 0 }}>
                <Link href="/work/" style={{ color: "var(--m-muted)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    Browse all case studies
                </Link>
            </p>
        </div>
    </section>
);

export default SelectedWork;
