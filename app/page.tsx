'use client';

import React from 'react';
// We add curly braces here to match your files' named exports
import { HeroSection } from '@/components/hero-section';
import { InteractiveTerminal } from '@/components/interactive-terminal';
import ResumeDownload from '@/components/resume-download'; // Keeps its regular import since we just fixed this one!
import { SkillsArchitecture } from '@/components/skills-architecture';
import { ProjectShowcase } from '@/components/project-showcase';
import { Timeline } from '@/components/timeline';
import { ContactFooter } from '@/components/contact-footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 antialiased selection:bg-emerald-500/30">
      {/* 1. Welcoming Hero Branding */}
      <HeroSection />

      {/* 2. Interactive IDE Code Preview Terminal */}
      <InteractiveTerminal />

      {/* 3. Your Hardware vs Software Resume Toggles */}
      <ResumeDownload />

      {/* 4. Categorized Technical Grid Stack */}
      <SkillsArchitecture />

      {/* 5. Live Showcase Cards with Metrics */}
      <ProjectShowcase />

      {/* 6. Education & Milestone Matrix */}
      <Timeline />

      {/* 7. Active Hiring Status Footer */}
      <ContactFooter />
    </main>
  );
}
