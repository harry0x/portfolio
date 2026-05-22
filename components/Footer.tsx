"use client";

export default function Footer() {
  return (
    <footer className="max-w-[680px] mx-auto px-6 py-12">
      <div className="h-[1px] w-full transition-colors duration-300 bg-zinc-200 dark:bg-neutral-800 mb-8" />
      <div className="bg-[#f8f9fa] dark:bg-[#0c0c0c] border border-zinc-200 dark:border-neutral-800 rounded-lg p-5 mb-8 overflow-x-auto shadow-sm">
        <pre className="font-mono text-xs leading-[1.8] text-zinc-600 dark:text-zinc-400">
          <span className="text-amber-600 dark:text-amber-500">$</span> harry --version 2026.05
          <br />
          <span className="text-amber-600 dark:text-amber-500">$</span> status: shipping
          <br />
          <span className="text-amber-600 dark:text-amber-500">$</span> available_for_work: <span className="text-emerald-600 dark:text-emerald-500">true</span>
          <br />
          <span className="text-amber-600 dark:text-amber-500">$</span> contact: harilimba155@gmail.com
        </pre>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-500">
        <span>© {new Date().getFullYear()} Harry · From India</span>
        <span>Built with Next.js & Tailwind</span>
      </div>
    </footer>
  );
}
