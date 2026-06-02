"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import StaggeredMenu, { type StaggeredMenuItem } from "@/components/StaggeredMenu";
import { Button } from "@/components/ui/button";
import {
  navigateToSection,
  scrollToHash,
  sectionNavClick,
} from "@/lib/scroll-to-section";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#quotation", label: "Quote" },
  { href: "#about", label: "About" },
];

const staggeredMenuItems: StaggeredMenuItem[] = [
  ...navLinks.map((link) => ({
    label: link.label,
    ariaLabel: `Navigate to ${link.label}`,
    link: link.href,
  })),
  {
    label: "Get Started",
    ariaLabel: "Get started with PetroCoreX",
    link: "#quotation",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onPopState = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash, { smooth: false, delay: 0 });
      }
    };
    window.addEventListener("popstate", onPopState);
    if (window.location.hash) {
      scrollToHash(window.location.hash, { smooth: false, delay: 100 });
    }
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleMobileNav = (href: string) => {
    setMenuOpen(false);
    document.body.style.overflow = "";
    navigateToSection(href, { fromMobileMenu: true });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
          <Link href="/" className="relative z-[70] flex h-full min-w-0 items-center">
            <Image
              src="/pcx-logo.png"
              alt="PetroCoreX logo"
              width={500}
              height={500}
              className="h-10 w-auto max-w-[140px] object-contain sm:h-12 sm:max-w-[180px]"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => sectionNavClick(e, link.href)}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex sm:gap-3">
            <Button
              className="border-0 bg-[#ffb800] px-4 text-sm font-semibold text-gray-900 transition-colors hover:bg-[#e6a600] sm:px-6"
              asChild
            >
              <a href="#quotation" onClick={(e) => sectionNavClick(e, "#quotation")}>
                Get Started
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-0 z-[60] md:hidden">
        <StaggeredMenu
          isFixed
          hideLogo
          position="right"
          items={staggeredMenuItems}
          displaySocials={false}
          displayItemNumbering
          colors={["#ffb800", "#111827", "#1f2937"]}
          accentColor="#ffb800"
          menuButtonColor="#111827"
          openMenuButtonColor="#111827"
          changeMenuColorOnOpen
          closeOnClickAway
          onNavigate={handleMobileNav}
          className="[&_.staggered-menu-header]:!items-center [&_.staggered-menu-header]:!p-4 [&_.staggered-menu-header]:!pt-4 sm:[&_.staggered-menu-header]:!pt-5"
          onMenuOpen={() => setMenuOpen(true)}
          onMenuClose={() => setMenuOpen(false)}
        />
      </div>
    </>
  );
}
