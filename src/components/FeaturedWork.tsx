import React from "react";
import Link from "next/link";
import { projectsData } from "../data/portfolioData";

const FEATURED = ["nextassist-ai", "nexa", "tealpot"];

/** Three flagship case studies right under the hero, each with a link to the full write-up. */
const FeaturedWork: React.FC = () => {
    const items = FEATURED.flatMap((slug) => projectsData.filter((p) => p.slug === slug));
    return (
        <section aria-labelledby="featured-work-heading" style={{ padding: "0 1rem clamp(2rem, 5vw, 3rem)" }}>
            <div className="editorial-container">
                <h2 id="featured-work-heading" className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "1rem" }}>
                    Featured work
                </h2>
                <div className="row g-3">
                    {items.map((p) => (
                        <div key={p.slug} className="col-12 col-md-4">
                            <div className="m-card h-100" style={{ padding: "1rem", background: "var(--m-surface)", border: "1px solid var(--m-border)" }}>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "0 0 0.4rem", color: "var(--m-text)" }}>{p.title}</h3>
                                <p style={{ fontSize: "0.85rem", color: "var(--m-muted)", lineHeight: 1.5, margin: "0 0 0.75rem" }}>
                                    {p.shortDescription}
                                </p>
                                <Link href={`/work/${p.slug}/`} style={{ color: "var(--m-accent)", fontWeight: 600, fontSize: "0.85rem" }}>
                                    View case study
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedWork;
