'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Cpu, Code2, FileText, ArrowRight } from 'lucide-react';

export default function ResumeDownload() {
  const handleDownload = (type: 'hardware' | 'software') => {
    const urls = {
      hardware: '/resumes/sowmiya-sv-hardware-vlsi-resume.pdf',
      software: '/resumes/sowmiya-sv-software-ml-resume.pdf',
    };

    // Create a hidden link element to force a direct download automatically
    const link = document.createElement('a');
    link.href = urls[type];
    link.download =
      type === 'hardware'
        ? 'SOWMIYA_S_V_Hardware_Resume.pdf'
        : 'SOWMIYA_S_V_Software_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16 animate-fadeIn"
    >
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 mb-4"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-slate-300">
              Access Professional Profiles
            </span>
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-3">
            Download Specialized Resumes
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Select a specialized career track to view or download the dedicated
            resume tailored for that domain.
          </p>
        </div>

        {/* Resume Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Hardware Resume Card */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6 cursor-pointer transition-all hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10"
            onClick={() => handleDownload('hardware')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative mb-4">
              <div className="w-14 h-14 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Cpu className="w-7 h-7 text-emerald-400" />
              </div>
            </div>

            <div className="relative">
              <h3 className="text-lg font-semibold text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                Core Hardware & VLSI Resume
              </h3>
              <p className="text-sm text-slate-400 mb-4">
                Digital Logic Design, RTL Verification, Verilog, ModelSim,
                Testbench Development, MATLAB, Embedded Systems
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {['Verilog', 'ModelSim', 'RTL', 'VLSI'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="flex items-center gap-2 text-sm font-medium text-emerald-400"
                whileHover={{ x: 4 }}
              >
                <Download className="w-4 h-4" />
                <span>Download Hardware Resume</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
          </motion.div>

          {/* Software Resume Card */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6 cursor-pointer transition-all hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10"
            onClick={() => handleDownload('software')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative mb-4">
              <div className="w-14 h-14 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Code2 className="w-7 h-7 text-cyan-400" />
              </div>
            </div>

            <div className="relative">
              <h3 className="text-lg font-semibold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                Software & ML Resume
              </h3>
              <p className="text-sm text-slate-400 mb-4">
                Python, Machine Learning, Web Development, Data Structures &
                Algorithms, Linux, scikit-learn, Streamlit
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {['Python', 'ML', 'DSA', 'Web Dev'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-mono rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="flex items-center gap-2 text-sm font-medium text-cyan-400"
                whileHover={{ x: 4 }}
              >
                <Download className="w-4 h-4" />
                <span>Download Software Resume</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
