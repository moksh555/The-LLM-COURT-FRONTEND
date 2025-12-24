import React from "react";

import Header from "../../components/LandingPage/Header";
import Hero from "../../components/LandingPage/Hero";
import HowItWorks from "../../components/LandingPage/HowItWorks";
import Features from "../../components/LandingPage/Features";
import Trust from "../../components/LandingPage/Trust";
import Footer from "../../components/LandingPage/Footer";
import NextUpdates from "../../components/LandingPage/NextUpdates";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100">
      <Header />

      <main className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-10 md:pt-16">
        <Hero />
        <HowItWorks />
        <Features />
        <NextUpdates />
        <Trust />
        <Footer />
      </main>
    </div>
  );
}
