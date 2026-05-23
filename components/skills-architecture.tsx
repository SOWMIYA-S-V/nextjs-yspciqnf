'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Cpu,
  Globe,
  Star,
  Layers,
  Terminal,
  Database,
  Wrench,
} from 'lucide-react';

const skillCategories = [
  {
    id: 'core',
    label: 'Problem-Solving & Languages',
    icon: Code2,
    color: 'emerald',
    skills: [
      {
        name: 'C',
        level: '3-Star HackerRank',
        icon: '⭐⭐⭐',
      },
      {
        name: 'C++',
        level: '3-Star HackerRank',
        icon: '⭐⭐⭐',
      },
      {
        name: 'Python',
        level: '3-Star HackerRank',
        icon: '⭐⭐⭐',
      },
      {
        name: 'Java',
        level: '3-Star HackerRank',
        icon: '⭐⭐⭐',
      },
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware & VLSI',
    icon: Cpu,
    color: 'cyan',
    skills: [
      { name: 'Digital Logic Design', level: 'Core Competency' },
      { name: 'RTL Verification', level: 'Core Competency' },
      { name: 'Testbench Development', level: 'Hands-on' },
      { name: 'Verilog HDL', level: 'Project Experience' },
      { name: 'ModelSim', level: 'Simulation Tool' },
      { name: 'MATLAB', level: 'Analysis Tool' },
      { name: 'Embedded Systems', level: 'Fundamentals' },
      { name: 'Digital Electronics', level: 'Academic' },
    ],
  },
  {
    id: 'software',
    label: 'Software & Environments',
    icon: Globe,
    color: 'violet',
    skills: [
      { name: 'Web Development', level: 'Frontend/Backend' },
      { name: 'Linux Fundamentals', level: 'Certified' },
      { name: 'VS Code', level: 'Primary IDE' },
      { name: 'Data Structures & Algorithms', level: 'Certified' },
      { name: 'Git & GitHub', level: 'Version Control' },
      { name: 'scikit-learn', level: 'ML Library' },
      { name: 'Streamlit', level: 'App Framework' },
    ],
  },
];

const getColorClasses = (color: string) => {
  const colors: Record<
    string,
    { bg: string; border: string; text: string; glow: string }
  > = {
    emerald: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      glow: 'group-hover:shadow-emerald-500/20',
    },
    cyan: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
      glow: 'group-hover:shadow-cyan-500/20',
    },
    violet: {
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/30',
      text: 'text-violet-400',
      glow: 'group-hover:shadow-violet-500/20',
    },
  };
  return colors[color] || colors.emerald;
};

export default function SkillsArchitecture() {
  const [activeTab, setActiveTab] = useState('core');

  const activeCategory = skillCategories.find((cat) => cat.id === activeTab);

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
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Technical Architecture
            </span>
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Skills & Competencies
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A balanced portfolio spanning hardware verification, software
            development, and problem-solving expertise.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const colors = getColorClasses(category.color);
            const isActive = activeTab === category.id;

            return (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  isActive
                    ? `${colors.bg} ${colors.border} ${colors.text} border`
                    : 'bg-secondary/50 border border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </motion.button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          {activeCategory && (
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {activeCategory.skills.map((skill, index) => {
                const colors = getColorClasses(activeCategory.color);

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`group p-4 rounded-lg border ${colors.border} ${colors.bg} hover:shadow-lg ${colors.glow} transition-all`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`font-semibold ${colors.text}`}>
                        {skill.name}
                      </h3>
                      {'icon' in skill && (
                        <span className="text-xs">{skill.icon}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {skill.level}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* HackerRank Highlight */}
        {activeTab === 'core' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 p-4 rounded-lg bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-sm text-foreground">
                <span className="font-semibold text-emerald-400">
                  3-Star Developer
                </span>{' '}
                on HackerRank across all four core programming languages
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
