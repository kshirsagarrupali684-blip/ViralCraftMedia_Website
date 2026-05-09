'use client';

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { clients, testimonials } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function ClientsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                Our Clients
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6 text-white">
                Trusted by{" "}
                <span className="text-gradient">Industry Leaders</span>
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                We&apos;ve partnered with India&apos;s biggest brands to create viral campaigns that deliver measurable results.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Client Logos Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Brands We've Worked With"
              subtitle="From startups to Fortune 500 companies, we help brands of all sizes achieve viral growth."
            />
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {clients.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="glass-card rounded-2xl h-28 flex flex-col items-center justify-center gap-2 group cursor-default"
              >
                <span className="text-2xl font-bold font-display text-zinc-600 group-hover:text-[#FFA586] transition-colors">
                  {client.logo}
                </span>
                <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[#541A2B]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Results"
              title="Impact That Speaks for Itself"
              subtitle="Real numbers from real campaigns."
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "50M+", label: "Total Views Generated", desc: "Across all platforms" },
              { value: "15K+", label: "Campaigns Delivered", desc: "And counting" },
              { value: "5K+", label: "Creator Network", desc: "Top 1% creators" },
              { value: "40%", label: "Avg. CPA Reduction", desc: "Compared to traditional ads" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold font-display text-[#FFA586] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-white mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-600">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Testimonials"
              title="What Our Clients Say"
              subtitle="Hear directly from the brands we've worked with."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-8 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-[#FFA586] text-[#FFA586]"
                    />
                  ))}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center text-xs font-bold text-[#242F40]">
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-zinc-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFA586]/5 to-[#B51A2B]/5 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Join These Brands
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto mb-8">
                Become our next success story. Let&apos;s make your brand go viral.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-peach text-[#242F40] font-medium"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
