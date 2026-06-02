"use client";

import { motion } from "framer-motion";
import { PillarsGrid } from "@/components/sections/PillarsGrid";

export function ValueProp() {
  return (
    <section className="bg-white px-4 py-2 sm:px-6 sm:py-5 md:py-10">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-4xl text-center sm:mb-14 md:mb-16"
        >
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl">
            Leverage the power of technology to build better digital products
          </h2>
        </motion.div>

        <PillarsGrid />
      </div>
    </section>
  );
}
