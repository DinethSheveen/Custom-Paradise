
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Our Work", "#work"],
    ["Contact", "#contact"],
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#F7F7F3]/95 backdrop-blur-md border-b border-[#183D32]/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

                <a href="/" className="flex flex-col">
                    <span className="text-xl font-bold tracking-tight text-[#183D32]">
                        CUSTOM PARADISE<span className="text-[#B66B42]">.</span>
                    </span>
                    <span className="text-[9px] tracking-[0.3em] text-gray-500">
                        PANADURA · SRI LANKA
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-9">
                    {navLinks.map(([label, link]) => (
                        <a
                            key={label}
                            href={link}
                            className="text-sm font-medium text-[#183D32] hover:text-[#B66B42] transition-colors"
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <a
                    href="#contact"
                    className="hidden md:flex items-center gap-2 bg-[#183D32] text-white px-5 py-3 text-sm hover:bg-[#B66B42] transition-colors"
                >
                    Get in Touch <ArrowUpRight size={16} />
                </a>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-[#183D32]"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>

            {menuOpen && (
                <nav className="md:hidden bg-[#F7F7F3] border-t border-gray-200 px-6 py-5 flex flex-col gap-5">
                    {navLinks.map(([label, link]) => (
                        <a
                            key={label}
                            href={link}
                            onClick={() => setMenuOpen(false)}
                            className="text-sm font-medium text-[#183D32]"
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}

export default Navbar;
