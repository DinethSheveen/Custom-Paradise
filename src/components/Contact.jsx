
import { MapPin, Phone, ArrowUpRight, Mail } from "lucide-react";

function Contact() {
    return (
        <section id="contact" className="bg-[#EAEAE3] py-24 lg:py-28 px-6 lg:px-10">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

                <div>
                    <span className="text-[#B66B42] text-xs tracking-[0.25em] font-semibold">
                        04 — GET IN TOUCH
                    </span>

                    <h2 className="text-4xl lg:text-6xl font-semibold mt-6 leading-tight text-[#183D32]">
                        LET'S KEEP
                        <br />
                        YOU MOVING.
                    </h2>

                    <p className="mt-6 text-gray-600 leading-7 max-w-md">
                        Have a question about our motorcycle services?
                        Get in touch with Custom Paradise.
                    </p>

                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Custom+Paradise+Panadura"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-3 mt-8 bg-[#183D32] text-white px-7 py-4 text-sm font-semibold hover:bg-[#B66B42] transition-colors"
                    >
                        FIND OUR LOCATION <ArrowUpRight size={18} />
                    </a>
                </div>

                <div className="border-t border-[#183D32]/20 pt-8 space-y-8">

                    {/* LOCATION */}
                    <div className="flex gap-5 items-start">
                        <MapPin className="text-[#B66B42]" />

                        <div>
                            <h3 className="font-semibold text-[#183D32]">
                                OUR LOCATION
                            </h3>

                            <p className="text-gray-600 text-sm mt-2">
                                336/D Cooray Lane, Panadura 12500, Sri Lanka
                            </p>
                        </div>
                    </div>

                    {/* PHONE */}
                    <a
                        href="tel:+94702468133"
                        className="flex gap-5 items-start group"
                    >
                        <Phone className="text-[#B66B42]" />

                        <div>
                            <h3 className="font-semibold text-[#183D32]">
                                CONTACT NUMBER
                            </h3>

                            <p className="text-gray-600 text-sm mt-2 group-hover:text-[#B66B42] transition-colors">
                                +94 70 246 8133
                            </p>
                        </div>
                    </a>

                    {/* EMAIL */}
                    <a
                        href="mailto:denethibotheju21@gmail.com"
                        className="flex gap-5 items-start group"
                    >
                        <Mail className="text-[#B66B42]" />

                        <div>
                            <h3 className="font-semibold text-[#183D32]">
                                EMAIL ADDRESS
                            </h3>

                            <p className="text-gray-600 text-sm mt-2 group-hover:text-[#B66B42] transition-colors">
                                denethibotheju21@gmail.com
                            </p>
                        </div>
                    </a>

                </div>
            </div>
        </section>
    );
}

export default Contact;
