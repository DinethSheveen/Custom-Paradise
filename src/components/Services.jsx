
import { Wrench, Settings, Bike, Cog, ArrowUpRight } from "lucide-react";

const services = [
    {
        number: "01",
        title: "Motorcycle Repairs",
        description: "Reliable repair solutions with attention to quality and detail.",
        icon: Wrench,
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1000",
    },
    {
        number: "02",
        title: "Maintenance & Servicing",
        description: "Keeping motorcycles maintained and ready for the road.",
        icon: Settings,
        image: "/motor cycle maintenance.jpg",
    },
    {
        number: "03",
        title: "Motorcycle Diagnostics",
        description: "Identifying and addressing motorcycle performance issues.",
        icon: Bike,
        image: "/motor cycle diagnostics.jpg",
    },
    {
        number: "04",
        title: "Spare Parts",
        description: "Quality motorcycle spare parts and components to keep your bike performing at its best.",
        icon: Cog,
        image: "/spare parts.jpg"
    },
];

function Services() {
    return (
        <section id="services" className="bg-[#183D32] text-white py-24 lg:py-32 px-6 lg:px-10">
            <div className="max-w-7xl mx-auto">

                {/* SECTION HEADING */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-16">
                    <div>
                        <span className="text-[#D6A17D] text-xs tracking-[0.25em] font-semibold">
                            02 — WHAT WE DO
                        </span>

                        <h2 className="text-4xl lg:text-6xl font-semibold mt-5">
                            OUR SERVICES<span className="text-[#D6A17D]">.</span>
                        </h2>
                    </div>

                    <p className="text-gray-300 max-w-md leading-7">
                        From expert repairs and regular maintenance to
                        diagnostics and spare parts, we've got your
                        motorcycle covered.
                    </p>
                </div>

                {/* SERVICE CARDS */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.number}
                                className="group relative min-h-[420px] overflow-hidden"
                            >
                                {/* BACKGROUND IMAGE */}
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* DARK OVERLAY */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#101B17] via-[#101B17]/60 to-[#101B17]/20 group-hover:from-[#101B17]/95 transition-all duration-300" />

                                {/* CARD CONTENT */}
                                <div className="relative z-10 h-full min-h-[420px] p-7 flex flex-col justify-between border border-white/20">

                                    <div className="flex justify-between items-center">
                                        <span className="text-[#D6A17D] text-sm font-medium">
                                            {service.number}
                                        </span>

                                        <Icon
                                            size={30}
                                            strokeWidth={1.3}
                                            className="text-white"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-semibold">
                                            {service.title}
                                        </h3>

                                        <p className="text-gray-300 mt-4 text-sm leading-7">
                                            {service.description}
                                        </p>

                                        <div className="mt-8 flex justify-end">
                                            <ArrowUpRight
                                                size={24}
                                                className="text-[#D6A17D] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default Services;
