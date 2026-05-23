'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Code2,
  Zap,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  GitBranch,
  Activity,
} from 'lucide-react';

type ProjectTrack = 'hardware' | 'software';

const projects = {
  hardware: [
    {
      id: 1,
      title: '4-Bit ALU Design',
      description:
        'Designed and verified a 4-bit Arithmetic Logic Unit using a comprehensive Verilog testbench. Validated ADD, SUB, AND, OR operations via ModelSim simulations with full coverage.',
      tech: ['Verilog', 'ModelSim', 'RTL', 'Testbench'],
      metric: '100% Simulation Coverage',
      metricLabel: 'Coverage',
      icon: Cpu,
    },
    {
      id: 2,
      title: 'FSM Traffic Light Controller',
      description:
        'Developed a finite state machine-based traffic light controller in Verilog. Verified all state transitions using a structured testbench in ModelSim environment.',
      tech: ['Verilog', 'FSM', 'ModelSim', 'State Machines'],
      metric: 'All States Verified',
      metricLabel: 'Validation',
      icon: Activity,
    },
  ],
  software: [
    {
      id: 3,
      title: 'Email Spam Classifier',
      description:
        'Built a machine learning classifier using scikit-learn to detect spam emails. Implemented TF-IDF feature extraction with Naive Bayes classification.',
      tech: ['Python', 'scikit-learn', 'ML', 'NLP'],
      metric: '97%+ Accuracy',
      metricLabel: 'Model Performance',
      icon: Code2,
    },
    {
      id: 4,
      title: 'Sleep Quality Predictor',
      description:
        'Developed a predictive model to analyze and predict sleep quality patterns using machine learning algorithms with Streamlit interface.',
      tech: ['Python', 'Streamlit', 'ML', 'Data Analysis'],
      metric: 'Interactive Dashboard',
      metricLabel: 'User Interface',
      icon: Activity,
    },
    {
      id: 5,
      title: 'Smart Expense Tracker',
      description:
        'A comprehensive expense tracking application with intelligent categorization, budget alerts, and data visualization features.',
      tech: ['Python', 'Web Dev', 'Database', 'Analytics'],
      metric: 'Full CRUD Operations',
      metricLabel: 'Functionality',
      icon: Zap,
    },
    {
      id: 6,
      title: 'Smart Traffic Violation Logger',
      description:
        'Automated system for logging and managing traffic violations with smart detection and reporting capabilities.',
      tech: ['Python', 'Automation', 'Database', 'Logging'],
      metric: 'Automated Logging',
      metricLabel: 'Feature',
      icon: GitBranch,
    },
  ],
};

export default function ProjectShowcase() {
  const [activeTrack, setActiveTrack] = useState<ProjectTrack>('hardware');

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4"
          >
            <GitBranch className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Project Portfolio
            </span>
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore verified hardware designs and intelligent software solutions
            built with industry-standard tools.
          </p>
        </div>

        {/* Track Toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-lg bg-secondary border border-border">
            <button
              onClick={() => setActiveTrack('hardware')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-md font-medium text-sm transition-all ${
                activeTrack === 'hardware'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Hardware Track
            </button>
            <button
              onClick={() => setActiveTrack('software')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-md font-medium text-sm transition-all ${
                activeTrack === 'software'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Code2 className="w-4 h-4" />
              Software Track
            </button>
          </div>
        </div>

        {/* Project Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {projects[activeTrack].map((project, index) => {
              const Icon = project.icon;
              const isHardware = activeTrack === 'hardware';
              const accentColor = isHardware ? 'emerald' : 'cyan';

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-${accentColor}-500/50 transition-all hover:shadow-lg hover:shadow-${accentColor}-500/10`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-${accentColor}-500/10 border border-${accentColor}-500/20 flex items-center justify-center`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          isHardware ? 'text-emerald-400' : 'text-cyan-400'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3
                    className={`text-lg font-semibold text-foreground mb-2 group-hover:${
                      isHardware ? 'text-emerald-400' : 'text-cyan-400'
                    } transition-colors`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-1 text-xs font-mono rounded ${
                          isHardware
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Metric Footer */}
                  <div
                    className={`flex items-center gap-2 pt-4 border-t border-border`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        isHardware ? 'text-emerald-400' : 'text-cyan-400'
                      }`}
                    />
                    <span className="text-xs text-muted-foreground">
                      {project.metricLabel}:
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isHardware ? 'text-emerald-400' : 'text-cyan-400'
                      }`}
                    >
                      {project.metric}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
