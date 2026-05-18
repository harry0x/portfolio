"use client";

export default function Footer() {
  return (
    <footer className="max-w-[680px] mx-auto px-6 py-8 mt-8">
      <div className="h-[1px] w-full transition-colors duration-300 bg-zinc-200 dark:bg-neutral-800 mb-6" />
      <p className="text-xs text-zinc-500 dark:text-zinc-400 transition-colors duration-300 text-center">
        © {new Date().getFullYear()} Harry · From India · Open to
        Worldwide Opportunities
      </p>
    </footer>
  );
}
