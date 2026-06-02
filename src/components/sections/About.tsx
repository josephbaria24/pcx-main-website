"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import LogoLoop from "@/components/LogoLoop";
import { ArrowBigRightDash, ArrowUpRight, Building2, Link, Rocket } from "lucide-react";

const partnerLogos = [
  {
    src: "/waspi%20logo.jpg",
    alt: "WASPI",
    title: "WASPI",
  },
  {
    src: "/PDN%20LOGO.png",
    alt: "Palawan Daily News",
    title: "Palawan Daily News",
  },
  {
    src: "/palawanacupuncture-logo.png",
    alt: "Palawan Acupuncture",
    title: "Palawan Acupuncture",
  },
  {
    src: "/petrosphere-logo.png",
    alt: "Petrosphere Incorporated",
    title: "Petrosphere Incorporated",
  },
];

const highlights = [
  { label: "Focus", value: "Digital transformation" },
  { label: "Expertise", value: "Web, mobile & automation" },
  { label: "Approach", value: "Strategy + build + support" },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-gray-50 px-4 py-16 sm:scroll-mt-20 sm:px-6 sm:py-20 md:py-24"
    >
      <div className="container mx-auto">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-center lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              About us
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              Powering innovation through{" "}
              <span className="text-primary">technology</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
              <span className="font-semibold text-gray-900">
                PetroCore<span className="text-primary">X</span>
              </span>{" "}
              is the technology arm of your digital journey — a subsidiary of{" "}
              <span className="font-semibold text-gray-900">
                Petrosphere Incorporated
              </span>
              . We design and deliver tech solutions that help businesses work
              smarter, move faster, and grow with confidence.
            </p>
            <p className="mt-3 text-base leading-relaxed text-gray-600 sm:mt-4 sm:text-lg">
              Whether you need a high-performing website, a custom mobile app, or
              integrated systems that connect your operations, our team brings the
              technical depth and practical focus to make it happen.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:w-1/2"
          >
            <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gray-200/80 sm:rounded-[32px] sm:p-8 md:p-10">
              <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-start sm:gap-5 sm:pb-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gray-100 p-2">
                  <Image
                    src="/pcxs2.png"
                    alt="PetroCoreX"
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    PetroCore<span className="text-primary">X</span>
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-1 text-sm text-gray-500">
                    Subsidiary of{" "}
                    <a
                      href="https://www.petrosphere.com.ph"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-semibold text-gray-800 underline decoration-primary decoration-2 underline-offset-2 transition-colors hover:text-primary hover:decoration-[#e6a600]"
                    >
                      Petrosphere Incorporated
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                    className="rounded-2xl bg-gray-50 p-4 text-center ring-1 ring-gray-100"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-gray-900">{item.value}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-primary/10 px-4 py-4 ring-1 ring-primary/20 sm:mt-8 sm:flex-row sm:items-center sm:px-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-900">
                  <Rocket className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-gray-800">
                  We offer end-to-end tech solutions — from strategy and design to
                  development, integration, and ongoing support.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 w-full sm:mt-16 md:mt-20"
        >
          <p className="mx-auto mb-8 max-w-md text-center text-base font-medium text-gray-600 sm:mb-10 sm:text-lg">
            Trusted by teams building the future of digital business
          </p>
          <div className="relative w-full overflow-hidden">
            <LogoLoop
              logos={partnerLogos}
              speed={70}
              direction="left"
              logoHeight={44}
              gap={56}
              fadeOut
              fadeOutColor="#f9fafb"
              pauseOnHover
              scaleOnHover
              className="w-full py-2 sm:py-4"
              ariaLabel="Trusted partner logos"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
