
import { Suspense } from "react";
import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import GitHubActivity from "@/components/github/GitHubActivity";

import GitHubSkeleton from "@/components/github/GitHubSkeleton";

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="ambient-background"
    >

      <Hero />

      <About />

      <Skills />

      <Services />

      <Projects />

      <Journey />

      <Certifications />

      {/* Live GitHub Activity */}

      <Suspense fallback={<GitHubSkeleton />}>

        <GitHubActivity />

      </Suspense>

      <Contact />

    </main>
  );
}
