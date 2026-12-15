"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const desktopLinkClassName =
    "whitespace-nowrap font-poppins text-[15px] font-medium leading-[1.15] tracking-wide transition-opacity hover:opacity-75";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const desktopBreakpoint = window.matchMedia("(min-width: 1120px)");
        const closeMenuOnDesktop = () => {
            if (desktopBreakpoint.matches) {
                setIsMenuOpen(false);
            }
        };

        desktopBreakpoint.addEventListener("change", closeMenuOnDesktop);
        closeMenuOnDesktop();

        return () => {
            desktopBreakpoint.removeEventListener("change", closeMenuOnDesktop);
        };
    }, []);

    useEffect(() => {
        if (!isMenuOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-30 w-full">
            <div className="relative flex min-h-20 items-center gap-3 bg-[#800000] px-3 py-3 text-white sm:px-5 md:min-h-[88px] custom-lg:min-h-24 custom-lg:gap-4 custom-lg:px-6 custom-lg:py-0">
                <Link
                    href="/"
                    aria-label="Saint Joseph School of Fairview Inc. homepage"
                    className="flex min-w-0 flex-1 items-center gap-3 custom-lg:gap-0"
                >
                    <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 z-20 hidden h-[200px] w-[200px] rounded-full bg-sjsfi-maroon custom-lg:block"
                    />
                    <Image
                        src="/assets/school-logo1.png"
                        alt=""
                        width={2048}
                        height={2048}
                        priority
                        sizes="(min-width: 1120px) 180px, 64px"
                        className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16 custom-lg:absolute custom-lg:left-2.5 custom-lg:top-2.5 custom-lg:z-30 custom-lg:h-[180px] custom-lg:w-[180px]"
                    />
                    <span className="min-w-0 custom-lg:ml-[180px]">
                        <span className="block text-sm font-semibold leading-tight sm:text-base md:text-lg custom-lg:text-[28px] custom-lg:leading-[1.1] custom-lg:tracking-wider">
                            Saint Joseph School of Fairview Inc.
                        </span>
                        <span className="mt-2 block text-xs leading-snug text-white/85 sm:text-sm custom-lg:text-[14px] custom-lg:leading-[1.15] custom-lg:tracking-wide">
                            Atherton Street, Phase 8, North Fairview, Quezon City
                        </span>
                    </span>
                </Link>

                <div className="relative ml-auto hidden self-stretch flex-col custom-lg:flex">
                    <span
                        aria-hidden="true"
                        className="absolute bottom-0 -left-12 -right-6 z-0 h-1/2 bg-[#FFD700] [clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]"
                    />
                    <div className="relative z-10 flex flex-1 items-center justify-end gap-9">
                        <a
                            href="https://sjsfi-sis.vercel.app/"
                            title="Go to SJSFI-SIS Portal (preview)"
                            className={`${desktopLinkClassName} text-white`}
                        >
                            Student Portal
                        </a>
                        {/* <a
                            href="https://lms-project-nine-delta.vercel.app/"
                            title="Go to SJSFI-LMS Portal (preview)"
                            className="hover:text-[#FFD700] text-xs md:text-xs font-sans tracking-wider"
                        >
                            SJSFI-LMS
                        </a> */}
                        <a
                            href="https://hrms-v2-azure.vercel.app/"
                            title="Go to SJSFI-HRMS Portal (preview)"
                            className={`${desktopLinkClassName} text-white`}
                        >
                            Faculty Portal
                        </a>
                    </div>

                    <nav aria-label="Primary" className="relative z-10 flex flex-1 items-center justify-end gap-x-9 pl-[3px]">
                        <Link
                            href="/about"
                            className={`${desktopLinkClassName} text-black`}
                        >
                            About SJSFI
                        </Link>
                        <Link
                            href="/what-we-offer"
                            className={`${desktopLinkClassName} text-black`}
                        >
                            What We Offer
                        </Link>
                        <Link
                            href="/be-a-josephian"
                            className={`${desktopLinkClassName} text-black`}
                        >
                            Be a Josephian
                        </Link>
                        <Link
                            href="/careers"
                            className={`${desktopLinkClassName} text-black`}
                        >
                            Careers at SJSFI
                        </Link>
                    </nav>
                </div>

                <button
                    ref={menuButtonRef}
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className="relative z-30 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-white transition-colors duration-200 hover:text-[#FFD700] custom-lg:hidden"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                >
                    <div className="flex h-6 w-6 flex-col items-center justify-center">
                        <span
                            className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isMenuOpen ? "translate-y-1.5 rotate-45" : ""
                                }`}
                        ></span>
                        <span
                            className={`mt-1 block h-0.5 w-6 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                                }`}
                        ></span>
                        <span
                            className={`mt-1 block h-0.5 w-6 bg-current transition-all duration-300 ${isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
                                }`}
                        ></span>
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="fixed inset-0 z-20 bg-black/30 custom-lg:hidden"
                    onClick={() => {
                        closeMenu();
                        menuButtonRef.current?.focus();
                    }}
                >
                    <span className="sr-only">Close navigation menu</span>
                </button>
            )}

            {/* Mobile Menu */}
            <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                aria-hidden={!isMenuOpen}
                inert={!isMenuOpen}
                className={`custom-lg:hidden fixed top-0 right-0 h-full w-80 max-w-[80vw] bg-[#7F3F41] transform transition-transform duration-300 ease-in-out z-25 ${isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            // style={{
            //     backgroundImage: "url('/assets/texture-background.webp')",
            //     backgroundSize: "cover",
            //     backgroundPosition: "center",
            // }}
            >
                <div className="pt-15 px-6">
                    {/* Portal Links */}
                    <div className="mb-8">
                        <h3 className="text-white text-lg font-semibold mb-4 font-poppins">Portals</h3>
                        <div className="space-y-3">
                            <a
                                href="https://sjsfi-sis.vercel.app/"
                                title="Go to SJSFI-SIS Portal"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                SJSFI-SIS
                            </a>
                            {/* removed lms */}
                            {/* <a
                                href="https://lms-project-nine-delta.vercel.app/"
                                title="Go to SJSFI-LMS Portal (preview)"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                SJSFI-LMS
                            </a> */}
                            <a
                                href="https://hrms-v2-azure.vercel.app/"
                                title="Go to SJSFI-HRMS Portal (preview)"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                SJSFI-HRMS
                            </a>
                        </div>
                    </div>

                    <hr className="mb-6"></hr>

                    {/* Navigation Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-4 font-poppins">Navigation</h3>
                        <div className="space-y-3">
                            <Link
                                href="/about"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                About SJSFI
                            </Link>
                            <Link
                                href="/what-we-offer"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                What We Offer
                            </Link>
                            <Link
                                href="/be-a-josephian"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                Be a Josephian
                            </Link>
                            <Link
                                href="/careers"
                                className="block text-white hover:text-[#FFD700] text-base font-poppins transition-colors duration-200"
                                onClick={closeMenu}
                            >
                                Careers at SJSFI
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;