import React from "react";
import Link from "next/link";
import { GAMES_DATA } from "../../data/gamesData";
import { GAME_GUIDES } from "../../data/gameGuides";

/** Plain server-rendered text under a game, so the page has real content without JavaScript. */
export default function GameGuide({ slug }: { slug: "flood" | "merge" | "mines" | "zip" }) {
    const guide = GAME_GUIDES.find((g) => g.slug === slug);
    if (!guide) return null;
    const others = GAMES_DATA.filter((g) => g.slug !== slug);

    return (
        <section aria-labelledby={`guide-${slug}`} style={{ padding: "3rem 1rem 0" }}>
            <div className="editorial-container-prose" style={{ color: "var(--m-muted)", lineHeight: 1.7 }}>
                <h2 id={`guide-${slug}`} className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--m-text)", marginBottom: "0.75rem" }}>
                    {guide.heading}
                </h2>
                <p>{guide.whatItIs}</p>
                <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginTop: "1.25rem" }}>Rules</h3>
                <p>{guide.howToPlay}</p>
                <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginTop: "1.25rem" }}>Controls</h3>
                <p>{guide.controls}</p>
                <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginTop: "1.25rem" }}>Scoring</h3>
                <p>{guide.scoring}</p>
                <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginTop: "1.25rem" }}>Tips</h3>
                <p>{guide.tips}</p>
                <h3 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--m-text)", marginTop: "1.25rem" }}>More games</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.4rem" }}>
                    {others.map((g) => (
                        <li key={g.slug}>
                            <Link href={`/games/${g.slug}/`} style={{ color: "var(--m-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                                {g.title}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/games/" style={{ color: "var(--m-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                            All arcade games
                        </Link>
                    </li>
                </ul>
            </div>
        </section>
    );
}
