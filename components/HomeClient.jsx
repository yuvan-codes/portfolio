"use client";

import { ModeProvider, useMode } from "@/lib/ModeContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import InteractiveBackground from "@/components/InteractiveBackground";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import EngineeringDNA from "@/components/EngineeringDNA";
import Experience from "@/components/Experience";
import FlagshipProject from "@/components/FlagshipProject";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import RecruiterView from "@/components/RecruiterView";
import CommandPalette from "@/components/CommandPalette";
import Terminal from "@/components/Terminal";

function EngineerView() {
  return (
    <main>
      <Hero />
      <About />
      <EngineeringDNA />
      <Experience />
      <FlagshipProject />
      <Projects />
      <Stack />
      <Certifications />
      <Contact />
    </main>
  );
}

function View() {
  const { mode } = useMode();
  return mode === "recruiter" ? <RecruiterView /> : <EngineerView />;
}

export default function HomeClient() {
  return (
    <ThemeProvider>
      <ModeProvider>
        <InteractiveBackground />
        <Nav />
        <View />
        <CommandPalette />
        <Terminal />
      </ModeProvider>
    </ThemeProvider>
  );
}
