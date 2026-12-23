"use client";

import dynamic from "next/dynamic";
import React, { useCallback, useEffect, useRef, useState } from "react";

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
}

export default function CanvasWrapper({ children, label }: Props) {
    const stageRef = useRef<HTMLDivElement>(null);
    const [capable, setCapable] = useState(false);
    const [lowPower, setLowPower] = useState(false);
    const [nearViewport, setNearViewport] = useState(false);
    const [inView, setInView] = useState(false);
    const [tabVisible, setTabVisible] = useState(true);
    const [ready, setReady] = useState(false);

    // Capability: WebGL, no reduced motion, no data-saver. Re-checked if the motion preference changes.
    useEffect(() => {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const check = () => setCapable(!motion.matches && !conn?.saveData && webglAvailable());
        check();
        setLowPower(window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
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

    const onReady = useCallback(() => setReady(true), []);
    const showScene = capable && nearViewport;

    return (
        <div ref={stageRef} className={`lab-stage${ready ? " lab-stage--live" : ""}`} role="img" aria-label={label}>
            {children}
            {showScene && <Scene active={inView && tabVisible} lowPower={lowPower} onReady={onReady} />}
        </div>
    );
}
