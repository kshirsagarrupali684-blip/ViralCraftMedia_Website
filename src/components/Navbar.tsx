'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/data";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-[#242F40]/80 backdrop-blur-xl border-b border-white/[0.07] shadow-lg shadow-black/10"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center font-bold text-sm text-[#242F40] group-hover:scale-105 transition-transform">
              VC
            </div>
            <span className="font-sans text-lg font-semibold tracking-tight text-white">
              Viral<span className="text-[#FFA586]">Craft</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                  pathname === link.href
                    ? "text-[#FFA586]"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {pathname === link.href && (
                  <span className="absolute inset-0 bg-[#FFA586]/10 rounded-lg border border-[#FFA586]/20" />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/viralcraftstudios"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full btn-peach"
            >
              <Globe className="w-4 h-4" />
              <span>Follow Us</span>
            </a>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-white/[0.07] bg-[#242F40]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    pathname === link.href
                      ? "text-[#FFA586] bg-[#FFA586]/10"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.02]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://www.instagram.com/viralcraftstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 mt-2 rounded-lg text-sm font-medium bg-[#B51A2B]/20 text-[#FFA586] border border-[#FFA586]/20"
              >
                <Globe className="w-4 h-4" />
                @viralcraftstudios
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
