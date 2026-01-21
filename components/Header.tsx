'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/public/image.webp';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed left-0 right-0 z-50 top-2 transition-all duration-500 ease-in-out px-4`}
    >
      <div
        className={`mx-auto transition-all rounded-full duration-500 ease-in-out border border-white/5 ${scrolled
          ? 'max-w-3xl glass  px-4 py-2 shadow-[0_20px_40px_rgba(0,0,0,0.4)]'
          : 'max-w-7xl bg-transparent py-4'
          }`}
      >
        <div className="flex justify-between items-center px-4">
          <Link href="/" className="relative group transition-transform hover:scale-105 duration-300">
            <Image
              src={logo}
              alt="Logo"
              width={100}
              height={32}
              className="brightness-200"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-5 py-2 text-sm font-medium text-neutral-400 transition-colors hover:text-white group"
              >
                {link.name}
                <span className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            ))}

            <div className="h-4 w-px bg-white/10 mx-2" />

            <Link href="/book-call">
              <Button className={`rounded-full transition-all duration-300 font-bold animate-shimmer ${scrolled
                ? 'bg-blue-600 text-white hover:bg-blue-500 text-xs px-6 py-4'
                : 'bg-white text-black hover:bg-neutral-200 text-sm px-8 py-6'
                }`}>
                Book a Call
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-full hover:bg-white/5 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-4 mx-auto max-w-sm glass rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl"
          >
            <div className="px-6 py-8 space-y-4 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-lg font-medium text-neutral-400 hover:text-white transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link href="/book-call" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-full bg-blue-600 text-white py-6 text-lg font-bold group animate-shimmer">
                    Book a Call
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
