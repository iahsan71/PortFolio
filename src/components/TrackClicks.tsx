"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { track as gaTrack } from "../lib/ga";

/**
 * Privacy-friendly click events via Vercel Web Analytics (no cookies).
 * One delegated listener classifies links by href and sends only a fixed label.
 * It never sends the href, email address, phone number or any page text.
 */
const SITES: Array<[string, string]> = [
    ["blogs.ahsanafzal.com", "blog"],
    ["devreality.ahsanafzal.com", "devreality"],
    ["apis.ahsanafzal.com", "api-radar"],
    ["formfix.ahsanafzal.com", "formfix"],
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

const CONTACT_HOSTS: Array<[string, string]> = [
    ["mailto:", "email"],
    ["linkedin.com/", "linkedin"],
    ["github.com/", "github"],
    ["upwork.com/", "upwork"],
    ["fiverr.com/", "fiverr"],
    ["wa.me/", "whatsapp"],
];

/** The Google Analytics events for one clicked link or button. Fixed labels only. */
function classifyForGa(el: HTMLElement): Array<[string, Record<string, string>]> {
    const raw = el.getAttribute("href") || "";
    const location = el.closest("header, nav") ? "header" : el.closest("footer") ? "footer" : "body";
    const hits: Array<[string, Record<string, string>]> = [];
    if (el.hasAttribute("download") && raw.toLowerCase().endsWith(".pdf")) {
        return [["resume_download", {}], ["resume_click", { label: "resume_pdf", location }]];
    }
    // The contact form's submit button counts as a contact click (the send itself is a separate event).
    if (el.matches('#contact button[type="submit"]')) hits.push(["contact_click", { method: "form", label: "contact_form" }]);
    const contact = CONTACT_HOSTS.find(([needle]) => raw.includes(needle));
    if (contact) hits.push(["contact_click", { method: contact[1], label: contact[1] }]);
    const project = raw.match(/^\/work\/([a-z0-9-]+)\/?$/i);
    if (project) hits.push(["project_click", { project: project[1] }]);
    const site = SITES.find(([host]) => raw.includes(host));
    if (site) {
        hits.push(["cta_click", { label: site[1], location }]);
        hits.push(["outbound_click", { label: site[1], location }]);
    }
    else if (raw.includes("#contact") || el.matches(".m-btn-primary, .m-navbar-btn")) {
        const target = raw.startsWith("/") ? raw : raw.startsWith("#") ? raw : "button";
        hits.push(["cta_click", { label: target, location }]);
    }
    return hits;
}

export default function TrackClicks() {
    useEffect(() => {
        const started = new Set<string>();
        // First touch or key press on a game page counts as starting that game.
        const onPlay = (e: Event) => {
            const game = window.location.pathname.match(/^\/games\/([a-z0-9-]+)\/?$/i)?.[1];
            if (!game || started.has(game)) return;
            if (!(e.target as Element | null)?.closest?.("main, button")) return;
            if ((e.target as Element).closest("a, nav, header, footer")) return;
            started.add(game);
            gaTrack("game_start", { game });
        };
        const onGaClick = (e: MouseEvent) => {
            const el = (e.target as Element | null)?.closest?.("a, button") as HTMLElement | null;
            if (!el) return;
            for (const [name, params] of classifyForGa(el)) gaTrack(name, params);
        };
        document.addEventListener("click", onGaClick, { capture: true });
        document.addEventListener("click", onPlay, { capture: true });
        document.addEventListener("keydown", onPlay, { capture: true });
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
        return () => {
            document.removeEventListener("click", onClick, { capture: true });
            document.removeEventListener("click", onGaClick, { capture: true });
            document.removeEventListener("click", onPlay, { capture: true });
            document.removeEventListener("keydown", onPlay, { capture: true });
        };
    }, []);
    return null;
}
