"use client";

import { motion } from "motion/react";
import Image from "next/image";
import GradientText from "./GradientText";

const servicesData = [
    {
        id: 1,
        title: "Web Application Development",
        description: "Modern, high-performance web applications built for scale.",
        includes: ["React / Next.js frontends", "Secure backend systems", "API integrations", "Performance optimization"],
        icon: '/webdev.png'
    },
    {
        id: 2,
        title: "AI & Automation Solutions",
        description: "Intelligent systems that improve efficiency and decision-making.",
        includes: ["AI chatbots & assistants", "Process automation", "Recommendation systems", "Data-driven insights"],
        icon: '/ai-network.png'

    },
    {
        id: 3,
        title: "Product & Technical Consulting",
        description: "Guidance on architecture, roadmap, and technology decisions.",
        includes: ["Product feasibility analysis", "Architecture planning", "Tech stack selection", "Scalability reviews"],
        icon: '/consulting.png'

    },
    {
        id: 4,
        title: "Cloud & DevOps Services",
        description: "Reliable, secure, and scalable cloud infrastructure.",
        includes: ["Cloud deployment (AWS / Vercel)", "CI/CD pipelines", "Performance monitoring", "Security best practices"],
        icon: '/cloud.png'
    },
    {
        id: 5,
        title: "UI/UX Design",
        description: "Designs that balance usability, performance, and aesthetics.",
        includes: ["UX flows & wireframes", "UI design systems", "Mobile-first design", "Accessibility best practices"],
        icon: '/design.png'
    },
    {
        id: 6,
        title: "Maintenance & Support",
        description: "Ongoing support to keep your systems healthy and updated.",
        includes: ["Bug fixes", "Performance improvements", "Feature enhancements", "Security updates"],
        icon: '/support.png'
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

const Services = () => {
    return (
        <section id="services" className="w-full min-h-screen pb-8 sm:pb-12 services-bg scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    className="text-xl sm:text-2xl font-normal text-black text-center"
                    initial={{ opacity: 0, y: '1rem' }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-2px' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >

                    <GradientText
                        colors={["rgba(0,0,128,1) 1.7%", "rgba(100,149,237,1) 99.1%", " rgba(176,224,230,1)"]}
                        animationSpeed={0}
                        className="text-3xl font-semibold leading-tight sm:leading-snug">
                        Services
                    </GradientText>
                </motion.h2>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6 lg:mt-8"
                    variants={stagger}
                    initial="initial"
                    whileInView="view"
                    viewport={{ once: true, margin: '-1px' }}
                >
                    {servicesData.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={fadeUp}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ y: -4 }}
                            className="service-card relative overflow-hidden rounded-xl border bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-[4px_4px_0_0_#ac2efb] hover:-translate-y-0.5"
                        >
                            <div className="mb-3 flex items-center gap-2">

                                <h3 className="text-lg font-semibold text-black leading-tight">
                                    {service.title}
                                </h3>
                            </div>
                            <p className="mb-4 text-sm text-[#171717]/80 leading-relaxed">
                                {service.description}
                            </p>
                            <div>
                                <ul className="space-y-1.5">
                                    {service.includes.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-2 text-sm text-[#171717]/90 before:content-[''] before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[#ac2efb]"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="absolute -bottom-12 -right-12 round-bg w-40 h-40 rounded-full"></div>
                            <Image src={service.icon} alt={service.title} width={80} height={80} className="absolute bottom-2 right-2 rotate-350 opacity-65" />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
