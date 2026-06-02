"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BorderGlow from "@/components/BorderGlow";

export const pillars = [
  {
    title: "Tech-first mindset",
    desc: "We build modern web, mobile, and platform solutions that scale with your operations.",
    image: "/tech-mindset.png",
  },
  {
    title: "Backed by experience",
    desc: "As part of Petrosphere Incorporated, we combine industry insight with digital execution.",
    image: "/backed.png",
  },
  {
    title: "Built to deliver",
    desc: "From concept to deployment, we focus on outcomes — not just deliverables.",
    image: "/rocket.png",
  },
] as const;

export function PillarsGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
      {pillars.map((pillar, idx) => (
        <motion.div
          key={pillar.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className={`h-full overflow-visible ${idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
        >
          <BorderGlow
            className="h-full w-full border-gray-200/80"
            backgroundColor="#ffffff"
            borderRadius={24}
            colors={["#ffb800", "#fcd34d", "#f59e0b"]}
            glowColor="43 100 50"
            glowIntensity={1.2}
            edgeSensitivity={22}
            glowRadius={32}
            fillOpacity={0.4}
            animated={idx === 0}
          >
            <div className="p-5 sm:p-6 md:p-8">
              <div className="relative mb-4 h-40 w-full sm:mb-5 sm:h-48 md:h-56 lg:h-64">
                <Image
                  src={pillar.image}
                  alt={`${pillar.title} illustration`}
                  fill
                  className="object-contain object-center sm:object-left"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 sm:text-xl">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                {pillar.desc}
              </p>
            </div>
          </BorderGlow>
        </motion.div>
      ))}
    </div>
  );
}
