"use client"

import { motion } from "motion/react";
import Image from "next/image";
import SpotlightCard from "./SpotlightCard";
import GradientText from "./GradientText";

const featuresData = [
    {
        id: 1,
        title: "AI-Ready",
        titleLine2: "Architecture",
        subtitle: "Designed to integrate AI, automation, and analytics.",
        description: "We build systems with clean data flows and modular architecture, making it easy to add AI features like chatbots, recommendations, or automation whenever your business is ready.",
        icon: "/ai.png",
    },
    {
        id: 2,
        title: "Product-First",
        titleLine2: "Development",
        subtitle: "Technology decisions aligned with real business outcomes.",
        description: "We don't just write code — we understand your goals, users, and growth plans to build software that actually solves problems and delivers measurable value.",
        icon: "/development.png",
    },
    {
        id: 3,
        title: "Performance",
        titleLine2: "Optimized",
        subtitle: "Fast load times, smooth UX, and scalable systems by design.",
        description: "From frontend performance to backend efficiency, we focus on speed, reliability, and scalability so your product performs flawlessly as users grow.",
        icon: "/performance.png",
    },
    {
        id: 4,
        title: "Secure & Scalable",
        titleLine2: "by Default",
        subtitle: "Built with modern security and cloud best practices.",
        description: "We follow proven patterns for authentication, data protection, and cloud deployment to ensure your software is safe, reliable, and ready for scale.",
        icon: "/security.png",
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

const Features = () => {
    return (
        <section id="features" className="w-full min-h-screen feature-bg scroll-mt-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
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
                        className="text-3xl py-2 font-semibold leading-tight sm:leading-snug">
                        Features
                    </GradientText>
                </motion.h2>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6 lg:mt-8"
                    variants={stagger}
                    initial="initial"
                    whileInView="view"
                    viewport={{ once: true, margin: '-1px' }}
                >
                    {featuresData.map((feature) => (
                        <motion.div
                            key={feature.id}
                            variants={fadeUp}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="feature-card p-4 sm:p-5 lg:p-6">
                                <div className="flex items-center gap-1 sm:gap-2 mb-2">
                                    <Image
                                        src={feature.icon}
                                        alt={feature.title}
                                        width={60}
                                        height={60}
                                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-15 lg:h-15 shrink-0"
                                    />
                                    <div className="flex flex-col">
                                        <h2 className="font-semibold leading-5.5">
                                            {feature.title}
                                            {feature.titleLine2 && (
                                                <>
                                                    <br />
                                                    {feature.titleLine2}
                                                </>
                                            )}
                                        </h2>
                                    </div>
                                </div>

                                <h3 className="font-bold text-sm mb-2">
                                    {feature.subtitle}
                                </h3>
                                <h4 className="font-normal text-sm leading-relaxed">
                                    {feature.description}
                                </h4>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default Features;
