"use client";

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

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-white/10 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-1 mb-4">
                            <Image src="/logo.png" alt="MacckBees" width={40} height={40} />
                            <span className="flex flex-col">
                                <span className="text-sm font-bold leading-4 text-white">Macck</span>
                                <span className="text-lg font-bold leading-4 text-white">Bees</span>
                            </span>
                        </Link>
                        <p className="text-sm text-white/70 max-w-[16rem]">
                            Building modern web applications and digital solutions.
                        </p>
                    </div>
                    <div>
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
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Get in touch
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="mailto:hello@macckbees.com"
                                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#ac2efb] transition-colors"
                                >
                                    <Mail className="w-4 h-4 shrink-0" aria-hidden />
                                    hello@macckbees.com
                                </a>
                            </li>
                            <li>
                                <span className="inline-flex items-center gap-2 text-sm text-white/70">
                                    <MapPin className="w-4 h-4 shrink-0" aria-hidden />
                                    Your City, Country
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Follow us
                        </h3>
                        <div className="flex gap-3">
                            {socialLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#ac2efb] hover:border-[#ac2efb]/40 transition-colors"
                                        aria-label={link.label}
                                    >
                                        <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/50">
                        © {currentYear} MacckBees. All rights reserved.
                    </p>
                    <p className="text-sm text-white/50">
                        Built with Next.js &amp; Tailwind
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;