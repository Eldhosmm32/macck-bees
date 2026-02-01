"use client"

import Image from "next/image";
import SpotlightCard from "./SpotlightCard";

const Features = () => {
    return (
        <section id="features" className="w-full min-h-screen bg-white scroll-mt-24">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
                <h2 className="text-xl sm:text-2xl font-normal text-black text-center">Features</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6 lg:mt-8">

                    <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="feature-card p-4 sm:p-5 lg:p-6">

                        <div className="flex items-center gap-1 sm:gap-2 mb-2">
                            <Image src="/ai.png" alt="secure" width={60} height={60} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[3.75rem] lg:h-[3.75rem] shrink-0" />
                            <div className="flex flex-col">
                                <h2 className="font-semibold leading-5.5">
                                    AI-Ready <br /> Architecture
                                </h2>
                            </div>
                        </div>

                        <h3 className="font-bold text-sm sm:text-base mb-2">
                            Designed to integrate AI, automation, and analytics without rework.
                        </h3>
                        <h4 className="font-light text-xs sm:text-sm leading-relaxed">
                            We build systems with clean data flows and modular architecture, making it easy to add AI features like chatbots, recommendations, or automation whenever your business is ready.
                        </h4>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="feature-card p-4 sm:p-5 lg:p-6">
                        <div className="flex items-center gap-1 sm:gap-2 mb-2">
                            <Image src="/development.png" alt="secure" width={60} height={60} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[3.75rem] lg:h-[3.75rem] shrink-0" />
                            <div className="flex flex-col">
                                <h2 className="font-semibold leading-5.5">
                                    Product-First <br /> Development
                                </h2>
                            </div>
                        </div>

                        <h3 className="font-bold text-sm sm:text-base mb-2">
                            Technology decisions aligned with real business outcomes.
                        </h3>
                        <h4 className="font-light text-xs sm:text-sm leading-relaxed">
                            We don’t just write code — we understand your goals, users, and growth plans to build software that actually solves problems and delivers measurable value.
                        </h4>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="feature-card p-4 sm:p-5 lg:p-6">
                        <div className="flex items-center gap-1 sm:gap-2 mb-2">
                            <Image src="/performance.png" alt="secure" width={60} height={60} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[3.75rem] lg:h-[3.75rem] shrink-0" />
                            <div className="flex flex-col">
                                <h2 className="font-semibold leading-5.5">
                                    Performance <br /> Optimized
                                </h2>
                            </div>
                        </div>

                        <h3 className="font-bold text-sm sm:text-base mb-2">
                            Fast load times, smooth UX, and scalable systems by design.
                        </h3>
                        <h4 className="font-light text-xs sm:text-sm leading-relaxed">
                            From frontend performance to backend efficiency, we focus on speed, reliability, and scalability so your product performs flawlessly as users grow.
                        </h4>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="feature-card p-4 sm:p-5 lg:p-6">
                        <div className="flex items-center gap-1 sm:gap-2 mb-2">
                            <Image src="/security.png" alt="secure" width={60} height={60} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[3.75rem] lg:h-[3.75rem] shrink-0" />
                            <div className="flex flex-col">
                                <h2 className="font-semibold leading-5.5">
                                    Secure & Scalable <br /> by Default
                                </h2>
                            </div>
                        </div>

                        <h3 className="font-bold text-sm sm:text-base mb-2">
                            Built with modern security and cloud best practices.
                        </h3>
                        <h4 className="font-light text-xs sm:text-sm leading-relaxed">
                            We follow proven patterns for authentication, data protection, and cloud deployment to ensure your software is safe, reliable, and ready for scale.
                        </h4>
                    </SpotlightCard>
                </div>

            </div>
        </section>
    );
};

export default Features;