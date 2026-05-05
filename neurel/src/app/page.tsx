"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Problem from "@/components/Problem";
import Manifesto from "@/components/Manifesto";
import Process from "@/components/Process";
import SocialProof from "@/components/SocialProof";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollToManifesto = () => {
    document.getElementById("manifesto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Nav />
      <main>
        <Hero onManifestoClick={scrollToManifesto} />
        <Ticker />
        <Problem />
        <Manifesto />
        <Process />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
