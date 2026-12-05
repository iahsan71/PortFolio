import type { Metadata } from "next";
import React from "react";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/scss/style.scss";
import "../assets/scss/editorial-reference.scss";
import ClientShell from "../components/ClientShell";
import TrackClicks from "../components/TrackClicks";
import { personalInfo } from "../data/portfolioData";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-poppins",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-inter",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-jetbrains",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://www.ahsanafzal.com"),
    title: {
        default: "Ahsan Afzal | Full Stack AI Developer",
        template: "%s | Ahsan Afzal"
    },
    description: "Full Stack AI Engineer with 3+ years of experience building AI chatbots, WhatsApp automations, MCP servers, and Next.js web apps.",
    authors: [{ name: "Ahsan Afzal", url: "https://www.ahsanafzal.com" }],
    creator: "Ahsan Afzal",
    alternates: {
        canonical: "https://www.ahsanafzal.com/"
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://www.ahsanafzal.com/",
        siteName: "Ahsan Afzal",
        title: "Ahsan Afzal | Full Stack AI Developer",
        description: "AI Chatbots, WhatsApp Automation & MCP Servers | React, Next.js, Node.js. 3+ years of production experience.",
        images: [
            {
                url: "https://www.ahsanafzal.com/og-image.png",
                width: 1200,
                height: 630,
                alt: "Ahsan Afzal — Full Stack AI Developer",
                type: "image/png"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Ahsan Afzal | Full Stack AI Developer",
        description: "AI Chatbots, WhatsApp Automation & MCP Servers | React, Next.js, Node.js. 3+ years of production experience.",
        images: ["https://www.ahsanafzal.com/og-image.png"]
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "48x48" },
            { url: "/favicon.svg", type: "image/svg+xml" },
            { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" }
        ],
        apple: "/apple-touch-icon.png"
    },
    manifest: "/manifest.json"
};

// Canonical single Person @id ("https://www.ahsanafzal.com/#person") used across all sites
const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.ahsanafzal.com/#person",
    "name": "Ahsan Afzal",
    "jobTitle": "Full Stack AI Engineer",
    "worksFor": {
        "@type": "Organization",
        "name": "NextPak Agile Solutions",
        "url": "https://nextpak.org"
    },
    "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Virtual University of Pakistan"
    },
    "url": "https://www.ahsanafzal.com",
    "image": "https://www.ahsanafzal.com/og-image.png",
    "email": personalInfo.email,
    "address": {
        "@type": "PostalAddress",
        "addressCountry": personalInfo.location
    },
    "description": "Full Stack AI Engineer with 3+ years of production experience building AI chatbots, WhatsApp automations, and MCP servers on top of a solid MERN and Next.js foundation.",
    "sameAs": [
        "https://github.com/iahsan71",
        "https://www.linkedin.com/in/dev-ahsanafzal"
    ],
    "knowsAbout": [
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "AI agents",
        "MCP servers",
        "WhatsApp automation"
    ]
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;

    return (
        <html lang="en" className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
                />
            </head>
            <body>
                {gaId && (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                            strategy="afterInteractive"
                        />
                        <Script id="google-analytics" strategy="afterInteractive">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${gaId}');
                            `}
                        </Script>
                    </>
                )}
                <ClientShell>
                    {children}
                </ClientShell>
                <Analytics />
                <TrackClicks />
                <SpeedInsights />
            </body>
        </html>
    );
}

