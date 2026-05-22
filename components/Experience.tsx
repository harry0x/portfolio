"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  companyDesc: string;
  period: string;
  bullets: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Webcyst Softwares",
    companyDesc: "Web and mobile app development agency.",
    period: "2022 - Present",
    bullets: [
      "Built and deployed React Native apps on iOS & Android for production users.",
      "Implemented WhatsApp Cloud API OTP authentication for secure user verification.",
      "Integrated Razorpay payment gateway from scratch for seamless transactions.",
      "Developed Laravel + Node.js REST APIs powering multiple production applications.",
      "Worked on e-commerce, booking, and laundry mobile apps across the full stack.",
    ],
    tags: [
      "React Native",
      "Laravel",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "MySQL",
      "WhatsApp API",
      "Razorpay",
    ],
  },
];

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:shadow-lg relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500 rounded-l-2xl"></div>
      
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pl-2">
        <div>
          <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">{item.role}</h3>
          <div className="flex items-center gap-2 mt-1.5">
            <Briefcase size={16} className="text-amber-600 dark:text-amber-500 shrink-0" />
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors duration-300">{item.company}</span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300 mt-1">{item.companyDesc}</p>
        </div>
        <span className="text-sm font-mono text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full whitespace-nowrap mt-2 sm:mt-0">
          {item.period}
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 space-y-3 pl-2"
          >
            <div className="space-y-2.5">
              {item.bullets.map((b, i) => (
                <div key={i} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  <span className="text-amber-600 dark:text-amber-500 mt-0.5">•</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-3">
              {item.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-xs font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors duration-200 mt-5 pl-2"
        id={`exp-toggle-${item.company.toLowerCase().replace(/\s/g, "-")}`}
      >
        {open ? "Show Less" : "Know More"}
        <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12" id="experience">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm tracking-wider mb-8 transition-colors duration-300 text-zinc-500 dark:text-zinc-400 font-semibold uppercase"
      >
        Experience
      </motion.h2>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <ExperienceCard key={exp.company} item={exp} index={idx} />
        ))}
      </div>
    </section>
  );
}
