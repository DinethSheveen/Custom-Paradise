
const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Our Work", "#work"],
    ["Contact", "#contact"],
];

function Footer() {
    return (
        <footer className="bg-[#142B25] text-white px-6 lg:px-10 py-12">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between gap-10">

                    <div>
                        <h2 className="text-2xl font-bold">
                            CUSTOM PARADISE<span className="text-[#B66B42]">.</span>
                        </h2>

                        <p className="text-gray-400 text-xs tracking-widest mt-2">
                            MOTORCYCLE SERVICES · PANADURA
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                        {navLinks.map(([label, link]) => (
                            <a
                                key={label}
                                href={link}
                                className="hover:text-[#D6A17D] transition-colors"
                            >
                                {label}
                            </a>
                        ))}
                    </div>

                </div>

                <div className="border-t border-white/20 mt-12 pt-7 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-400">
                    <p>
                        © {new Date().getFullYear()} Custom Paradise. All rights reserved.
                    </p>

                    <p>Panadura, Sri Lanka</p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
