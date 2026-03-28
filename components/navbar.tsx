"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { label: "About", href: "http://localhost:3000" },
  { label: "Solution", href: "#solution" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`
        fixed top-0 left-0 right-0 z-50
        px-8 md:px-14 py-5
        flex items-center justify-between
        transition-all duration-500
        ${scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
        }
      `}
    >
      {/* Logo */}
      <a
        href="#"
        className="font-['Syne',sans-serif] font-800 text-[0.82rem] tracking-[0.22em] uppercase text-foreground hover:text-orange-500 transition-colors duration-300"
        style={{ fontWeight: 800, letterSpacing: "0.22em" }}
      >
        Decoders
      </a>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={`
                relative text-[0.7rem] tracking-[0.18em] uppercase transition-colors duration-300 group
                ${link.label === "About" ? "text-orange-500" : "text-muted-foreground hover:text-foreground"}
              `}
            >
              {link.label}
              {/* Hover underline */}
              <span className={`
                absolute -bottom-0.5 left-0 h-px bg-orange-400 transition-all duration-400 ease-out
                ${link.label === "About" ? "w-full" : "w-0 group-hover:w-full"}
              `} />
            </a>
          </li>
        ))}
      </ul>

      {/* Action Area */}
      <div className="flex items-center gap-6">
        <ThemeToggle />
        <div className="hidden md:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground font-bold opacity-80">Live Demo</span>
        </div>
      </div>
    </motion.nav>
  );
}
