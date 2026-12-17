
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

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
        <header className="fixed top-0 left-0 w-full z-50 bg-[#101114]/95 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

                {/* Logo */}
                <Logo />
                

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-9">
                    {navLinks.map(([label, link]) => (
                        <a
                            key={label}
                            href={link}
                            className="text-sm font-medium text-white/80 hover:text-[#C52A38] transition-colors"
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                {/* Desktop Contact Button */}
                <a
                    href="#contact"
                    className="hidden md:flex items-center gap-2 bg-[#C52A38] text-white px-5 py-3 text-sm font-semibold hover:bg-[#A91F2D] transition-colors"
                >
                    Get in Touch <ArrowUpRight size={16} />
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-white"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <nav className="md:hidden bg-[#101114] border-t border-white/10 px-6 py-5 flex flex-col gap-5">
                    {navLinks.map(([label, link]) => (
                        <a
                            key={label}
                            href={link}
                            onClick={() => setMenuOpen(false)}
                            className="text-sm font-medium text-white/80 hover:text-[#C52A38] transition-colors"
                        >
                            {label}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-center gap-2 bg-[#C52A38] text-white px-5 py-3 text-sm font-semibold"
                    >
                        Get in Touch <ArrowUpRight size={16} />
                    </a>
                </nav>
            )}
        </header>
    );
}

export default Navbar;
