"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "hello@macckbees.com",
        href: "mailto:hello@macckbees.com",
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
        value: "Your City, Country",
        href: null,
    },
];

const Contact = () => {
    return (
        <section id="contact" className="w-full bg-white scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
                <h2 className="text-xl sm:text-2xl font-normal text-black text-center mb-8 sm:mb-12 md:mb-16">
                    Contact Us
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start">
                    <div>
                        <p className="text-[#171717]/80 text-base mb-6 max-w-md">
                            Have a project in mind or want to work together? Send us a message and we&apos;ll get back to you soon.
                        </p>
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
                                    <li key={item.label} className="flex items-center gap-4">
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
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <form
                        className="rounded-xl border border-[#e5e5e5] bg-[#fafafa] p-6 md:p-8 shadow-sm"
                        onSubmit={(e) => e.preventDefault()}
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
                        <Button
                            type="submit"
                            className="w-full sm:w-auto bg-[#ac2efb] text-white hover:bg-[#9a27e0] focus-visible:ring-[#ac2efb]/30"
                        >
                            Send message
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;