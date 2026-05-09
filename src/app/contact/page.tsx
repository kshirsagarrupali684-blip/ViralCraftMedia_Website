'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Globe, MapPin, Send, Check } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@viralcraft.in",
    href: "mailto:info@viralcraft.in",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 91516 96922",
    href: "tel:+919151696922",
  },
  {
    icon: Globe,
    label: "Instagram",
    value: "@viralcraftstudios",
    href: "https://www.instagram.com/viralcraftstudios",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India (Remote-First)",
    href: "#",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                Contact Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6 text-white">
                Let&apos;s Make Your Brand{" "}
                <span className="text-gradient">Go Viral</span>
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                Ready to launch your campaign? Get in touch and our team will reach out within 24 hours.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <div className="glass-card rounded-2xl p-8 md:p-10">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-white mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-zinc-400 max-w-sm mx-auto">
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", phone: "", message: "" });
                        }}
                        className="mt-8 text-sm text-[#FFA586] hover:text-[#E88A6E] transition-colors"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm text-zinc-400 mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#FFA586]/50 focus:bg-white/5 transition-all text-sm"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-zinc-400 mb-2">
                            Your Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#FFA586]/50 focus:bg-white/5 transition-all text-sm"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#FFA586]/50 focus:bg-white/5 transition-all text-sm"
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                          Your Message *
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#FFA586]/50 focus:bg-white/5 transition-all text-sm resize-none"
                          placeholder="Tell us about your campaign goals..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-peach text-[#242F40] font-medium text-sm"
                      >
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2}>
                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <a
                      key={info.label}
                      href={info.href}
                      target={info.label === "Instagram" ? "_blank" : undefined}
                      rel={
                        info.label === "Instagram"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="glass-card rounded-xl p-5 flex items-center gap-4 group hover:border-[#FFA586]/20 transition-all block"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FFA586]/20 to-[#B51A2B]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <info.icon className="w-5 h-5 text-[#FFA586]" />
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 mb-0.5">
                          {info.label}
                        </div>
                        <div className="text-sm text-white group-hover:text-[#FFA586] transition-colors">
                          {info.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="mt-6 glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Follow Us
                  </h3>
                  <p className="text-sm text-zinc-500 mb-4">
                    Stay updated with our latest campaigns and viral content.
                  </p>
                  <a
                    href="https://www.instagram.com/viralcraftstudios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl btn-peach text-[#242F40] text-sm font-medium"
                  >
                    <Globe className="w-4 h-4" />
                    @viralcraftstudios
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="section-padding pt-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFA586]/5 to-[#B51A2B]/5 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-[#242F40]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Follow Us on Instagram
              </h2>
              <p className="text-zinc-400 max-w-md mx-auto mb-8">
                See our latest campaigns, behind-the-scenes content, and viral
                creatives in action.
              </p>
              <a
                href="https://www.instagram.com/viralcraftstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-peach text-[#242F40] font-medium"
              >
                <Globe className="w-4 h-4" />
                @viralcraftstudios
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
