"use client";

import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedWork from "../components/FeaturedWork";
import Achievements from "../components/Achievements";
import AgencyAgents from "../components/AgencyAgents";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import SelectedWork from "../components/SelectedWork";
import Awards from "../components/Awards";
import Education from "../components/Education";
import LatestPosts from "../components/LatestPosts";
import MoreFromMe from "../components/MoreFromMe";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { BlogPostPreview } from "../lib/rss";

interface MainViewProps {
    latestPosts: BlogPostPreview[];
}

const MainView: React.FC<MainViewProps> = ({ latestPosts }) => {
    useEffect(() => {
        if (typeof window !== "undefined" && window.location.hash) {
            const targetId = window.location.hash.replace("#", "");
            if (targetId) {
                const timer = setTimeout(() => {
                    const el = document.getElementById(targetId);
                    if (el) {
                        el.scrollIntoView({ behavior: "smooth" });
                    }
                }, 180);
                return () => clearTimeout(timer);
            }
        }
    }, []);

    return (
        <div className="App">
            <Navbar />
            <main>
                <Hero />
                <FeaturedWork />
                <Achievements />
                <AgencyAgents />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <SelectedWork />
                <Awards />
                <Education />
                <LatestPosts posts={latestPosts} />
                <MoreFromMe />
                <FAQ />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default MainView;
