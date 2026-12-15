'use client';

import React from "react";
import Link from "next/link";

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Be a Josephian', href: '/be-a-josephian' },
        { name: 'Careers at SJSFI', href: '/careers' },
        { name: 'What We Offer', href: '/what-we-offer' },
        { name: 'Announcements', href: '/announcements' },
        { name: 'News', href: '/news' },
        // { name: 'Contact', href: '#' }
    ];

    const importantLinks = [
        { name: 'Faculty Portal', href: 'https://hrms-v2-azure.vercel.app/' },
        // { name: 'LMS Portal', href: 'https://lms-project-nine-delta.vercel.app/' },
        { name: 'Student Portal', href: 'https://sjsfi-sis.vercel.app/' },
        // { name: 'Career Guidance', href: '#' },
        // { name: 'Alumni', href: '#' }
    ];

    return (
        <footer className="bg-[#800000] text-white">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {/* Certifications & Recognitions */}
                    <div>
                        <h4 className="font-poppins font-semibold text-base mb-4">Recognitions</h4>
                        <div className="space-y-3 font-light text-sm">
                            <div>
                                <p className="font-medium text-yellow-300">DepEd Recognized</p>
                                <p className="mt-1">Gov. Recognition No. P-059, S.</p>
                                <p>Gov. Recognition No. E-025, S.2004</p>
                                <p>Gov. Recognition No. S-032, S.2010</p>
                            </div>
                            <div>
                                <p className="font-medium text-yellow-300">PEAC Certified</p>
                                <p className="mt-1">ESC ID No. 1404094</p>
                                <p>Overall Rating: 3</p>
                            </div>
                            <div>
                                <p className="font-medium text-yellow-300">Established 1996</p>
                                <p className="mt-1">DepEd ID: 482617</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-poppins font-semibold text-base mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="font-poppins font-light text-sm hover:text-yellow-300 transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h4 className="font-poppins font-semibold text-base mb-4">Important Links</h4>
                        <ul className="space-y-2">
                            {importantLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="font-poppins font-light text-sm hover:text-yellow-300 transition-colors duration-200"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Notices */}
                    <div>
                        <h4 className="font-poppins font-semibold text-base mb-4">Important Notices</h4>
                        <div className="space-y-3 text-sm">
                            {/* <div className="rounded border border-white/15 bg-white/10 p-3">
                                <p className="font-medium text-yellow-300">Admissions</p>
                                <p className="mt-1 font-light text-xs">Explore enrollment information for prospective Josephians.</p>
                                <Link
                                    href="/be-a-josephian"
                                    className="mt-3 inline-flex min-h-10 items-center text-xs font-semibold underline underline-offset-4 hover:text-yellow-300"
                                >
                                    Admission details
                                </Link>
                            </div> */}
                            <div className="space-y-2">
                                <Link href="/privacy-policy" className="block font-light text-sm hover:text-yellow-300 transition-colors">
                                    Privacy Policy
                                </Link>
                                <Link href="/terms-of-service" className="block font-light text-sm hover:text-yellow-300 transition-colors">
                                    Terms of Service
                                </Link>
                                <Link href="/data-privacy" className="block font-light text-sm hover:text-yellow-300 transition-colors">
                                    Data Privacy Notice
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center">
                    <div className="flex space-x-4 mb-4 sm:mb-0">
                        <p className="text-white font-poppins font-light text-xs sm:text-sm text-center">
                            &copy; 2025-{new Date().getFullYear()} Saint Joseph School of Fairview Inc. &nbsp; All rights reserved.
                        </p>
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded transition-colors duration-200"
                    >
                        <span className="text-sm font-poppins">Back to Top</span>
                        {/* arrow pointing to top icon*/}
                        <span className="text-lg">↑</span>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
