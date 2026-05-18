"use client";

import { useState } from "react";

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

function ExperienceCard({ item }: { item: ExperienceItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-dashed rounded-xl p-5 md:p-6 transition-all duration-300 border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-neutral-700 dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-[0.9375rem]">{item.role}</h3>
          <div className="flex items-center gap-2 mt-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-500 dark:text-zinc-400 shrink-0">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300">{item.company}</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 transition-colors duration-300 mt-0.5">{item.companyDesc}</p>
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 transition-colors duration-300 font-mono whitespace-nowrap mt-1">
          {item.period}
        </span>
      </div>

      {open && (
        <div className="mt-4 space-y-3">
          <div className="space-y-2">
            {item.bullets.map((b, i) => (
              <p key={i} className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300 leading-relaxed">
                {b}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {item.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-xs border transition-all duration-300 bg-zinc-50 border-zinc-200 text-zinc-500 dark:bg-[#1a1a1a] dark:border-neutral-800 dark:text-zinc-400">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-transparent border-none cursor-pointer p-0 transition-colors duration-200 text-zinc-500 hover:text-amber-600 dark:text-zinc-400 dark:hover:text-amber-500 mt-3"
        id={`exp-toggle-${item.company.toLowerCase().replace(/\s/g, "-")}`}
      >
        Know More
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12">
      <h2 className="font-mono text-[13px] tracking-wider mb-5 transition-colors duration-300 text-zinc-500 dark:text-zinc-400">Experience</h2>
      <div className="space-y-4">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.company} item={exp} />
        ))}
      </div>
    </section>
  );
}
