"use client";

import {
    Code,
    Palette,
    Braces,
    FileCode,
    Hexagon,
    Atom,
    Cloud,
    Database,
    Table2,
} from "lucide-react";
import Image from "next/image";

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

const TechStack = () => {
    return (
        <section id="techstack" className="w-full pb-8 sm:pb-12 tech-bg scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
                <h2 className="text-xl sm:text-2xl pb-6 sm:pb-10 font-normal text-white text-center">
                    Tech Stacks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 pt-4 sm:pt-6">
                    {techStackData.map((item: any) => {
                        return (
                            <div
                                key={item.name}
                                className="tech-stack-card rounded-xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors duration-200"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg  flex items-center justify-center">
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
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TechStack;

