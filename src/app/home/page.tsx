import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Feature";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TechStack from "@/components/Techstacks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const HomePage = () => {
    return <>
        <Navbar />
        <Hero />
        <Features />
        <Services />
        <Testimonials />
        <TechStack />
        <Contact />
        <Footer />
    </>;
};

export default HomePage;