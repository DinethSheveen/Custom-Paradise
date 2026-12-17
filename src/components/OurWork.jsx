
function OurWork() {
    return (
        <section id="work" className="py-24 lg:py-32 px-6 lg:px-10">
            <div className="max-w-7xl mx-auto">

                <span className="text-[#B66B42] text-xs tracking-[0.25em] font-semibold">
                    03 — OUR WORK
                </span>

                <div className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-12">
                    <h2 className="text-4xl lg:text-6xl font-semibold mt-5 text-[#183D32]">
                        QUALITY IN
                        <br />
                        EVERY DETAIL.
                    </h2>

                    <p className="text-gray-600 max-w-sm leading-7">
                        A closer look at our workshop, motorcycles
                        and completed work.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1000"
                            alt="Motorcycle"
                            className="w-full h-87.5 object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1000"
                            alt="Motorcycle"
                            className="w-full h-87.5 object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                <p className="text-xs text-gray-500 mt-5">
                    Illustrative photography. Actual business projects
                    will be added once supplied.
                </p>

            </div>
        </section>
    );
}

export default OurWork;
