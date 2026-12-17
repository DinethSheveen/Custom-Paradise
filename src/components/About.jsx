
import { ArrowRight } from "lucide-react";

function About() {
    return (
        <section id="about" className="py-24 lg:py-32 px-6 lg:px-10">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

                <div>
                    <span className="text-[#B66B42] text-xs font-bold tracking-[0.25em]">
                        01 — ABOUT CUSTOM PARADISE
                    </span>

                    <h2 className="mt-6 text-4xl lg:text-6xl font-semibold leading-tight text-[#183D32]">
                        MORE THAN JUST
                        <br />
                        <span className="text-[#B66B42]">A WORKSHOP.</span>
                    </h2>

                    <p className="mt-7 text-gray-600 leading-8">
                        Custom Paradise is a motorcycle service and repair
                        business based in Panadura, Sri Lanka. We focus on
                        keeping motorcycles in excellent condition through
                        reliable maintenance, professional servicing and
                        quality repair solutions.
                    </p>

                    <p className="mt-4 text-gray-600 leading-8">
                        From routine maintenance and servicing to sourcing
                        essential spare parts and components, we aim to help
                        riders keep their motorcycles running smoothly,
                        safely and reliably. Whether your bike needs regular
                        attention or a replacement part, Custom Paradise is
                        here to help.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 mt-8 font-semibold text-sm text-[#183D32] border-b border-[#B66B42] pb-2 hover:text-[#B66B42] transition-colors"
                    >
                        GET TO KNOW US <ArrowRight size={17} />
                    </a>
                </div>

                <div className="relative">
                    <img
                        src="/Hero.jpeg"
                        alt="Motorcycle at Custom Paradise"
                        className="w-full h-105 object-cover"
                    />

                    <div className="absolute -bottom-6 -left-5 lg:-left-8 bg-[#183D32] text-white p-7">
                        <p className="text-xs tracking-widest text-[#D6A17D]">
                            CUSTOM PARADISE
                        </p>

                        <p className="text-2xl font-semibold mt-2">
                            PANADURA
                        </p>

                        <p className="text-xs text-gray-300 mt-1">
                            SRI LANKA
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;
