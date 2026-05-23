'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Activity, ExternalLink } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/sowmiya-sv',
    color: 'hover:text-blue-400 hover:border-blue-400/50',
  },
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/sowmiya-sv',
    color: 'hover:text-white hover:border-white/50',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:sowmiya.sv@email.com',
    color: 'hover:text-emerald-400 hover:border-emerald-400/50',
  },
];

export default function ContactFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* System Status */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-card border border-border"
          >
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-emerald-400 pulse-status" />
              <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-foreground">
                <span className="font-medium">System Status:</span>{' '}
                <span className="text-emerald-400">
                  Active & Available for Internships
                </span>
              </span>
            </div>
          </motion.div>

          {/* Internship Interest */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-sm text-muted-foreground">
              Seeking opportunities in
            </p>
            <p className="text-sm font-medium">
              <span className="text-emerald-400">Functional Verification</span>{' '}
              / <span className="text-cyan-400">Software Engineering</span>
            </p>
          </motion.div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-muted-foreground transition-all ${link.color}`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{link.name}</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Sowmiya S V. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              B.E. ECE • Vivekanandha College of Engineering for Women
            </p>
          </motion.div>
        </div>

        {/* Decorative Grid */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                />
              ))}
            </div>
            <span className="text-xs font-mono text-muted-foreground px-2">
              PORTFOLIO v1.0
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
