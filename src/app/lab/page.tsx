import type { Metadata } from "next";
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CanvasWrapper from "../../components/3d/CanvasWrapper";
import SceneFallback from "../../components/3d/SceneFallback";
import "../../assets/scss/pilot.scss";

export const metadata: Metadata = {
    title: { absolute: "Product universe pilot | Ahsan Afzal" },
    description: "Pilot of a lazy-loaded 3D scene for the portfolio: five products orbiting a core.",
    // A pilot, not a page to rank: keep it out of search until it is approved.
    robots: { index: false, follow: true },
    alternates: { canonical: "https://www.ahsanafzal.com/lab/" }
};

// All text and links are plain server-rendered HTML. The canvas is decoration.
const PRODUCTS = [
    { name: "Portfolio", url: "https://www.ahsanafzal.com", blurb: "Work, case studies and background." },
    { name: "DEV//REALITY", url: "https://devreality.ahsanafzal.com", blurb: "Checks a public GitHub profile against its claims." },
    { name: "API Radar", url: "https://apis.ahsanafzal.com", blurb: "Free public APIs, probed and timestamped." },
    { name: "FormFix", url: "https://formfix.ahsanafzal.com", blurb: "Resize photos and PDFs to fit upload limits, in the browser." },
    { name: "BUILD//LOG", url: "https://blogs.ahsanafzal.com", blurb: "Engineering notes on AI agents and full-stack work." }
];

export default function LabPage() {
    return (
        <div className="App lab-page">
            <Navbar />
            <main style={{ paddingTop: "7rem", paddingBottom: "6rem" }}>
                <div className="editorial-container">
                    <h1 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
                        Product universe (pilot)
                    </h1>
                    <p style={{ maxWidth: "60ch", color: "var(--dr-text-muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                        Five products orbit a central core. The scene is generated in code and loads only on capable devices;
                        everything it represents is listed below as ordinary links.
                    </p>

                    <CanvasWrapper label="Decorative 3D scene: five objects orbiting a central core">
                        <SceneFallback />
                    </CanvasWrapper>

                    <ul className="lab-products">
                        {PRODUCTS.map((p) => (
                            <li key={p.name}>
                                <a href={p.url}>
                                    <strong>{p.name}</strong>
                                    <small>{p.blurb}</small>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
            <Footer />
        </div>
    );
}
