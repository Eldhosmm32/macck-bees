'use client';

import { motion } from 'motion/react';
import DotGrid from "./DotGrid";
import Elements from "./Elements";
import GradientText from "./GradientText";

const fadeUp = {
    initial: { opacity: 0, y: '1.5rem' },
    animate: { opacity: 1, y: 0 },
};

const stagger = {
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.15,
        },
    },
};

const Hero = () => {
    const handleGetStarted = () => {
        alert('Coming Soon');
    }
    return (
        <section id="hero" className="flex flex-col min-h-[calc(100vh-5.7rem)] md:min-h-[calc(100dvh-6.7rem)] gap-4 py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
            <div className="w-full h-screen absolute top-0 left-0 z-0">
                <DotGrid
                    dotSize={5}
                    gap={15}
                    baseColor="#271E37"
                    activeColor="#5227FF"
                    proximity={120}
                    shockRadius={250}
                    shockStrength={5}
                    resistance={750}
                    returnDuration={1.5}
                />
            </div>
            <motion.div
                className="flex flex-col items-center lg:flex-row gap-16 lg:gap-4 relative z-10"
                variants={stagger}
                initial="initial"
                animate="animate"
            >
                <div className="w-full lg:w-1/2 flex flex-col gap-8 sm:gap-6 lg:gap-8 p-0 lg:p-2 mt-0 lg:mt-4">
                    <motion.div variants={fadeUp} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                        <GradientText
                            colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
                            animationSpeed={8}
                            className="text-5xl sm:text-2xl md:text-[2.75rem] font-semibold leading-tight sm:leading-snug">
                            We Build Scalable Software & AI Systems for Growing Businesses
                        </GradientText>
                    </motion.div>
                    <motion.p
                        variants={fadeUp}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="text-2xl sm:text-base lg:text-lg font-light"
                    >
                        From custom web applications to intelligent AI solutions, MackBees helps startups and enterprises turn ideas into production-ready software.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-2 sm:gap-0"
                        variants={fadeUp}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <input type="email" placeholder="Enter your email" className="flex-1 p-3 sm:p-4 rounded-t-md sm:rounded-s-md sm:rounded-r-none bg-blue-900 border-0 focus:outline-none text-xl sm:text-base" />
                        <motion.input
                            onClick={() => handleGetStarted()}
                            type="submit"
                            value="Get Started"
                            className="bg-orange-500 hover:bg-orange-600 text-white p-3 sm:p-2 rounded-b-md sm:rounded-e-md sm:rounded-l-none text-xl sm:text-base shrink-0 cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                        />
                    </motion.div>
                </div>
                <motion.div
                    className="hidden md:block lg:block w-1/2"
                    initial={{ opacity: 0, x: '1.5rem' }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Elements />
                </motion.div>
            </motion.div>

        </section>
    );

};

export default Hero;