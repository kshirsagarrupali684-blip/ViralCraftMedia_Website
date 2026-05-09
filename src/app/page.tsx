'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Eye, Shield, Zap, TrendingUp } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import StatsBar from "@/components/StatsBar";
import { stats, services, howItWorks, testimonials, clients, portfolioItems } from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 sm:pt-24 overflow-hidden">
        {/* Hero orbs */}
        <div className="hero-orb w-[600px] h-[600px] bg-[#FFA586]/5 top-[-15%] right-[-10%]" />
        <div className="hero-orb w-[400px] h-[400px] bg-[#B51A2B]/8 bottom-[-10%] left-[-5%]" />
        <div className="hero-orb w-[300px] h-[300px] bg-[#541A2B]/10 top-[40%] left-[50%]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFA586] animate-pulse" />
                  #1 UGC & Influencer Agency
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.1] tracking-tight text-white"
              >
                Launch Your Brand Into{" "}
                <span className="text-gradient">Virality</span> With UGC &{" "}
                <span className="text-gradient">Influencer Ads</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-lg"
              >
                Top 1% Creators. High-Performing Hooks. Turnkey Solutions.
                We engineer viral content that commands attention and drives
                measurable results.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full btn-peach text-[#242F40] font-medium text-sm"
                >
                  Start Your Campaign
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full btn-outline text-sm"
                >
                  View Portfolio
                  <Play className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-10 flex items-center gap-4"
              >
                <div className="flex -space-x-2">
                  {["SJ", "DC", "PM", "AK"].map((init, i) => (
                    <div
                      key={init}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center text-[10px] font-bold text-[#242F40] border-2 border-[#242F40]"
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-zinc-500">
                  <span className="text-[#FFA586] font-medium">15K+</span> brands trust Viral Craft
                </div>
              </motion.div>
            </div>

            {/* Right - Hero Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden glow-primary">
                <div className="aspect-[4/3] relative bg-gradient-to-br from-[#384358]/50 to-[#541A2B]/30 rounded-2xl border border-white/[0.07] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#242F40] via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10 group cursor-pointer hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-[#FFA586] ml-1" />
                      <div className="absolute inset-0 rounded-full bg-[#FFA586]/20 animate-ping" style={{ animationDuration: "3s" }} />
                    </div>
                  </div>
                  {/* Decorative grid */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255, 165, 134, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 165, 134, 0.1) 1px, transparent 1px)",
                      backgroundSize: "40px 40px",
                    }}
                  />
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FFA586]/10 to-transparent" />
                </div>
              </div>

              {/* Floating stat card - bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-4 -left-4 glass-card rounded-xl px-5 py-4"
              >
                <div className="text-2xl font-bold font-display text-[#FFA586]">
                  50M+
                </div>
                <div className="text-xs text-zinc-500">Views Generated</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-4 -right-4 glass-card rounded-xl px-5 py-4"
              >
                <div className="text-2xl font-bold font-display text-[#FFA586]">
                  5K+
                </div>
                <div className="text-xs text-zinc-500">Creator Network</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="section-padding pt-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsBar stats={stats} />
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="What We Do"
              title="Services Engineered for Growth"
              subtitle="From content creation to full-scale influencer campaigns, we deliver viral results."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group glass-card rounded-2xl p-8 hover:translate-y-[-4px]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFA586]/20 to-[#B51A2B]/20 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold font-display text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#FFA586]/80 mb-4">{service.tagline}</p>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-1 text-sm text-[#FFA586] hover:text-[#E88A6E] transition-colors"
                >
                  Learn more <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[#541A2B]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Our Process"
              title="How We Make Brands Go Viral"
              subtitle="A proven 4-step system that delivers results, campaign after campaign."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="text-3xl font-bold font-display text-[#FFA586] mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 text-zinc-700">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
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
              subtitle="Trusted by leading brands across industries."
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
                className="glass-card rounded-2xl p-8 relative group"
              >
                <div className="absolute top-4 right-4 text-[#FFA586]/20 text-4xl font-serif leading-none">
                  &quot;
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6 relative z-10">
                  {t.quote}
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

      {/* Client Logos */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Our Clients"
              title="Trusted by Industry Leaders"
              subtitle="We've helped these brands achieve viral growth."
            />
          </AnimatedSection>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {clients.map((client) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="glass-card rounded-xl h-20 flex items-center justify-center group cursor-default"
              >
                <span className="text-lg font-bold font-display text-zinc-600 group-hover:text-[#FFA586] transition-colors">
                  {client.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Videos */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Sample Videos"
              title="See Our Work in Action"
              subtitle="Real UGC and influencer content that drove millions of views."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {portfolioItems.filter(item => item.video).slice(0, 3).map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group glass-card rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-[9/16] bg-[#1E2836] overflow-hidden">
                  <video
                    src={item.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#242F40] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="text-xs text-[#FFA586] mb-1">{item.category}</div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-zinc-400 mt-1">
                      <Eye className="w-3 h-3" />
                      {item.views} views
                    </div>
                  </div>
                  {/* Category badge top */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#242F40]/80 backdrop-blur-sm border border-white/[0.07] text-[10px] text-zinc-300">
                    {item.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-outline text-sm group"
            >
              View Full Portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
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
                Ready to Go Viral?
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto mb-8">
                Join 15K+ brands that trust Viral Craft for their UGC and
                influencer marketing.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-peach text-[#242F40] font-medium"
              >
                Start Your Campaign
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
