'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  BookOpen,
  Trophy,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

const timelineData = [
  {
    period: '2023 - 2027',
    title: 'B.E. in Electronics and Communication Engineering',
    institution: 'Vivekanandha College of Engineering for Women',
    location: 'Tamil Nadu, India',
    details: 'CGPA: 8.155 (till 5th Semester)',
    type: 'education',
    icon: GraduationCap,
    highlights: [
      'Specializing in VLSI Design & Verification',
      'Active participant in technical workshops',
    ],
  },
  {
    period: '2022 - 2023',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Jayarani Matric Hr. Sec. School',
    location: 'Tamil Nadu, India',
    details: 'Score: 77.8%',
    type: 'education',
    icon: BookOpen,
  },
];

const certifications = [
  {
    name: 'VLSI Design & MATLAB Programming',
    provider: 'Simplilearn',
    year: '2026',
    color: 'emerald',
  },
  {
    name: 'Linux Fundamentals',
    provider: 'DataFlair',
    year: '2026',
    color: 'cyan',
  },
  {
    name: 'Data Structures & Algorithms',
    provider: 'HackerRank',
    year: '2026',
    color: 'violet',
  },
  {
    name: 'Programming in Digital Electronics',
    provider: 'NPTEL',
    year: '2025',
    color: 'emerald',
  },
  {
    name: 'Programming in C++/Java/Python',
    provider: 'Cybernaut',
    year: '2025',
    color: 'cyan',
  },
];

const accolades = [
  {
    title: '2nd Prize - Mathematics Project Expo',
    description: 'College-Level Competition',
    icon: Trophy,
  },
  {
    title: 'Smart India Hackathon Selection',
    description: 'Selected at College-Level for SIH',
    icon: Award,
  },
];

export default function Timeline() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-4"
          >
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Journey & Achievements
            </span>
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Education & Milestones
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A chronological view of academic journey, certifications, and
            notable achievements.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education Timeline */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Academic Timeline
            </h3>
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

              {/* Timeline Items */}
              <div className="space-y-8">
                {timelineData.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-12"
                    >
                      {/* Icon Circle */}
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>

                      {/* Content Card */}
                      <div className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 text-xs font-mono rounded bg-primary/10 text-primary border border-primary/20">
                            {item.period}
                          </span>
                        </div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-1">
                          {item.institution}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </div>
                        <p className="text-sm font-medium text-emerald-400">
                          {item.details}
                        </p>
                        {item.highlights && (
                          <ul className="mt-2 space-y-1">
                            {item.highlights.map((highlight, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2 text-xs text-muted-foreground"
                              >
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Accolades */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Distinct Accolades
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {accolades.map((accolade, index) => {
                  const Icon = accolade.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-lg border border-yellow-500/20 bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">
                            {accolade.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {accolade.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              Certifications
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, index) => {
                const colorClasses: Record<string, string> = {
                  emerald:
                    'border-emerald-500/20 bg-emerald-500/5 text-emerald-400',
                  cyan: 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400',
                  violet:
                    'border-violet-500/20 bg-violet-500/5 text-violet-400',
                };

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-3 rounded-lg border ${
                      colorClasses[cert.color]
                    } transition-colors hover:opacity-80`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-foreground text-sm">
                          {cert.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {cert.provider}
                        </p>
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-secondary">
                        {cert.year}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
