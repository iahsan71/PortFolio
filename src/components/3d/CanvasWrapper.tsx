"use client";

import dynamic from "next/dynamic";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ORBIT_COLORS } from "../../lib/designTokens";
import { PRODUCTS } from "../../lib/products";

// The 3D chunk (three + react-three-fiber) is only requested after every check
// below passes, so visitors who fail any of them never download it.
const Scene = dynamic(() => import("./ProductUniverseScene"), { ssr: false });

function webglAvailable(): boolean {
    try {
        const canvas = document.createElement("canvas");
        return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
        return false;
    }
}

interface Props {
    /** Server-rendered static stand-in; stays in the HTML and is shown until the scene is live. */
    children: React.ReactNode;
    label: string;
    /** "hero" adds the heading and the always-visible product links; default is the standalone /lab stage */
    variant?: "lab" | "hero";
}

export default function CanvasWrapper({ children, label, variant = "lab" }: Props) {
    const hero = variant === "hero";
    const stageRef = useRef<HTMLDivElement>(null);
    const [still, setStill] = useState(false);
    const [hover, setHover] = useState<number | null>(null);
    const [capable, setCapable] = useState(false);
    const [lowPower, setLowPower] = useState(false);
    const [nearViewport, setNearViewport] = useState(false);
    const [inView, setInView] = useState(false);
    const [tabVisible, setTabVisible] = useState(true);
    const [scrolling, setScrolling] = useState(false);
    const [ready, setReady] = useState(false);

    // Capability: WebGL and no data-saver. Reduced motion still gets the scene, as one still frame.
    useEffect(() => {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        setCapable(!conn?.saveData && webglAvailable());
        setLowPower(window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
        const check = () => setStill(motion.matches);
        check();
        motion.addEventListener("change", check);
        return () => motion.removeEventListener("change", check);
    }, []);

    // Load when near the viewport; render only while actually in it.
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const load = new IntersectionObserver(([e]) => e.isIntersecting && setNearViewport(true), { rootMargin: "200px" });
        const live = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
        load.observe(el);
        live.observe(el);
        return () => {
            load.disconnect();
            live.disconnect();
        };
    }, []);

    useEffect(() => {
        const onVis = () => setTabVisible(!document.hidden);
        document.addEventListener("visibilitychange", onVis);
        return () => document.removeEventListener("visibilitychange", onVis);
    }, []);

    // Hero only: stop drawing while the page is scrolling so smooth scrolling (menu clicks) never competes
    // with the render loop. State flips only at the start and end of a scroll, not on every event.
    useEffect(() => {
        if (!hero) return;
        let timer: ReturnType<typeof setTimeout> | undefined;
        let active = false;
        const onScroll = () => {
            if (!active) {
                active = true;
                setScrolling(true);
            }
            clearTimeout(timer);
            timer = setTimeout(() => {
                active = false;
                setScrolling(false);
            }, 160);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            clearTimeout(timer);
        };
    }, [hero]);

    const onReady = useCallback(() => setReady(true), []);
    const showScene = capable && nearViewport;

    const stage = (
        <div
            ref={stageRef}
            className={`lab-stage${hero ? " lab-stage--hero" : ""}${ready ? " lab-stage--live" : ""}`}
            {...(hero ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
        >
            {children}
            {showScene && (
                <Scene
                    active={inView && tabVisible && !scrolling}
                    lowPower={lowPower}
                    onReady={onReady}
                    still={still}
                    onHover={setHover}
                    hovered={hover}
                />
            )}
            {!hero && hover !== null && <span className="lab-stage__tip" aria-hidden="true">{PRODUCTS[hover].name}</span>}
        </div>
    );

    if (!hero) return stage;

    return (
        <div className="hero3d-wrap" role="group" aria-label={label}>
            <p className="hero3d-heading">Products I built</p>
            {stage}
            <ul className="hero3d-legend">
                {PRODUCTS.map((p, i) => (
                    <li key={p.name}>
                        <a
                            href={p.url}
                            className={hover === i ? "is-hot" : undefined}
                            onMouseEnter={() => setHover(i)}
                            onMouseLeave={() => setHover(null)}
                            onFocus={() => setHover(i)}
                            onBlur={() => setHover(null)}
                        >
                            <span className="hero3d-dot" style={{ background: ORBIT_COLORS[i % ORBIT_COLORS.length] }} aria-hidden="true" />
                            {p.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
