"use client";

import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const Achievements: React.FC = () => {
    return (
        <section id="stats" style={{ padding: "clamp(2.5rem, 5vw, 4rem) 1rem", position: "relative" }}>
            <div className="editorial-container">
                <div className="m-stats-grid">
                    {personalInfo.stats?.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            className="m-stat-box"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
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
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
