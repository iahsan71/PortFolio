import type { Metadata } from "next";
import React from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Clarity } from "../components/Clarity";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import BreadcrumbData from "../components/BreadcrumbData";
import { SOCIAL_URLS } from "../lib/siteLinks";
import { PERSON_ID, PERSON_PHOTO_URL, SITE_URL } from "../lib/identity";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/scss/style.scss";
import "../assets/scss/editorial-reference.scss";
import ClientShell from "../components/ClientShell";
import TrackClicks from "../components/TrackClicks";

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
        default: "Ahsan Afzal | Full Stack AI Engineer: Chatbots, WhatsApp & MCP",
        template: "%s | Ahsan Afzal"
    },
    description: "Full Stack AI Engineer in Pakistan building AI chatbots, WhatsApp automations and MCP servers with Next.js and Node.js. See case studies and the tools I built.",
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
        title: "Ahsan Afzal | Full Stack AI Engineer: Chatbots, WhatsApp & MCP",
        description: "Full Stack AI Engineer in Pakistan building AI chatbots, WhatsApp automations and MCP servers with Next.js and Node.js. See case studies and the tools I built.",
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
        title: "Ahsan Afzal | Full Stack AI Engineer: Chatbots, WhatsApp & MCP",
        description: "Full Stack AI Engineer in Pakistan building AI chatbots, WhatsApp automations and MCP servers with Next.js and Node.js. See case studies and the tools I built.",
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

// Canonical single Person @id ("https://www.ahsanafzal.com/#person") used across all sites.
// /about adds a ProfilePage that points at this same entity.
const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    "name": "Ahsan Afzal",
    "jobTitle": "Full Stack AI Engineer",
    "worksFor": {
        "@type": "Organization",
        "name": "NextPak Agile Solutions",
        "url": "https://nextpak.org"
    },
    "url": SITE_URL,
    "image": PERSON_PHOTO_URL,
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Gujrat",
        "addressCountry": "PK"
    },
    "description": "Ahsan Afzal is a Full Stack AI Engineer from Gujrat, Pakistan, with 3+ years of production experience building AI chatbots, WhatsApp automations and MCP servers on a React, Next.js, Node.js, Express and MongoDB foundation.",
    "sameAs": [
        ...SOCIAL_URLS
    ],
    "knowsAbout": [
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "MongoDB",
        "TypeScript",
        "AI chatbots",
        "WhatsApp automation",
        "MCP servers"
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

