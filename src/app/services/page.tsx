'use client';

import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles, Video, Users, Zap } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/data";
import Link from "next/link";

const serviceIcons = [Video, Users, Zap];

const benefits = [
  "40% lower CPA compared to traditional ads",
  "Access to top 1% creators in your niche",
  "Rapid turnaround — creatives in 48 hours",
  "Data-backed creative optimization",
  "Scalable campaigns from $1K to $100K+",
  "Dedicated campaign manager",
];

const faqs = [
  {
    q: "How long does a typical campaign take?",
    a: "Most campaigns launch within 5-7 days from brief approval. Creative delivery starts within 48 hours.",
  },
  {
    q: "What platforms do you optimize for?",
    a: "We specialize in Instagram Reels, TikTok, YouTube Shorts, and Meta ad placements.",
  },
  {
    q: "How do you measure success?",
    a: "We track views, engagement rate, CPA, ROAS, and conversion metrics tailored to your campaign goals.",
  },
  {
    q: "What's the minimum budget?",
    a: "We work with budgets starting from ₹50,000 for targeted UGC campaigns, scaling up to full influencer programs.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                Services
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6 text-white">
                Services Designed for{" "}
                <span className="text-gradient">Viral Growth</span>
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                End-to-end UGC and influencer marketing solutions that help brands cut through the noise and connect with real audiences.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, i) => {
            const Icon = serviceIcons[i];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid lg:grid-cols-2 gap-10 items-center"
              >
                <div className={i === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFA586]/20 to-[#B51A2B]/20 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-[#FFA586]" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-[#FFA586]/80 text-sm font-medium mb-4">
                    {service.tagline}
                  </p>
                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <Check className="w-4 h-4 text-[#FFA586] mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={i === 1 ? "lg:order-1" : ""}>
                  <div className="glass-card rounded-2xl p-8 lg:p-10">
                    <div className="text-5xl font-bold font-display text-[#FFA586] mb-2">
                      {["01", "02", "03"][i]}
                    </div>
                    <div className="text-zinc-500 text-sm mb-6">
                      Service overview
                    </div>
                    <div
                      className="w-full h-px bg-gradient-to-r from-[#FFA586]/20 to-transparent mb-6"
                    />
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Typical turnaround</span>
                        <span className="text-white font-medium">48-72 hours</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Creator access</span>
                        <span className="text-white font-medium">5,000+ network</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Platforms</span>
                        <span className="text-white font-medium">Instagram, TikTok, YouTube</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Avg. CPA reduction</span>
                        <span className="text-[#FFA586] font-medium">Up to 40%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[#541A2B]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Why Viral Craft"
              title="The Viral Craft Advantage"
              subtitle="What sets us apart from every other agency."
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="glass-card rounded-xl px-5 py-4 flex items-center gap-3"
              >
                <Sparkles className="w-4 h-4 text-[#FFA586] shrink-0" />
                <span className="text-sm text-zinc-300">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="FAQ"
              title="Frequently Asked Questions"
              subtitle="Everything you need to know about working with us."
            />
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="text-base font-medium text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {faq.a}
                </p>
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
                Ready to Scale Your Brand?
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto mb-8">
                Let&apos;s build a campaign strategy tailored to your goals.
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
