'use client';

import { motion } from 'framer-motion';
import { Cookie, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CookiesPolicy() {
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
                            <Cookie size={24} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter">Cookies Policy</h1>
                    </div>

                    <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-8 text-neutral-400 font-light leading-relaxed mb-12">
                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                What Are Cookies
                            </h2>
                            <p>
                                Cookies are small pieces of text sent by your web browser by a website you visit. A cookie file is stored in your web browser and allows the Service or a third-party to recognize you and make your next visit easier and the Service more useful to you.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                How RoofBot Uses Cookies
                            </h2>
                            <p>
                                When you use and access the Service, we may place a number of cookies files in your web browser. We use cookies for the following purposes: to enable certain functions of the Service, to provide analytics, and to store your preferences.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Third-Party Cookies
                            </h2>
                            <p>
                                In addition to our own cookies, we may also use various third-parties cookies to report usage statistics of the Service, deliver advertisements on and through the Service, and so on.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-white text-xl font-bold mb-4 italic tracking-tight flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                Your Choices Regarding Cookies
                            </h2>
                            <p>
                                If you'd like to delete cookies or instruct your web browser to delete or refuse cookies, please visit the help pages of your web browser. Please note, however, that if you delete cookies or refuse to accept them, you might not be able to use all of the features we offer.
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
