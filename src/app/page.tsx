"use client";

import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ValueProp } from "@/components/sections/ValueProp";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Quotation } from "@/components/sections/Quotation";
import { BottomCards } from "@/components/sections/BottomCards";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans selection:bg-[#ffb800] selection:text-gray-900">
      <main>
        {/* navbar is fixed; keep page structure consistent */}
        <Navbar />
        <Hero />
        <ValueProp />
        <Services />
        <About />
        <Quotation />
        <BottomCards />
      </main>
      <Footer />
    </div>
  );
}
