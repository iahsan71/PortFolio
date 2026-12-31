import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
    title: "Privacy Policy and Analytics",
    description: "What this portfolio site collects: Vercel Web Analytics, Speed Insights, Google Analytics, the contact form and game scores saved in your browser.",
    alternates: { canonical: "https://www.ahsanafzal.com/privacy/" },
};

const h2 = { fontSize: "1.25rem", marginTop: "2.5rem" } as const;

export default function PrivacyPage() {
    return (
        <div className="App">
            <Navbar />
            <main style={{ paddingTop: "7rem", paddingBottom: "6rem" }}>
                <div className="editorial-container-prose">
                    <div className="mb-4">
                        <Link href="/" className="font-mono-m d-inline-flex align-items-center gap-2" style={{ fontSize: "0.775rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--m-muted)", textDecoration: "none" }}>
                            <ArrowLeft size={14} style={{ marginRight: "0.25rem" }} />
                            <span>BACK TO HOME</span>
                        </Link>
                    </div>
                    <h1>Privacy</h1>
                    <p className="font-mono-m" style={{ fontSize: "0.8rem", color: "var(--m-muted)" }}>
                        Last updated: <time dateTime="2026-12-14">2026-12-14</time>
                    </p>
                    <p>This page describes what this site actually collects. It is a personal portfolio with no accounts and no ads.</p>

                    <h2 style={h2}>Vercel Web Analytics and Speed Insights</h2>
                    <p>
                        The site uses Vercel Web Analytics and Vercel Speed Insights. They do not use cookies. They record page views, the referrer, the country, the device and browser type, and Core Web Vitals performance timings. They also record a few anonymous events: which kind of contact link was clicked (email, WhatsApp or LinkedIn), resume downloads, which case study was opened (the project slug only), and clicks on links to my other three sites. No email addresses, phone numbers, link addresses or typed text are sent with these events.
                    </p>

                    <h2 style={h2}>Google Analytics and Microsoft Clarity</h2>
                    <p>
                        This site uses Google Analytics and Microsoft Clarity. Both use cookies for analytics, shared between ahsanafzal.com and its subdomains. For visitors in the European Economic Area, the United Kingdom and Switzerland these cookies stay off, and only limited cookieless data is sent.
                    </p>
                    <p>
                        Google Analytics records pages viewed, approximate location, device and browser type, and events such as which kind of button or link was clicked. Microsoft Clarity records sessions: page addresses, clicks, scrolling, mouse movement, and what the page showed, with text typed into form fields masked. See the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> and the <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft Privacy Statement</a>.
                    </p>

                    <h2 style={h2}>Contact form</h2>
                    <p>
                        If you send a message through the contact form, the name, email address and message you type are sent to Formspree, which delivers them to me by email. If you email me or message me on WhatsApp directly, those services receive what you send.
                    </p>

                    <h2 style={h2}>Games</h2>
                    <p>
                        The games page saves your best scores and daily streak in your own browser (local storage). That data stays on your device and is never sent to me.
                    </p>

                    <h2 style={h2}>Questions</h2>
                    <p>Use the contact section on the <Link href="/">home page</Link> to ask about anything here.</p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
