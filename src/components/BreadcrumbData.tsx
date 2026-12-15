"use client";

import { usePathname } from "next/navigation";

const BASE = "https://www.ahsanafzal.com";

/** Inner pages without their own BreadcrumbList (case studies define theirs). */
const PAGES: Record<string, string> = {
    "/about": "About",
    "/work": "Work",
    "/privacy": "Privacy",
    "/games": "Games",
    "/games/zip": "Zip",
    "/games/signal": "Signal",
    "/games/flood": "Flood",
    "/games/merge": "Merge",
    "/games/mines": "Mines",
};

export default function BreadcrumbData() {
    const path = (usePathname() ?? "").replace(/\/+$/, "");
    const name = PAGES[path];
    if (!name) return null;

    const trail = [
        { name: "Home", item: `${BASE}/` },
        ...(path.startsWith("/games/") ? [{ name: "Games", item: `${BASE}/games/` }] : []),
        { name, item: `${BASE}${path}/` },
    ];

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })),
                }),
            }}
        />
    );
}
