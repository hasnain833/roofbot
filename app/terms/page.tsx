'use client';

import { motion } from 'framer-motion';
import { FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TermsOfService() {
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
                            <FileText size={24} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter">Terms of Service</h1>
                    </div>

                    <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-8 text-neutral-400 font-light leading-relaxed mb-12">
                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Agreement to Terms
                            </h2>
                            <p>
                                By accessing or using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Services Description
                            </h2>
                            <p>
                                RoofBot provides digital marketing and lead generation services specifically for the roofing industry. Our services are provided on an "as is" and "as available" basis.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                User Responsibilities
                            </h2>
                            <p>
                                You are responsible for providing accurate information and for all activities that occur under your account or in connection with our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Limitation of Liability
                            </h2>
                            <p>
                                In no event shall RoofBot be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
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
