import type { Metadata } from "next";
import React from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { SignalGame } from "../../../components/games/SignalGame";

export const metadata: Metadata = {
    title: "Signal — Lights Out | Arcade",
    description: "Invert intersecting nodes to switch off every active signal in this electronic logic matrix puzzle. A free browser puzzle game by Ahsan Afzal.",
    alternates: {
        canonical: "https://www.ahsanafzal.com/games/signal/"
    }
};

export default function SignalGamePage() {
    return (
        <div className="App">
            <Navbar />
            <main style={{ paddingTop: "7rem", paddingBottom: "6rem" }}>
                <SignalGame />
            </main>
            <Footer />
        </div>
    );
}

