
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import OurWork from "../components/OurWork";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
    return (
        <main className="bg-[#F7F7F3] text-[#183D32]">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <OurWork />
            <Contact />
            <Footer />
        </main>
    );
}

export default Home;
