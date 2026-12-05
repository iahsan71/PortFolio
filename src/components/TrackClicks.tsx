"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Privacy-friendly click events via Vercel Web Analytics (no cookies).
 * One delegated listener classifies links by href and sends only a fixed label.
 * It never sends the href, email address, phone number or any page text.
 */
const SITES: Array<[string, string]> = [
    ["blogs.ahsanafzal.com", "blog"],
    ["devreality.ahsanafzal.com", "devreality"],
    ["apis.ahsanafzal.com", "api-radar"],
];

function classify(a: HTMLAnchorElement): [string, Record<string, string>] | null {
    const raw = a.getAttribute("href") || "";
    if (a.hasAttribute("download") && raw.toLowerCase().endsWith(".pdf")) return ["resume_download", {}];
    if (raw.startsWith("mailto:")) return ["contact_click", { method: "email" }];
    if (raw.includes("wa.me/")) return ["contact_click", { method: "whatsapp" }];
    if (raw.includes("linkedin.com/")) return ["contact_click", { method: "linkedin" }];
    for (const [host, name] of SITES) {
        if (raw.includes(host)) return ["cta_click", { target: name }];
    }
    const m = raw.match(/^\/work\/([a-z0-9-]+)\/?$/i);
    if (m) return ["case_study_open", { slug: m[1] }];
    return null;
}

export default function TrackClicks() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.("a");
            if (!a) return;
            const hit = classify(a as HTMLAnchorElement);
            if (!hit) return;
            try {
                track(hit[0], hit[1]);
            } catch {
                /* analytics must never break the page */
            }
        };
        document.addEventListener("click", onClick, { capture: true });
        return () => document.removeEventListener("click", onClick, { capture: true });
    }, []);
    return null;
}
