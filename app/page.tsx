"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Target,
  TrendingUp,
  BarChart3,
  ArrowRight,
  Phone,
  Rocket,
  MapPin,
  Home as HomeIcon,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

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

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-32 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />

        {/* Animated Background Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
              Helping Roofing Companies Generate <br />
              <span className="text-blue-500">
                Consistent, High-Quality Leads
              </span>{" "}
              <br />
              Through Paid Advertising
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-3xl mx-auto text-lg md:text-xl text-neutral-400 mb-12 leading-relaxed">
              We plan, launch, and manage targeted ad campaigns designed to
              bring roofing companies more inbound calls, form submissions, and
              booked jobs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-20 pb-12">
              <Link href="/book-call">
                <Button
                  size="lg"
                  className="rounded-full bg-blue-600 text-white hover:bg-blue-500 px-4 py-4 sm:px-10 sm:py-8 text-xs sm:text-xl font-bold transition-all duration-300 hover:scale-105 btn-primary-glow animate-shimmer group h-auto">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-1 sm:ml-3 h-4 w-4 sm:h-6 sm:w-6 transition-transform group-hover:translate-x-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-32 relative bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">What We Do</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Paid Advertising for Roofing Companies",
                desc: "We specialize in running and managing Facebook and Instagram ad campaigns built specifically for roofing businesses. Our focus is simple: driving qualified homeowners to contact your business.",
              },
              {
                icon: Zap,
                title: "Lead Capture & Tracking",
                desc: "We set up simple, conversion-focused landing pages and lead capture systems so inquiries don't get lost and every lead can be tracked and optimized.",
              },
              {
                icon: BarChart3,
                title: "Ongoing Optimization",
                desc: "Campaigns are monitored and optimized weekly to improve lead quality, cost per lead, and overall performance over time.",
              },
            ].map((service, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="glass h-full border-white/5 transition-all duration-500 hover:bg-white/[0.08] hover:border-white/10 group rounded-[2.5rem] overflow-hidden">
                  <CardContent className="p-6 sm:p-12 relative">
                    <div className="mb-6 sm:mb-10 p-4 sm:p-5 rounded-3xl bg-white/5 inline-block group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_15px_30px_rgba(59,130,246,0.3)]">
                      <service.icon
                        className={`h-8 w-8 sm:h-10 sm:w-10 transition-colors duration-500`}
                      />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                      {service.title}
                    </h3>
                    <p className="text-neutral-400 leading-relaxed text-base sm:text-lg font-light">
                      {service.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              How It Works
            </h2>
          </div>
          <div className="space-y-16 sm:space-y-32">
            {[
              {
                step: "1",
                title: "Strategy Call",
                desc: "We review your current lead flow, service area, and growth goals to determine if paid ads make sense.",
                icon: Phone,
              },
              {
                step: "2",
                title: "Campaign Launch",
                desc: "We build and launch targeted campaigns designed to reach homeowners actively looking for roofing services.",
                icon: Rocket,
              },
              {
                step: "3",
                title: "Optimization & Growth",
                desc: "We continuously optimize campaigns to increase lead volume and improve efficiency.",
                icon: TrendingUp,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative pl-6 sm:pl-12 md:pl-0">
                <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-12 group">
                  <div className="text-8xl sm:text-8xl md:text-[12rem] font-black text-white/[0.08] sm:text-white/[0.03] group-hover:text-white/[0.08] sm:group-hover:text-white/[0.05] transition-colors duration-700 flex-shrink-0 select-none">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                      <div className="h-1 w-8 sm:w-12 bg-blue-500" />
                      <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tighter">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-neutral-400 text-lg sm:text-xl leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With Section */}
      <section className="py-32 relative bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                Who We Work With
              </h2>
              <ul className="space-y-6">
                {[
                  "Residential roofing companies",
                  "Local and regional contractors",
                  "Businesses looking for predictable lead flow",
                  "Companies ready to invest in growth",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 text-xl text-neutral-400 font-light">
                    <ShieldCheck className="text-blue-500 h-6 w-6 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square md:aspect-video rounded-[3rem] overflow-hidden glass border-white/5 group">
              <img
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Roofing Crew"
                className="object-cover w-full h-full opacity-60 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 overflow-hidden bg-gradient-to-t from-[#0a0a0a] to-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-[4rem] p-12 md:p-24 border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full -z-10" />

            <h2 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight leading-tight">
              Ready to see if paid ads can work <br />
              <span className="text-blue-500">for your roofing business?</span>
            </h2>

            <Link href="/book-call">
              <Button
                size="lg"
                className="rounded-full bg-white text-black hover:bg-neutral-200 px-6 py-4 sm:px-14 sm:py-10 text-base sm:text-xl font-bold transition-all duration-300 hover:scale-105 animate-shimmer shadow-[0_30px_60px_rgba(255,255,255,0.1)] group h-auto">
                Book a Free Strategy Call
                <ArrowRight className="ml-1 sm:ml-4 h-4 w-4 sm:h-6 sm:w-6 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
