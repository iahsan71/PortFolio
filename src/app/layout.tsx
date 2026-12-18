import type { Metadata } from "next";
import React from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Clarity } from "../components/Clarity";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import BreadcrumbData from "../components/BreadcrumbData";
import { SOCIAL_URLS } from "../lib/siteLinks";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/scss/style.scss";
import "../assets/scss/editorial-reference.scss";
import ClientShell from "../components/ClientShell";
import TrackClicks from "../components/TrackClicks";
import { personalInfo } from "../data/portfolioData";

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
        default: "Ahsan Afzal | Full Stack AI Engineer",
        template: "%s | Ahsan Afzal"
    },
    description: "Ahsan Afzal is a Full Stack AI Engineer building AI chatbots, WhatsApp automations, MCP servers and Next.js apps. 3+ years of production experience.",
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
        title: "Ahsan Afzal | Full Stack AI Engineer",
        description: "Ahsan Afzal is a Full Stack AI Engineer building AI chatbots, WhatsApp automations, MCP servers and Next.js apps. 3+ years of production experience.",
        images: [
            {
                url: "https://www.ahsanafzal.com/og-image.png",
                width: 1200,
                height: 630,
                alt: "Ahsan Afzal — Full Stack AI Engineer",
                type: "image/png"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Ahsan Afzal | Full Stack AI Engineer",
        description: "Ahsan Afzal is a Full Stack AI Engineer building AI chatbots, WhatsApp automations, MCP servers and Next.js apps. 3+ years of production experience.",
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
        ...SOCIAL_URLS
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
    return (
        <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
                />
            </head>
            <body>
                <GoogleAnalytics />
                <ClientShell>
                    {children}
                </ClientShell>
                <Analytics />
                <Clarity />
                <TrackClicks />
                <BreadcrumbData />
                <SpeedInsights />
            </body>
        </html>
    );
}

