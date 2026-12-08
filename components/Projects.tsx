"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { BASE_PATH } from "@/lib/basePath";
import { Github, ExternalLink, ChevronDown } from "lucide-react";

interface Project {
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  repo?: string;
  live?: string;
  image: string;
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
    image: "/powerledger.png"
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
    tags: ["React.js", "Node.js", "MongoDB", "Socket.io", "Redis"],
    repo: "https://github.com/harry0x",
    image: "/chat_app.png"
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
    image: "/ecommerce.png"
  },
  {
    title: "EMS: Employee Task Management",
    description:
      "Role-based task management dashboard where an admin assigns tasks and employees track them. Runs fully in the browser.",
    bullets: [
      "Admin and employee logins with separate dashboards.",
      "Admin creates tasks and assigns them to employees.",
      "Employees accept, complete or fail tasks with live counts.",
      "Auto-deployed to GitHub Pages with GitHub Actions.",
    ],
    tags: ["React.js", "Tailwind CSS", "Context API", "GitHub Actions"],
    repo: "https://github.com/harry0x/ems",
    live: "https://harry0x.github.io/ems/",
    image: "/ems.png"
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
    >
      <div className="relative h-48 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <Image 
          src={`${BASE_PATH}${project.image}`} 
          alt={project.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
           <h3 className="font-bold text-xl text-white tracking-tight">{project.title}</h3>
        </div>
      </div>
      
      <div className="p-5 md:p-6">
        <p className="text-[0.9375rem] text-zinc-600 dark:text-zinc-300 transition-colors duration-300 leading-relaxed">
          {project.description}
        </p>

        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 space-y-3"
          >
            <div className="space-y-2">
              {project.bullets.map((b, i) => (
                <div key={i} className="flex gap-2 text-[0.9375rem] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  <span className="text-amber-600 dark:text-amber-500 mt-0.5">•</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-3">
              {project.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-xs font-medium bg-amber-100/50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between mt-5 pt-5 border-t border-zinc-200 dark:border-white/10">
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors duration-200"
          >
            {open ? "Show Less" : "Know More"}
            <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>

          <div className="flex items-center gap-4">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
              >
                <Github size={16} /> Repo
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
              >
                <ExternalLink size={16} /> Visit
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12" id="projects">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm tracking-wider mb-8 transition-colors duration-300 text-zinc-500 dark:text-zinc-400 font-semibold uppercase"
      >
        Projects I've Built
      </motion.h2>
      <div className="space-y-6">
        {projects.map((p, idx) => (
          <ProjectCard key={p.title} project={p} index={idx} />
        ))}
      </div>
    </section>
  );
}
