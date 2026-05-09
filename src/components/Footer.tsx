import Link from "next/link";
import { Globe, Mail, Phone, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#1E2836]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#B51A2B]/[0.03] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center font-bold text-sm text-[#242F40]">
                VC
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                Viral<span className="text-[#FFA586]">Craft</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              The #1 UGC & Influencer Agency. Launch your brand into virality with top 1% creators and high-performing hooks.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-[#FFA586] transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {["UGC Production", "Influencer Marketing", "Viral Video Ads", "Campaign Strategy", "Creator Management"].map(
                (service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-sm text-zinc-500 hover:text-[#FFA586] transition-colors"
                    >
                      {service}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@viralcraft.in"
                  className="text-sm text-zinc-500 hover:text-[#FFA586] transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  info@viralcraft.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+919151696922"
                  className="text-sm text-zinc-500 hover:text-[#FFA586] transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +91 91516 96922
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/viralcraftstudios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 hover:text-[#FFA586] transition-colors flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  @viralcraftstudios
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {currentYear} Viral Craft Agency. All Rights Reserved.
          </p>
          <p className="text-xs text-zinc-700">
            Designed with passion for creators
          </p>
        </div>
      </div>
    </footer>
  );
}
