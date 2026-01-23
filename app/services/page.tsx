"use client";

import { motion } from "framer-motion";
import {
  Target,
  Search,
  MousePointer2,
  BarChart3,
  ShieldCheck,
  ArrowRight,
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

export default function Services() {
  const services = [
    {
      title: "Paid Ads Management",
      description:
        "Full setup and management of Facebook and Instagram advertising campaigns for roofing companies.",
      icon: Search,
    },
    {
      title: "Campaign Strategy & Creative Direction",
      description:
        "Ad messaging and structure tailored to roofing services, local markets, and homeowner intent.",
      icon: Target,
    },
    {
      title: "Lead Funnel Optimization",
      description:
        "Simple, focused automations designed to convert traffic into inquiries.",
      icon: MousePointer2,
    },
    {
      title: "Performance Tracking & Optimization",
      description:
        "Weekly monitoring and optimization to improve results over time. Note: Advertising spend is paid directly by the client.",
      icon: BarChart3,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20" />

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full glass mb-8 border-white/10 group cursor-default">
            <Sparkles className="h-4 w-4 text-blue-500 mr-2 animate-pulse" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400">
              Our Capabilities
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
            Roofing Lead <br />
            <span className="text-blue-500">Generation Services</span>
          </h1>
          <p className="max-w-3xl mx-auto text-neutral-400 text-lg md:text-xl font-light leading-relaxed">
            We provide the complete infrastructure needed to dominate your local
            roofing market. Everything from lead capture to automated
            appointment booking, delivered with extreme precision.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid md:grid-cols-2 gap-8 mb-32">
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="glass p-10 rounded-[3rem] border-white/5 group hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <service.icon className="h-24 w-24 text-blue-500/5 -rotate-12" />
              </div>

              <div className="h-16 w-16 rounded-[1.25rem] bg-white/5 flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_15px_30px_rgba(59,130,246,0.3)]">
                <service.icon className="h-8 w-8" />
              </div>

              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed mb-6 font-light text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[4rem] overflow-hidden p-12 md:p-24 text-center border border-white/5">
          <div className="absolute inset-0 glass -z-10" />
          <div className="absolute inset-0 bg-blue-600/5 blur-[120px] -z-20" />

          <div className="relative z-10">
            <ShieldCheck className="h-20 w-20 text-blue-500 mx-auto mb-10" />
            <h2 className="text-4xl md:text-7xl font-black mb-10 italic leading-none">
              The Iron-Clad <br />
              Guarantee
            </h2>
            <p className="max-w-2xl mx-auto text-neutral-400 text-xl font-light mb-16 leading-relaxed">
              If we don't hit our agreed-upon lead targets within the first 30
              days, we work for free until we do. We share the risk because we
              know our systems work.
            </p>
            <Link href="/book-call">
              <Button className="rounded-full bg-blue-600 text-white hover:bg-blue-500 px-6 py-4 sm:px-14 sm:py-10 text-xs sm:text-2xl font-bold animate-shimmer btn-primary-glow h-auto group transition-all duration-300 hover:scale-105">
                Scale Your Business Now
                <ArrowRight className="ml-2 sm:ml-4 h-5 w-5 sm:h-8 sm:w-8 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
