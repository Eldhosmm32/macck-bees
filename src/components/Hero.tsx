'use client';

import DotGrid from "./DotGrid";
import Elements from "./Elements";
import GradientText from "./GradientText";

const Hero = () => {
    const handleGetStarted = () => {
        alert('Coming Soon');
    }
    return (
        <section id="hero" className="flex flex-col min-h-[calc(100vh-6.5rem)] md:min-h-auto gap-4 py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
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
            <div className="flex flex-col items-center  lg:flex-row gap-6 lg:gap-4 relative z-10">
                <div className="w-full lg:w-1/2 flex flex-col gap-8 sm:gap-6 lg:gap-8 p-0 lg:p-2 mt-0 lg:mt-4">
                    <GradientText
                        colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
                        animationSpeed={8}
                        className="text-5xl sm:text-2xl md:text-[2.75rem] font-semibold leading-tight sm:leading-snug">
                        We Build Scalable Software & AI Systems for Growing Businesses
                    </GradientText>
                    <p className="text-2xl sm:text-base lg:text-lg font-light">From custom web applications to intelligent AI solutions, MackBees helps startups and enterprises turn ideas into production-ready software.</p>

                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                        <input type="email" placeholder="Enter your email" className="flex-1 p-3 sm:p-4 rounded-t-md sm:rounded-s-md sm:rounded-r-none bg-blue-900 border-0 focus:outline-none text-xl sm:text-base" />
                        <input onClick={() => handleGetStarted()} type="submit" value="Get Started" className="bg-orange-500 hover:bg-orange-600 text-white p-3 sm:p-2 rounded-b-md sm:rounded-e-md sm:rounded-l-none text-xl sm:text-base shrink-0" />
                    </div>
                </div>
                <div className="hidden md:block lg:block w-1/2">
                    <Elements />
                </div>
            </div>

        </section>
    );

};

export default Hero;