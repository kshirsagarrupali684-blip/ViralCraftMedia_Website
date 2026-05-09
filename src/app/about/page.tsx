'use client';

import { motion } from "framer-motion";
import { Shield, Zap, TrendingUp, Users, Target, BarChart } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { teamMembers, stats } from "@/lib/data";
import StatsBar from "@/components/StatsBar";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Authenticity First",
    description: "We believe real content from real creators outperforms polished production every time.",
  },
  {
    icon: Zap,
    title: "Speed & Agility",
    description: "Trends move fast. Our rapid production pipeline ensures you never miss the moment.",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven",
    description: "Every creative is optimized, tested, and iterated based on real performance metrics.",
  },
  {
    icon: Target,
    title: "Precision Matching",
    description: "We pair your brand with creators whose audience and style align perfectly with your goals.",
  },
  {
    icon: BarChart,
    title: "ROI Obsessed",
    description: "Every campaign is built to deliver measurable results — not just views, but conversions.",
  },
  {
    icon: Users,
    title: "Creator-First",
    description: "We treat creators as partners, not vendors. That's how we attract and retain top 1% talent.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                About Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6 text-white">
                We Are{" "}
                <span className="text-gradient">Viral Craft</span>
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                The #1 UGC & Influencer Agency. We bridge the gap between brands and the creator economy — engineering viral content that commands attention and drives real business results.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsBar stats={stats} />
        </div>
      </section>

      {/* Story */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <SectionHeading
                label="Our Story"
                title="Born in the Creator Economy"
                subtitle=""
                align="left"
              />
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Viral Craft was founded with a simple belief: the future of advertising is creator-driven. Traditional ads are losing effectiveness as audiences crave authentic, relatable content from real people.
                </p>
                <p>
                  We started as a small team of marketing professionals and creator economy enthusiasts. Today, we work with 5,000+ creators and have delivered over 50 million views for brands across India.
                </p>
                <p>
                  Our approach combines creative storytelling with data-driven optimization. Every campaign is crafted to stop the scroll, capture attention, and drive measurable results — whether that is brand awareness, engagement, or conversions.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="glass-card rounded-2xl p-8 border-[#FFA586]/10">
                <h3 className="text-xl font-semibold font-display text-white mb-6">
                  By the Numbers
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "5,000+", label: "Creator Network" },
                    { value: "50M+", label: "Views Generated" },
                    { value: "15K+", label: "Campaigns Delivered" },
                    { value: "200+", label: "Brands Served" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="text-2xl font-bold font-display text-[#FFA586]">
                        {item.value}
                      </div>
                      <div className="text-sm text-zinc-500">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[#541A2B]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Our Values"
              title="What Drives Us"
              subtitle="The principles that guide every campaign we create."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FFA586]/20 to-[#B51A2B]/20 flex items-center justify-center mb-4">
                  <value.icon className="w-5 h-5 text-[#FFA586]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              label="Our Team"
              title="Meet the Minds Behind Viral Craft"
              subtitle="A passionate team of marketing experts, creator strategists, and content innovators."
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-6 text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFA586] to-[#B51A2B] flex items-center justify-center text-xl font-bold text-[#242F40] mx-auto mb-4 group-hover:scale-110 transition-transform">
                  {member.initial}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-[#FFA586] mb-3">{member.role}</p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {member.bio}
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
                Want to Work With Us?
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto mb-8">
                Let&apos;s discuss how we can help your brand go viral.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-peach text-[#242F40] font-medium"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
