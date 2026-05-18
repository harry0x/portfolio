"use client";

import { useState } from "react";

interface Project {
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  repo?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "PowerLedger App",
    description:
      "A mobile app for power management with WhatsApp Cloud API OTP authentication and Razorpay payment gateway. Deployed on iOS and Android.",
    bullets: [
      "WhatsApp Cloud API OTP authentication for secure user verification.",
      "Razorpay payment gateway integration for seamless transactions.",
      "Cross-platform deployment on both iOS and Android stores.",
      "Laravel backend with REST APIs for data management.",
    ],
    tags: ["React Native", "Laravel", "WhatsApp API", "Razorpay"],
  },
  {
    title: "MERN Chat App",
    description:
      "Real-time messaging application with JWT auth, Redis caching, and Zustand state management.",
    bullets: [
      "Real-time messaging powered by Socket.io with instant delivery.",
      "JWT-based authentication with secure token refresh flow.",
      "Redis caching layer for improved performance and session management.",
      "Zustand for lightweight, scalable client-side state management.",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "TypeScript", "Socket.io", "Redis"],
    repo: "https://github.com/harry0x",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured mobile e-commerce with product browsing, cart management, and integrated payment processing.",
    bullets: [
      "Complete shopping flow from product discovery to checkout.",
      "Cart management with persistent state across sessions.",
      "Payment gateway integration for secure transactions.",
      "Admin panel for inventory and order management.",
    ],
    tags: ["React Native", "Laravel", "MySQL"],
  },
  {
    title: "EMS — Employee Management",
    description:
      "Employee management system with automated CI/CD pipeline using GitHub Actions and n8n workflow automation.",
    bullets: [
      "GitHub Actions CI/CD pipeline for automated testing and deployment.",
      "n8n workflow automation for recurring tasks and notifications.",
      "Role-based access control for different employee levels.",
      "Dashboard with attendance, leave, and performance tracking.",
    ],
    tags: ["React.js", "Node.js", "GitHub Actions", "n8n"],
    repo: "https://github.com/harry0x",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-dashed rounded-xl p-5 md:p-6 transition-all duration-300 border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-neutral-700 dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-[0.9375rem]">{project.title}</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300 mt-1.5 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {open && (
        <div className="mt-4 space-y-3">
          <div className="space-y-2">
            {project.bullets.map((b, i) => (
              <p key={i} className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300 leading-relaxed">
                {b}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-xs border transition-all duration-300 bg-zinc-50 border-zinc-200 text-zinc-500 dark:bg-[#1a1a1a] dark:border-neutral-800 dark:text-zinc-400">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-3">
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-transparent border-none cursor-pointer p-0 transition-colors duration-200 text-zinc-500 hover:text-amber-600 dark:text-zinc-400 dark:hover:text-amber-500"
          id={`proj-toggle-${project.title.toLowerCase().replace(/\s/g, "-")}`}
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

        <div className="flex items-center gap-4">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Repo
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors duration-200"
            >
              Visit
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12">
      <h2 className="font-mono text-[13px] tracking-wider mb-5 transition-colors duration-300 text-zinc-500 dark:text-zinc-400">{"Projects I've Built"}</h2>
      <div className="space-y-4">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
