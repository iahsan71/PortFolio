"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const STAT_LINKS: Record<string, { href: string; ariaLabel: string }> = {
    "Years Experience": { href: "/about/", ariaLabel: "Read about Ahsan Afzal experience and background" },
    "Shipped Projects": { href: "/work/", ariaLabel: "Browse all shipped projects and case studies" },
    "Technologies Listed": { href: "#skills", ariaLabel: "View full technical skills stack" }
};

const Achievements: React.FC = () => {
    return (
        <section id="stats" style={{ padding: "clamp(2.5rem, 5vw, 4rem) 1rem", position: "relative" }}>
            <div className="editorial-container">
                <div className="m-stats-grid">
                    {personalInfo.stats?.map((stat, idx) => {
                        const target = STAT_LINKS[stat.label] || { href: "/work/", ariaLabel: stat.label };
                        return (
                            <motion.div
                                key={idx}
                                className="m-stat-box"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Link
                                    href={target.href}
                                    aria-label={target.ariaLabel}
                                    style={{ textDecoration: "none", display: "flex", flexDirection: "column", height: "100%" }}
                                >
                                    <span className="m-stat-number font-mono-m">
                                        {stat.numeric}
                                        {stat.suffix && (
                                            <span
                                                className="m-stat-suffix"
                                                style={stat.suffix.trim().length > 1 ? { fontSize: "0.48em", marginLeft: "0.15em", fontWeight: 600 } : undefined}
                                            >
                                                {stat.suffix}
                                            </span>
                                        )}
                                    </span>
                                    <span className="m-stat-label">{stat.label}</span>
                                    <span className="m-stat-desc">{stat.description}</span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
