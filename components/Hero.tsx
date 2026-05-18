"use client";

export default function Hero() {
  return (
    <section className="max-w-[680px] mx-auto px-6 pt-12 pb-16">
      <h1 className="text-2xl font-semibold mb-1">Harry</h1>
      <p className="text-zinc-500 dark:text-zinc-400 transition-colors duration-300 text-base mb-8">Full-stack Developer</p>

      <div className="space-y-6 text-[0.9375rem] leading-relaxed">
        <p>
          I build{" "}
          <span className="text-amber-600 dark:text-amber-500 underline underline-offset-[3px] decoration-amber-600 dark:decoration-amber-500">full-stack web and mobile applications</span>.
          Passionate about creating projects that deliver{" "}
          <span className="text-amber-600 dark:text-amber-500 underline underline-offset-[3px] decoration-amber-600 dark:decoration-amber-500">real-world impact</span>. I focus on clean
          code and user experience.
        </p>

        <p>
          Currently working at{" "}
          <a
            href="#experience"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-medium border align-baseline transition-all duration-200 border-zinc-200 bg-white text-zinc-900 hover:-translate-y-[1px] dark:border-neutral-800 dark:bg-[#1a1a1a] dark:text-zinc-50"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            Webcyst Softwares
          </a>{" "}
          , where I build and deploy React Native apps, integrate payment gateways,
          and develop REST APIs.
        </p>

        <p>
          I work with <strong>React Native</strong> and{" "}
          <strong>Node.js</strong> most days, using{" "}
          <strong>TypeScript</strong> for type safety. I enjoy building things
          that look good and perform well.
        </p>

        <p>
          Open to <strong>collaborations</strong> and{" "}
          <strong>opportunities</strong>. Feel free to reach out!
        </p>
      </div>
    </section>
  );
}
