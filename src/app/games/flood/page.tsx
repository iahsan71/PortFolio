import type { Metadata } from "next";
import React from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { FloodGame } from "../../../components/games/FloodGame";
import GameGuide from "../../../components/games/GameGuide";

export const metadata: Metadata = {
    title: "Flood Fill | Arcade",
    description: "Expand your color territory across the 12x12 board in 25 moves or less using the cellular flood algorithm. A free browser puzzle game by Ahsan Afzal.",
    alternates: {
        canonical: "https://www.ahsanafzal.com/games/flood/"
    }
};

export default function FloodGamePage() {
    return (
        <div className="App">
            <Navbar />
            <main style={{ paddingTop: "7rem", paddingBottom: "6rem" }}>
                <FloodGame />
                <GameGuide slug="flood" />
            </main>
            <Footer />
        </div>
    );
}

