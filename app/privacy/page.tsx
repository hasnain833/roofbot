'use client';

import { motion } from 'framer-motion';
import { Shield, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-[#050505] text-white pt-40 pb-20">
            <div className="absolute inset-0 bg-mesh opacity-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <Link href="/" className="inline-flex items-center text-neutral-500 hover:text-white transition-colors mb-12 group">
                    <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <Shield size={24} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter">Privacy Policy</h1>
                    </div>

                    <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-8 text-neutral-400 font-light leading-relaxed mb-12">
                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Information We Collect
                            </h2>
                            <p>
                                We collect information that you provide directly to us when booking a call, subscribing to our newsletter, or contacting us. This may include your name, email address, company name, and phone number.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                How We Use Your Information
                            </h2>
                            <p>
                                We use the information we collect to provide, maintain, and improve our services, including to schedule strategy calls, send administrative messages, and communicate with you about products and services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Data Security
                            </h2>
                            <p>
                                We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Contact Us
                            </h2>
                            <p>
                                If you have any questions about this Privacy Policy, please contact us at support@roofbot.ai.
                            </p>
                        </section>
                    </div>

                    <p className="text-center text-neutral-600 text-sm">
                        Last updated: January 21, 2026
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
