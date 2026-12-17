
import { ArrowUpRight } from "lucide-react";

function Hero() {
    return (
        <section id="home" className="pt-20">
            <div className="relative min-h-162.5 lg:min-h-187.5 flex items-center overflow-hidden">

                <img
                    src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=2000"
                    alt="Motorcycle"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-r from-[#101B17]/90 via-[#101B17]/60 to-transparent" />

                <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-10 py-24">
                    <div className="max-w-3xl">

                        <div className="flex items-center gap-3 mb-7">
                            <span className="w-10 h-0.5 bg-[#B66B42]" />
                            <span className="text-[#E0B18F] text-xs tracking-[0.3em] font-semibold">
                                MOTORCYCLE CARE & REPAIR
                            </span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-8xl text-white font-semibold leading-[1.05] tracking-tight">
                            DRIVEN BY
                            <br />
                            <span className="text-[#D6A17D]">QUALITY.</span>
                            <br />
                            DEFINED BY
                            <br />
                            PRECISION.
                        </h1>

                        <p className="mt-8 text-gray-200 text-base lg:text-lg max-w-xl leading-relaxed">
                            Discover Custom Paradise. Motorcycle repair
                            and maintenance services built around quality,
                            reliability and attention to detail.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-10">
                            <a
                                href="#services"
                                className="bg-[#183D32] text-white px-7 py-4 text-sm font-semibold flex items-center gap-3 hover:bg-[#B66B42] transition-colors"
                            >
                                EXPLORE OUR SERVICES
                                <ArrowUpRight size={18} />
                            </a>

                            <a
                                href="#about"
                                className="border border-white/60 text-white px-7 py-4 text-sm font-semibold hover:bg-white hover:text-[#183D32] transition-colors"
                            >
                                DISCOVER OUR STORY
                            </a>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-8 right-10 hidden lg:block text-white/70 text-xs tracking-widest">
                    PANADURA · SRI LANKA
                </div>

            </div>
        </section>
    );
}

export default Hero;
