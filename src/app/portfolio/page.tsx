'use client';

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Eye, Pause } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { portfolioItems } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = ["All", "UGC Campaign", "Influencer Marketing", "Viral Video Ads"];

function PortfolioCard({ item }: { item: typeof portfolioItems[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (item.video && videoRef.current) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [item.video]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (item.video && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [item.video]);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current || !item.video) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying, item.video]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group glass-card rounded-2xl overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1E2836]">
        {item.video ? (
          <>
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            >
              <source src={item.video} type="video/mp4" />
            </video>
            {/* Fallback thumbnail overlay when not playing */}
            {!isHovered && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#1E2836]/60">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Play className="w-7 h-7 text-[#FFA586] ml-1" />
                </div>
              </div>
            )}
          </>
        ) : (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#242F40] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Hover play/pause overlay */}
        {item.video && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors">
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-[#FFA586] ml-0.5" />
              )}
            </div>
          </button>
        )}

        {/* Category badge */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#242F40]/80 backdrop-blur-sm border border-white/[0.07] text-xs text-zinc-300">
          {item.category}
        </div>

        {/* Views */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#242F40]/80 backdrop-blur-sm border border-white/[0.07] text-xs text-zinc-300 flex items-center gap-1">
          <Eye className="w-3 h-3" />
          {item.views}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white group-hover:text-[#FFA586] transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-zinc-500">{item.category}</p>
      </div>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#FFA586] bg-[#FFA586]/10 border border-[#FFA586]/20 rounded-full mb-6">
                Portfolio
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6 text-white">
                Our{" "}
                <span className="text-gradient">Work</span>
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                See the campaigns that generated millions of views and drove real business results for our clients.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "btn-peach text-[#242F40] border-0"
                    : "glass-card text-zinc-400 hover:text-white border-0"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <PortfolioCard key={item.title} item={item} />
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-zinc-500">
                No projects found in this category.
              </p>
            </div>
          )}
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
                Want Results Like These?
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto mb-8">
                Let&apos;s create your next viral campaign.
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
