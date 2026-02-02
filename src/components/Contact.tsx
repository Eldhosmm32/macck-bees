"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import GradientText from "./GradientText";

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "hello@bees.com",
        href: "mailto:hello@maccbees.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+1 (555) 000-0000",
        href: "tel:+15550000000",
    },
    {
        icon: MapPin,
        label: "Address",
        value: "Cochin, India",
        href: null,
    },
];

const fadeUp = {
    initial: { opacity: 0, y: '1.5rem' },
    view: { opacity: 1, y: 0 },
};

const stagger = {
    initial: {},
    view: {
        transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
};

const Contact = () => {
    return (
        <section id="contact" className="w-full bg-white scroll-mt-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
                <motion.h2
                    className="text-xl sm:text-2xl font-normal text-black text-center mb-8 sm:mb-12 md:mb-16"
                    initial={{ opacity: 0, y: '1.5rem' }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-2px' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    <GradientText
                        colors={["rgba(0,0,128,1) 1.7%", "rgba(100,149,237,1) 99.1%", " rgba(176,224,230,1)"]}
                        animationSpeed={0}
                        className="text-3xl font-semibold leading-tight sm:leading-snug">
                        Contact Us
                    </GradientText>

                </motion.h2>
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start"
                    variants={stagger}
                    initial="initial"
                    whileInView="view"
                    viewport={{ once: true, margin: '-1px' }}
                >
                    <div>
                        <motion.p
                            variants={fadeUp}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[#171717]/80 text-base mb-6 max-w-md"
                        >
                            Have a project in mind or want to work together? Send us a message and we&apos;ll get back to you soon.
                        </motion.p>
                        <ul className="space-y-4">
                            {contactInfo.map((item) => {
                                const Icon = item.icon;
                                const content = (
                                    <>
                                        <span className="shrink-0 w-10 h-10 rounded-lg bg-[#fdcbf1]/40 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-[#ac2efb]" strokeWidth={1.5} aria-hidden />
                                        </span>
                                        <div>
                                            <span className="text-xs font-medium text-[#171717]/60 uppercase tracking-wider block mb-0.5">
                                                {item.label}
                                            </span>
                                            <span className="text-[#171717]">{item.value}</span>
                                        </div>
                                    </>
                                );
                                return (
                                    <motion.li
                                        key={item.label}
                                        className="flex items-center gap-4"
                                        variants={fadeUp}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <div className="flex items-center gap-4">{content}</div>
                                        )}
                                    </motion.li>
                                );
                            })}
                        </ul>
                    </div>
                    <motion.form
                        className="rounded-xl border border-[#e5e5e5] bg-[#fafafa] p-6 md:p-8 shadow-sm"
                        onSubmit={(e) => e.preventDefault()}
                        variants={fadeUp}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label htmlFor="contact-name" className="block text-sm font-medium text-[#171717] mb-1.5">
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    placeholder="Your name"
                                    className="w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/50 focus:outline-none focus:ring-2 focus:ring-[#ac2efb]/30 focus:border-[#ac2efb] transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block text-sm font-medium text-[#171717] mb-1.5">
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    className="w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/50 focus:outline-none focus:ring-2 focus:ring-[#ac2efb]/30 focus:border-[#ac2efb] transition-colors"
                                    required
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="contact-subject" className="block text-sm font-medium text-[#171717] mb-1.5">
                                Subject
                            </label>
                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                placeholder="What is this about?"
                                className="w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/50 focus:outline-none focus:ring-2 focus:ring-[#ac2efb]/30 focus:border-[#ac2efb] transition-colors"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="contact-message" className="block text-sm font-medium text-[#171717] mb-1.5">
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                placeholder="Tell us about your project..."
                                className="w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/50 focus:outline-none focus:ring-2 focus:ring-[#ac2efb]/30 focus:border-[#ac2efb] transition-colors resize-y min-h-24"
                                required
                            />
                        </div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
                            <Button
                                type="submit"
                                className="w-full sm:w-auto bg-[#ac2efb] text-white hover:bg-[#9a27e0] focus-visible:ring-[#ac2efb]/30"
                            >
                                Send message
                            </Button>
                        </motion.div>
                    </motion.form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;