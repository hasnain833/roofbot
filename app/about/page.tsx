"use client";

import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function About() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20" />

      {/* Decorative Orbs */}
      <div className="absolute top-1/2 -right-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full glass mb-8 border-white/10 group cursor-default">
            <Sparkles className="h-4 w-4 text-blue-500 mr-2 animate-pulse" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400">
              About
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-7xl font-bold mb-10 tracking-tight leading-tight">
            Consistent and Predictable <br />
            <span className="text-blue-500">New Business.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-neutral-400 text-lg md:text-xl font-light leading-relaxed">
            We work with roofing companies that want a more consistent and
            predictable way to generate new business.
          </p>
        </motion.div>

        {/* Core Philosophy */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <h2 className="text-sm font-bold text-blue-500 tracking-[0.3em] uppercase mb-6">
              Our Approach
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight leading-tight">
              Straightforward <br />
              <span className="text-neutral-500">and Results-Driven.</span>
            </h3>
            <div className="space-y-8">
              <p className="text-neutral-400 text-lg leading-relaxed font-light border-l-2 border-blue-500 pl-6">
                "Our approach is straightforward: focus on proven advertising
                channels, track performance closely, and optimize based on real
                data — not guesswork."
              </p>
              <p className="text-neutral-400 text-lg leading-relaxed font-light">
                We believe in transparency, clear communication, and
                results-driven work.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid gap-6">
            <motion.div
              variants={fadeIn}
              className="glass p-6 sm:p-8 rounded-[2rem] border-white/5">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 text-blue-500">
                  <Target size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold mb-2">
                    Proven Channels
                  </h4>
                  <p className="text-neutral-500 font-light leading-relaxed text-sm sm:text-base">
                    Focusing on what works.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={fadeIn}
              className="glass p-6 sm:p-8 rounded-[2rem] border-white/5">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 text-blue-500">
                  <BarChart3 size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold mb-2">
                    Real Data
                  </h4>
                  <p className="text-neutral-500 font-light leading-relaxed text-sm sm:text-base">
                    {" "}
                    optimizing based on facts.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[4rem] overflow-hidden p-12 md:p-24 text-center border border-white/5">
          <div className="absolute inset-0 glass -z-10" />
          <div className="absolute inset-0 bg-blue-600/5 blur-[120px] -z-20" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-black mb-10 italic leading-none">
              Ready to Explore <br />
              What's Possible?
            </h2>
            <p className="max-w-2xl mx-auto text-neutral-400 text-xl font-light mb-16 leading-relaxed">
              We provide the diagnostic call you actually need. No fluff, just
              hard numbers and a growth roadmap for your market.
            </p>
            <Link href="/book-call">
              <Button className="rounded-full bg-white text-black hover:bg-neutral-200 px-6 py-4 sm:px-14 sm:py-10 text-xs sm:text-2xl font-bold animate-shimmer h-auto group transition-all duration-300 hover:scale-105">
                Book Your Audit Now
                <ArrowRight className="ml-2 sm:ml-4 h-5 w-5 sm:h-8 sm:w-8 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
