
function Logo() {
    return (
        <a
            href="#home"
            className="inline-flex items-center shrink-0"
            aria-label="Custom Paradise home"
        >
            <svg
                viewBox="0 0 360 130"
                className="w-36 sm:w-40 h-auto"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Custom Paradise"
            >
                {/* Black background and red border */}
                <rect
                    x="4"
                    y="4"
                    width="352"
                    height="122"
                    rx="15"
                    fill="#101114"
                    stroke="#A94B40"
                    strokeWidth="2.5"
                />

                {/* CUSTOM lettering */}
                <text
                    x="180"
                    y="59"
                    textAnchor="middle"
                    fill="#F5F5F5"
                    fontFamily="Arial, sans-serif"
                    fontSize="47"
                    fontWeight="300"
                    letterSpacing="5"
                >
                    CUSTOM
                </text>

                {/* Double red stripes */}
                <path
                    d="M65 72 H295"
                    stroke="#C94A3D"
                    strokeWidth="4"
                />
                <path
                    d="M65 80 H295"
                    stroke="#C94A3D"
                    strokeWidth="4"
                />

                {/* PARADISE lettering */}
                <circle cx="43" cy="105" r="3" fill="#C94A3D" />

                <text
                    x="180"
                    y="113"
                    textAnchor="middle"
                    fill="#F5F5F5"
                    fontFamily="Arial, sans-serif"
                    fontSize="22"
                    fontWeight="400"
                    letterSpacing="9"
                >
                    PARADISE
                </text>

                <circle cx="317" cy="105" r="3" fill="#C94A3D" />
            </svg>
        </a>
    );
}

export default Logo;
