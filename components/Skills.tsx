"use client";

const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "PHP"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Mobile",
    items: ["React Native CLI"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Laravel"],
  },
  {
    label: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "State & Data",
    items: ["Redux", "Zustand", "React Query"],
  },
  {
    label: "Integrations",
    items: ["WhatsApp Cloud API", "Razorpay"],
  },
  {
    label: "Tools & DevOps",
    items: ["Git", "GitHub", "Postman", "Redis", "GitHub Actions", "n8n"],
  },
];

export default function Skills() {
  return (
    <section className="max-w-[680px] mx-auto px-6 py-12">
      <h2 className="font-mono text-[13px] tracking-wider mb-5 transition-colors duration-300 text-zinc-500 dark:text-zinc-400">Skills &amp; Tools</h2>
      <div className="space-y-5">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2 transition-colors duration-300">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-xs border transition-all duration-300 bg-zinc-50 border-zinc-200 text-zinc-500 dark:bg-[#1a1a1a] dark:border-neutral-800 dark:text-zinc-400">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
