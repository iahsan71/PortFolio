import React from "react";
import { tokens } from "../../lib/designTokens";

// Static stand-in for the 3D scene. A server component: it is part of the HTML,
// so it is what visitors see with JavaScript off, with reduced motion, without
// WebGL, or before the 3D chunk has loaded.
export default function SceneFallback() {
    const rings = [70, 105, 140, 175, 210];
    return (
        <svg
            className="lab-stage__fallback"
            viewBox="0 0 800 450"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
        >
            <g fill="none" strokeWidth="1" opacity="0.55">
                {rings.map((r, i) => (
                    <ellipse key={r} cx="400" cy="225" rx={r * 1.6} ry={r * 0.62} stroke={i % 2 ? tokens.violet : tokens.cyan} transform={`rotate(${-12 + i * 9} 400 225)`} />
                ))}
            </g>
            <polygon points="400,170 445,205 430,255 370,255 355,205" fill="none" stroke={tokens.cyan} strokeWidth="2" />
            <circle cx="400" cy="225" r="14" fill={tokens.primary} opacity="0.9" />
            {[ [560, 150], [250, 290], [610, 300], [300, 120], [470, 345] ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="7" fill={i % 2 ? tokens.violet : tokens.cyan} />
            ))}
        </svg>
    );
}
