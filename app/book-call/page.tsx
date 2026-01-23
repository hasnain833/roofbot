"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Calendar } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function BookCall() {
  // Inject Calendly script
  useEffect(() => {
    const head = document.querySelector("head");
    const script = document.createElement("script");
    script.setAttribute(
      "src",
      "https://assets.calendly.com/assets/external/widget.js",
    );
    head?.appendChild(script);

    // Clean up the script when the component unmounts
    return () => {
      head?.removeChild(script);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20" />

      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full glass mb-8 border-white/10 group cursor-default">
            <Calendar className="h-4 w-4 text-blue-500 mr-2" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400">
              Free Strategy Call
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">
            Free Roofing Ads <br />
            <span className="text-blue-500">Strategy Call</span>
          </h1>
          <p className="max-w-3xl mx-auto text-neutral-400 text-lg md:text-xl font-light leading-relaxed mb-8">
            This call is designed to determine whether paid advertising is a
            good fit for your roofing business. We’ll review your current lead
            flow, discuss your goals, and outline potential next steps.
          </p>

          <div className="inline-flex items-center gap-1 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <ShieldCheck size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="font-semibold tracking-wide uppercase text-xs sm:text-sm">
              No pressure. No obligation.
            </span>
          </div>
        </motion.div>

        {/* Calendly Widget Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-[3rem] overflow-hidden border-white/10 shadow-2xl relative w-full max-w-5xl mx-auto h-[500px] sm:h-[700px]">
          <div className="absolute inset-0 bg-blue-600/[0.02] -z-10" />
          {/* Calendly Inline Widget */}
          <div
            className="calendly-inline-widget w-full h-full"
            data-url="https://calendly.com/hasnainaftab87/30min" // REPLACE WITH YOUR CALENDLY LINK
            style={{ minWidth: "320px", height: "100%" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
