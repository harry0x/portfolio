"use client";

import { motion } from "framer-motion";
import { 
  SiJavascript, SiTypescript, SiPhp, 
  SiReact, SiNextdotjs, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiLaravel, 
  SiMongodb, SiMysql, SiRedis, 
  SiRedux, SiReactquery, 
  SiGit, SiGithub, SiPostman, SiGithubactions 
} from "react-icons/si";
import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { FaMoneyBillWave } from "react-icons/fa";

const skillGroups = [
  {
    label: "Languages",
    items: [
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      { name: "PHP", icon: <SiPhp className="text-[#777BB4]" /> },
    ],
  },
  {
    label: "Frontend & Mobile",
    items: [
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-zinc-900 dark:text-white" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      { name: "React Native", icon: <TbBrandReactNative className="text-[#61DAFB]" /> },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-zinc-900 dark:text-white" /> },
      { name: "Laravel", icon: <SiLaravel className="text-[#FF2D20]" /> },
    ],
  },
  {
    label: "Database",
    items: [
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
    ],
  },
  {
    label: "State & Data",
    items: [
      { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },
      { name: "React Query", icon: <SiReactquery className="text-[#FF4154]" /> },
      { name: "Zustand", icon: <span className="text-[#FFB347]">🐻</span> }, // Zustand uses a bear
    ],
  },
  {
    label: "Integrations",
    items: [
      { name: "WhatsApp API", icon: <TbApi className="text-[#25D366]" /> },
      { name: "Razorpay", icon: <FaMoneyBillWave className="text-[#3395FF]" /> },
    ],
  },
  {
    label: "Tools & DevOps",
    items: [
      { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
      { name: "GitHub", icon: <SiGithub className="text-zinc-900 dark:text-white" /> },
      { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
      { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
      { name: "GitHub Actions", icon: <SiGithubactions className="text-[#2088FF]" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm tracking-wider mb-8 transition-colors duration-300 text-zinc-500 dark:text-zinc-400 font-semibold uppercase"
      >
        Skills & Tools
      </motion.h2>
      <div className="space-y-8">
        {skillGroups.map((group, groupIdx) => (
          <motion.div 
            key={group.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: groupIdx * 0.1 }}
          >
            <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-4 transition-colors duration-300">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((item, itemIdx) => (
                <motion.div 
                  key={item.name} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (groupIdx * 0.1) + (itemIdx * 0.05) }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-[13px] border transition-all duration-300 bg-white border-zinc-200 text-zinc-700 shadow-sm hover:shadow-md hover:border-zinc-300 dark:bg-[#111111] dark:border-white/10 dark:text-zinc-200 dark:hover:bg-[#161616] dark:hover:border-white/20 cursor-default"
                >
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  <span>{item.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
