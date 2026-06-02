"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { sectionNavClick } from "@/lib/scroll-to-section";

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-16 container mx-auto px-4 pb-12 pt-24 sm:scroll-mt-20 sm:px-6 sm:pb-16 sm:pt-28 md:pt-32 md:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-2xl bg-gray-100 p-6 sm:gap-10 sm:rounded-[32px] sm:p-8 md:p-16 lg:flex-row lg:items-stretch lg:gap-12 lg:p-24"
      >
        <div className="z-10 w-full space-y-5 sm:space-y-6 lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:space-y-8">
          <div className="inline-block rounded-full border border-gray-300 bg-white/50 px-3 py-1 text-xs font-semibold tracking-wide text-gray-800 sm:px-4 sm:py-1.5 sm:text-sm">
            Build faster. Scale smarter.
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Think • Create • <span className="text-primary">Transform</span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg md:text-xl">
            We create high-performing websites, mobile apps, and custom tech
            solutions for modern businesses.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              size="lg"
              className="w-full border-0 bg-black px-6 py-3 text-base font-semibold text-white hover:bg-gray-800 sm:w-auto sm:px-8"
              asChild
            >
              <a
                href="#quotation"
                onClick={(e) => sectionNavClick(e, "#quotation")}
              >
                Start a Project
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full rounded-md border-2 border-gray-300 px-6 py-3 text-base font-semibold hover:bg-gray-200 sm:w-auto sm:px-8"
              asChild
            >
              <a
                href="#services"
                onClick={(e) => sectionNavClick(e, "#services")}
              >
                View What We Build
              </a>
            </Button>
          </div>
        </div>

        <div className="relative -mb-6 flex min-h-[280px] w-full items-end justify-center sm:-mb-8 sm:min-h-[360px] md:-mb-16 md:min-h-[420px] lg:-mb-24 lg:min-h-0 lg:w-1/2 lg:justify-end lg:self-stretch">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[280px] w-full max-w-md sm:h-[360px] sm:max-w-lg md:h-[420px] lg:ml-auto lg:h-full lg:max-w-3xl"
          >
            <div className="relative h-full w-full origin-bottom scale-100 sm:scale-105 lg:origin-bottom-right lg:scale-125">
              <Image
                src="/hero-objects.png"
                alt=""
                fill
                aria-hidden
                className="pointer-events-none z-0 object-contain object-bottom sm:object-right-bottom"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 768px"
              />
              <Image
                src="/hero_image.png"
                alt="PetroCoreX product preview"
                fill
                className="z-10 object-contain object-bottom drop-shadow-2xl sm:object-right-bottom"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 768px"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
