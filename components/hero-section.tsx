'use client';

import { motion } from 'framer-motion';
import { Cpu, Code2, ChevronRight, Sparkles } from 'lucide-react';
import { InteractiveTerminal } from './interactive-terminal';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center py-12 md:py-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Typography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Engineering Portfolio
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              <span className="block">Welcome to</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Sowmiya S V&apos;s
              </span>
              <span className="block">Engineering Portal</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-xl mx-auto lg:mx-0">
              B.E. Electronics & Communication Engineering Student with a dual
              passion for{' '}
              <span className="text-emerald-400 font-medium">
                Semiconductor Verification
              </span>{' '}
              and{' '}
              <span className="text-cyan-400 font-medium">
                Intelligent Software Systems
              </span>
              .
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8 max-w-md mx-auto lg:mx-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="p-4 rounded-lg bg-card border border-border"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono text-muted-foreground">
                    HARDWARE
                  </span>
                </div>
                <p className="text-sm text-foreground font-medium">
                  VLSI Design & RTL Verification
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="p-4 rounded-lg bg-card border border-border"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-muted-foreground">
                    SOFTWARE
                  </span>
                </div>
                <p className="text-sm text-foreground font-medium">
                  Python & Machine Learning
                </p>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Explore Projects
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#resumes"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-foreground font-medium hover:bg-secondary transition-colors"
              >
                View Resumes
              </a>
            </motion.div>

            {/* CGPA Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
            >
              <span className="text-sm text-emerald-400 font-mono">
                Current CGPA: 8.155
              </span>
              <span className="text-xs text-muted-foreground">
                • Vivekanandha College
              </span>
            </motion.div>
          </motion.div>

          {/* Right Side - Interactive Terminal */}
          <div className="flex justify-center lg:justify-end">
            <InteractiveTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
