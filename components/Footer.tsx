"use client";

import Link from "next/link";
import {
  Mail,
  Facebook,
  Instagram,
  Twitter,
  ShieldCheck,
  ArrowRight,
  Zap,
} from "lucide-react";
import Image from "next/image";
import logo from "@/public/image.webp";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative pt-32 pb-10 overflow-hidden bg-[#0a0a0a] bg-gradient-to-b from-[#0a0a0a] to-[#050505] border-t border-white/5">
      {/* Massive Background Brand Statement */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.02] whitespace-nowrap">
        <h2 className="text-[25vw] font-black italic tracking-tighter leading-none">
          Invictus Connect
        </h2>
      </div>

      {/* Atmospheric Glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/10 blur-[120px] -z-10" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Main Brand Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12">
              <Link
                href="/"
                className="inline-block mb-8 group transition-transform hover:scale-105">
                <Image
                  src={logo}
                  alt="Invictus Connect Logo"
                  width={150}
                  height={50}
                  className="brightness-200"
                />
              </Link>
              <h3 className="text-3xl font-bold mb-6 italic tracking-tight text-white max-w-sm">
                Scale Your Roofing Business to{" "}
                <span className="text-blue-500">New Heights.</span>
              </h3>
              <p className="text-neutral-400 leading-relaxed max-w-sm font-light text-lg mb-10">
                The most aggressive lead generation and conversion system built
                exclusively for forward-thinking roofing contractors.
              </p>

              <div className="flex gap-3">
                {[
                  { icon: Facebook, href: "https://www.facebook.com/share/19pe1uYErB/?mibextid=wwXIfr" },
                  { icon: Instagram, href: "https://www.instagram.com/invictusconnect?igsh=MXF5dHFoNDd6a2Z4cQ==" },
                  { icon: Twitter, href: "https://x.com/invictusconnect" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href} target="_blank" rel="noopener noreferrer"
                    className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-white hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 border border-white/5">
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Navigation Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-blue-500 italic">
                Navigation
              </h4>
              <ul className="space-y-5">
                {[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "About", href: "/about" },
                  { name: "Book Audit", href: "/book-call" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-500 hover:text-white transition-all hover:translate-x-2 inline-block font-light">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-blue-500 italic">
                Legal
              </h4>
              <ul className="space-y-5">
                {[
                  { name: "Privacy Policy", href: "/privacy" },
                  { name: "Terms of Service", href: "/terms" },
                  { name: "Cookie Policy", href: "/cookies" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-500 hover:text-white transition-all hover:translate-x-2 inline-block font-light">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-blue-500 italic">
                Connect
              </h4>
              <div className="space-y-6">
                <a
                  href="mailto:griffinb@invictusconnect.com"
                  className="group block">
                  <div className="flex items-center gap-4 text-neutral-500 group-hover:text-white transition-colors mb-2">
                    <Mail size={16} />
                    <span className="font-light text-sm">Email Support</span>
                  </div>
                  <p className="text-white font-bold group-hover:text-blue-500 transition-colors">
                    griffinb@invictusconnect.com
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-4 pt-8 border-t border-white/5 justify-center flex gap-6">
          <p className="text-neutral-600 text-[10px] font-bold uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} Invictus Connect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
