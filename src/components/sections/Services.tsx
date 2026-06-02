"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Globe,
  Smartphone,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { MobileMockup, TechMockup, WebMockup } from "@/components/sections/services-mockups";

const services = [
  {
    id: "web",
    num: "01",
    title: "Web Development",
    desc: "Fast, responsive, and scalable websites built for performance and conversion.",
    tags: ["Next.js", "React", "CMS"],
    icon: Globe,
    preview: "E-commerce portal with analytics, orders & traffic insights",
  },
  {
    id: "mobile",
    num: "02",
    title: "Mobile Applications",
    desc: "Custom iOS and Android apps with smooth user experiences and native feel.",
    tags: ["iOS", "Android", "Cross-platform"],
    icon: Smartphone,
    preview: "Field ops app with tasks, charts & real-time team sync",
  },
  {
    id: "tech",
    num: "03",
    title: "Tech Solutions",
    desc: "Automation, integrations, dashboards, and digital tools tailored to your business.",
    tags: ["APIs", "Automation", "Analytics"],
    icon: Layers,
    preview: "Integration hub with API metrics, workflows & live events",
  },
] as const;

type ServiceId = (typeof services)[number]["id"];

const mockups: Record<ServiceId, React.ReactNode> = {
  web: <WebMockup />,
  mobile: <MobileMockup />,
  tech: <TechMockup />,
};

export function Services() {
  const [active, setActive] = useState<ServiceId>("web");
  const activeService = services.find((s) => s.id === active)!;

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-white px-4 py-16 sm:scroll-mt-20 sm:px-6 sm:py-20 md:py-24"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl sm:mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            What we build
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Services designed for real-world results
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:mt-4 sm:text-lg">
            From marketing sites to mobile apps and custom platforms — explore sample
            deliverables with live-style dashboards, charts, and data.
          </p>
        </motion.div>

        <div className="flex flex-col items-stretch gap-8 sm:gap-10 lg:flex-row lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-[52%]"
          >
            <div className="relative overflow-hidden rounded-2xl bg-gray-950 shadow-2xl ring-1 ring-gray-800 sm:rounded-[32px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/5" />
              <div className="relative min-h-[320px] aspect-[4/3] sm:min-h-[360px] md:min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    {mockups[active]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex flex-col gap-1.5 border-t border-gray-800 bg-gray-900/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <activeService.icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-xs font-medium text-gray-300 sm:text-sm">
                      {activeService.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[10px] text-gray-500 sm:text-xs">
                    {activeService.preview}
                  </p>
                </div>
                <span className="w-fit shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                  Mock data
                </span>
              </div>
            </div>
          </motion.div>

          <div className="w-full space-y-3 lg:w-[48%]">
            {services.map((srv, idx) => {
              const isActive = active === srv.id;
              const Icon = srv.icon;

              return (
                <motion.button
                  key={srv.id}
                  type="button"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onMouseEnter={() => setActive(srv.id)}
                  onFocus={() => setActive(srv.id)}
                  onClick={() => setActive(srv.id)}
                  className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-6 ${
                    isActive
                      ? "border-primary/40 bg-gray-50 shadow-md shadow-primary/5"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <div className="flex items-start gap-3 sm:gap-5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-primary text-gray-900"
                          : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-3">
                        <span
                          className={`text-xs font-bold transition-colors ${
                            isActive ? "text-primary" : "text-gray-400"
                          }`}
                        >
                          {srv.num}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 sm:text-xl">{srv.title}</h3>
                        <ArrowUpRight
                          className={`ml-auto hidden h-4 w-4 shrink-0 transition-all sm:block ${
                            isActive
                              ? "translate-x-0 translate-y-0 text-primary opacity-100"
                              : "-translate-x-1 translate-y-1 text-gray-400 opacity-0 group-hover:opacity-60"
                          }`}
                        />
                      </div>
                      <p className="text-sm text-gray-600 sm:text-base">{srv.desc}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {srv.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              isActive
                                ? "bg-primary/15 text-gray-800"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
