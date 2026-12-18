import type { Metadata } from "next";
import React from "react";
import WorkView from "../../components/WorkView";
import { personalInfo } from "../../data/portfolioData";

export const metadata: Metadata = {
    title: "All Work & Projects",
    description: "Explore the complete portfolio of full-stack web apps, AI platforms and real-time systems engineered by Ahsan Afzal, with a case study for each project.",
    alternates: {
        canonical: "https://www.ahsanafzal.com/work/"
    },
    openGraph: {
        title: `All Work & Projects | ${personalInfo.name}`,
        description: "Explore the complete portfolio of full-stack web apps, AI platforms and real-time systems engineered by Ahsan Afzal, with a case study for each project.",
        url: "https://www.ahsanafzal.com/work/",
        type: "website",
        images: [
            {
                url: "https://www.ahsanafzal.com/og-image.png",
                width: 1200,
                height: 630,
                alt: "Ahsan Afzal — Portfolio Projects"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: `All Work & Projects | ${personalInfo.name}`,
        description: "Explore the complete portfolio of full-stack web apps, AI platforms and real-time systems engineered by Ahsan Afzal, with a case study for each project.",
        images: ["https://www.ahsanafzal.com/og-image.png"]
    }
};

export default function WorkPage() {
    return (
        <>
            <WorkView />
            <aside className="editorial-container" aria-label="Companion projects" style={{ padding: "0 1rem 4rem" }}>
                <p style={{ color: "var(--m-dim)", fontSize: "0.95rem", maxWidth: "46rem" }}>
                    Two more things I run alongside client work:{" "}
                    <a href="https://formfix.ahsanafzal.com" target="_blank" rel="noopener noreferrer">
                        resize photos and PDFs for upload forms in your browser
                    </a>{" "}
                    and{" "}
                    <a href="https://blogs.ahsanafzal.com" target="_blank" rel="noopener noreferrer">
                        read the engineering notes behind these projects
                    </a>
                    .
                </p>
            </aside>
        </>
    );
}
