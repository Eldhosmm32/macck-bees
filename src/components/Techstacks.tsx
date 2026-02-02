"use client";

import { motion } from "motion/react";
import Image from "next/image";
import GradientText from "./GradientText";

const techStackData = [
    {
        name: "HTML",
        description: "Semantic, accessible markup",
        icon: '/html.png',
    },
    {
        name: "CSS",
        description: "Modern layouts with responsive design",
        icon: '/css.png',
    },
    {
        name: "JavaScript",
        description: "Dynamic, interactive experiences",
        icon: '/javascript.png',
    },
    {
        name: "TypeScript",
        description: "Type-safe, scalable frontend code",
        icon: '/typescript.png',
    },
    {
        name: "Angular",
        description: "Enterprise-grade frontend applications",
        icon: '/angular.png',
    },
    {
        name: "React",
        description: "Component-driven, high-performance UIs",
        icon: '/react.png',
    },
    {
        name: "Supabase",
        description: "Authentication, APIs, and real-time data",
        icon: '/supabase.png',
    },
    {
        name: "MongoDB",
        description: "Flexible, document-based data storage",
        icon: '/mongodb.png',
    },
    {
        name: "SQL",
        description: "Structured, relational database systems",
        icon: '/sql.png',
    },
];

const fadeUp = {
    initial: { opacity: 0, y: '2rem' },
    view: { opacity: 1, y: 0 },
};

const stagger = {
    initial: {},
    view: {
        transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
};

const TechStack = () => {
    return (
        <section id="techstack" className="w-full pb-8 sm:pb-12 tech-bg scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-10 pb-10">
                <motion.h2
                    className="text-xl sm:text-2xl font-normal text-black text-center"
                    initial={{ opacity: 0, y: '1rem' }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-2px' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    <GradientText
                        colors={["rgba(249,157,40,1) 0%", "rgba(254,197,31,0.56) 90%"]}
                        animationSpeed={0}
                        className="text-3xl font-semibold leading-tight sm:leading-snug">
                        Tech Stacks
                    </GradientText>

                </motion.h2>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 pt-4 sm:pt-8"
                    variants={stagger}
                    initial="initial"
                    whileInView="view"
                    viewport={{ once: true, margin: '-1px' }}
                >
                    {techStackData.map((item: { name: string; description: string; icon: string }) => {
                        return (
                            <motion.div
                                key={item.name}
                                variants={fadeUp}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: 2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="tech-stack-card rounded-xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors duration-200"
                            >
                                <div className="shrink-0 w-12 h-12 rounded-lg  flex items-center justify-center">
                                    <Image src={item.icon} alt={item.name} width={50} height={50} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-lg font-medium text-white">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-white/80 mt-1">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default TechStack;

