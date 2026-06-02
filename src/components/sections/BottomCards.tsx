"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { sectionNavClick } from "@/lib/scroll-to-section";

export function BottomCards() {
  return (
    <section
      id="pricing"
      className="container mx-auto scroll-mt-16 px-4 py-8 sm:scroll-mt-20 sm:px-6 sm:py-12 md:py-16"
    >
      <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-gray-100 p-6 sm:min-h-[400px] sm:rounded-[32px] sm:p-10"
        >
          <div className="z-10 max-w-full">
            <h3 className="mb-6 max-w-xs text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">
              We bring your ideas to life.
            </h3>
            <Button
              variant="outline"
              className="w-full rounded-full border-2 border-gray-300 bg-transparent px-6 py-5 font-semibold hover:bg-white hover:text-black sm:w-auto sm:py-6"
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

          <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-1/4 translate-y-1/4 rotate-[-12deg] rounded-3xl bg-white p-4 shadow-xl transition-transform duration-500 group-hover:rotate-[-5deg] sm:h-64 sm:w-64 sm:p-6">
            <div className="mb-3 flex items-center justify-between sm:mb-4">
              <div className="h-2 w-12 rounded-full bg-gray-200 sm:h-3 sm:w-16" />
              <div className="h-5 w-5 rounded-full bg-[#ffb800] sm:h-6 sm:w-6" />
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="h-1.5 w-full rounded-full bg-gray-100 sm:h-2" />
              <div className="h-1.5 w-4/5 rounded-full bg-gray-100 sm:h-2" />
              <div className="h-1.5 w-full rounded-full bg-gray-100 sm:h-2" />
            </div>
            <div className="mt-4 flex gap-2 sm:mt-6">
              <div className="h-12 w-6 rounded-md bg-gray-900 sm:h-16 sm:w-8" />
              <div className="h-16 w-6 rounded-md bg-[#ffb800] sm:h-24 sm:w-8" />
              <div className="h-10 w-6 rounded-md bg-gray-200 sm:h-12 sm:w-8" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex min-h-[240px] flex-col justify-center rounded-2xl bg-[#ffb800] p-6 text-gray-900 sm:min-h-[320px] sm:rounded-[32px] sm:p-10 md:min-h-[400px]"
        >
          <div className="text-6xl font-extrabold tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl">
            70%
          </div>
          <p className="mt-4 max-w-md text-lg font-medium leading-tight opacity-90 sm:mt-6 sm:text-xl md:text-2xl">
            Average improvement in workflow efficiency with custom digital
            solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
