"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import { BASE_PATH } from "@/lib/basePath";

export default function Hero() {
  return (
    <section className="max-w-[680px] mx-auto px-6 pt-16 pb-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8 rounded-3xl overflow-hidden shadow-2xl relative h-56 w-full group"
      >
        <Image
          src={`${BASE_PATH}/hero_abstract.png`}
          alt="Abstract gradient background"
          fill
          className="object-cover opacity-90 group-hover:scale-105 transition-all duration-700"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 sm:p-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-2">
              Harry
            </h1>
            <p className="text-gradient font-medium text-lg sm:text-xl">
              Full-stack Developer
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="space-y-6 text-[0.9375rem] leading-relaxed text-zinc-700 dark:text-zinc-300">
          <p className="text-lg leading-relaxed">
            I build{" "}
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              full-stack web and mobile applications
            </span>
            . Passionate about creating projects that deliver{" "}
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              real-world impact
            </span>
            . I focus on clean code and user experience.
          </p>

          <p>
            Currently working at{" "}
            <a
              href="#experience"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium border align-baseline transition-all duration-300 border-zinc-200 bg-white text-zinc-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-[#1a1a1a] dark:text-zinc-50"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Websyst
            </a>{" "}
            , where I build and deploy React Native apps, integrate payment
            gateways, and develop REST APIs.
          </p>

          <p>
            I work with{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">
              React Native
            </strong>{" "}
            and{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">
              Node.js
            </strong>{" "}
            most days, using{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">
              TypeScript
            </strong>{" "}
            for type safety. I enjoy building things that look good and perform
            well.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a
            href="mailto:harilimba155@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 glass-panel text-zinc-900 dark:text-white rounded-full font-medium transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
          >
            <Mail size={18} /> Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}
