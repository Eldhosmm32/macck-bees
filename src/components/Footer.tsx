"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";

const footerLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Tech Stack", href: "/techstack" },
    { label: "Contact", href: "/contact" },
];

const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

const fadeUp = {
    initial: { opacity: 0, y: '1.5rem' },
    view: { opacity: 1, y: 0 },
};

const stagger = {
    initial: {},
    view: {
        transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
};

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-white/10 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12"
                    variants={stagger}
                    initial="initial"
                    whileInView="view"
                    viewport={{ once: true, margin: '-1px' }}
                >
                    <motion.div className="lg:col-span-1" variants={fadeUp} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                        <Link href="/" className="inline-flex items-center gap-1 mb-4">
                            <Image src="/logo.png" alt="MaccBees" width={40} height={40} />
                            <span className="flex flex-col">
                                <span className="text-lg font-bold leading-4 text-white">Macc</span>
                                <span className="text-lg font-bold leading-4 text-white">Bees</span>
                            </span>
                        </Link>
                        <p className="text-sm text-white/70 max-w-[16rem]">
                            Building modern web applications and digital solutions.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Quick links
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/70 hover:text-[#ac2efb] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Get in touch
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="mailto:hello@maccbees.com"
                                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#ac2efb] transition-colors"
                                >
                                    <Mail className="w-4 h-4 shrink-0" aria-hidden />
                                    hello@maccbees.com
                                </a>
                            </li>
                            <li>
                                <span className="inline-flex items-center gap-2 text-sm text-white/70">
                                    <MapPin className="w-4 h-4 shrink-0" aria-hidden />
                                    Cochin, India
                                </span>
                            </li>
                        </ul>
                    </motion.div>
                    <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Follow us
                        </h3>
                        <div className="flex gap-3">
                            {socialLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#ac2efb] hover:border-[#ac2efb]/40 transition-colors"
                                        aria-label={link.label}
                                        whileHover={{ scale: 1.08, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                    >
                                        <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>
                </motion.div>
                <motion.div
                    className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <p className="text-sm text-white/50">
                        © {currentYear} MaccBees. All rights reserved.
                    </p>
                    <p className="text-sm text-white/50">
                        Built with Next.js &amp; Tailwind
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;