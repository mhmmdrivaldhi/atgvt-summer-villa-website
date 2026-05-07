"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Palmtree } from "lucide-react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={cn(
            "glass rounded-2xl md:rounded-3xl px-6 py-3 flex items-center justify-between transition-all duration-500",
            scrolled ? "bg-white/70 shadow-lg border-white/40" : "bg-white/10"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-sunset-orange rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300">
              <Palmtree className="text-white w-6 h-6" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-ocean-blue">
              AURA <span className="text-sunset-orange">VISTA</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-medium text-ocean-blue/80 hover:text-sunset-orange transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sunset-orange transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <button className="bg-ocean-blue text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-sunset-orange transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
              Book Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-ocean-blue hover:bg-white/20 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 md:hidden glass-dark rounded-3xl p-8 shadow-2xl z-40 border-white/20"
          >
            <div className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium text-white hover:text-warm-peach transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <button className="w-full bg-sunset-orange text-white py-4 rounded-2xl font-bold text-lg shadow-lg">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
