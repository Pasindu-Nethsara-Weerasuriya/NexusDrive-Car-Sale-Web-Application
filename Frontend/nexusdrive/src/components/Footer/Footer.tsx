"use client";

import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    // footer quickLinkNavLink
    const footerQuickLinks = [
        { name: "Home", href: "/", iconName: "/icon/right_arrow_icon.svg" },
        { name: "Vehicles", href: "/vehicles", iconName: "/icon/right_arrow_icon.svg" },
        { name: "Contact Us", href: "/contact_us", iconName: "/icon/right_arrow_icon.svg" },
        { name: "About Us", href: "/about_us", iconName: "/icon/right_arrow_icon.svg" },
    ];

    return (
        <footer className="w-full bg-[#0B0F19] border-t border-gray-800 text-[#E2E8F0] bottom-0 pt-12 pb-6 px-6">

            {/* Main Content Container */}

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 items-start">

                {/* Brand Section */}

                <div className="flex flex-col gap-4 max-w-[260px] w-full">

                    <div className="flex flex-row items-center justify-start">

                        <Image src="/images/favicon.png" width={32} height={32} alt="Footer Logo" className="object-contain rounded-[5px]" />

                    </div>

                    <div>

                        <span className="font-sync text-[22px] font-bold tracking-widest bg-clip-text text-transparent bg-linear-to-r from-[#818CF8] to-[#4F46E5] uppercase">

                            Nexus Drive

                        </span>

                        <p className="text-[13px] text-gray-400 mt-2 font-jakarta tracking-wide leading-relaxed">

                            The ultimate digital ecosystem for premium vehicle management and security.

                        </p>

                    </div>

                </div>

                {/* Brand Section */}

                {/* Quick Links Section */}

                <div className="flex flex-col gap-4 lg:mx-auto w-full max-w-[160px]">

                    <span className="text-white font-bold tracking-wider text-[18px] font-jakarta uppercase border-b border-gray-800 pb-2 w-full">

                        Quick Links

                    </span>

                    <div className="flex flex-col gap-3">

                        {footerQuickLinks.map((quickLink, index) => (

                            <Link key={index} href={quickLink.href} className="group flex flex-row items-center justify-start gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors duration-300 font-jakarta text-[15px]" >

                                <span className="tracking-wide">{quickLink.name}</span>

                                <Image src={quickLink.iconName} width={14} height={14} alt="arrow" className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 invert brightness-0" />

                            </Link>

                        ))}

                    </div>

                </div>

                {/* Quick Links Section */}

                {/* Contact & Address Section */}

                <div className="flex flex-col gap-4 lg:mx-auto w-full max-w-[240px]">

                    <span className="text-white font-bold tracking-wider text-[18px] font-jakarta uppercase border-b border-gray-800 pb-2 w-full">

                        Contact

                    </span>

                    <div className="flex flex-col gap-4 text-gray-400 font-jakarta text-[14px]">

                        {/* Location Row */}

                        <div className="flex flex-row items-start gap-3">

                            <Image src="/icon/location_icon.svg" width={20} height={20} alt="location" className="w-5 h-5 shrink-0 object-contain mt-0.5 opacity-80" />

                            <span className="leading-relaxed">217/2, Horagolla, Ganemulla</span>

                        </div>

                        {/* Contact Row */}

                        <div className="flex flex-row items-center gap-3">

                            <Image src="/icon/contact_icon.svg" width={20} height={20} alt="contact" className="w-5 h-5 shrink-0 object-contain opacity-80" />

                            <span>+94 77 123 456</span>

                        </div>

                        {/* Contact Row */}

                    </div>

                </div>

                {/* Contact & Address Section */}

                {/* Social Media Section */}

                <div className="flex flex-col gap-4 lg:ml-auto w-full max-w-[200px]">

                    <span className="text-white font-bold tracking-wider text-[18px] font-jakarta uppercase border-b border-gray-800 pb-2 w-full">

                        Follow Us

                    </span>

                    <div className="flex flex-row items-center gap-4 mt-2">

                        {["facebook", "whatsapp", "x"].map((social) => (

                            <div key={social} className="flex w-10 h-10 bg-gray-800 hover:bg-[#3B82F6] text-white rounded-full justify-center items-center cursor-pointer transition-all duration-300 shadow-md hover:-translate-y-1">

                                <Image src={`/icon/${social}_icon.svg`} width={18} height={18} alt={social} className="invert" />

                            </div>

                        ))}

                    </div>

                </div>

                {/* Social Media Section */}

            </div>

            {/* Bottom Copyright Section */}

            <div className="max-w-7xl mx-auto border-t border-gray-800 mt-10 pt-6 text-center text-[12px] text-gray-500 font-jakarta tracking-wider">

                &copy; {new Date().getFullYear()} Nexus Drive. Built by <Link href="https://lifesystemsincorporated.com/" target="_blank">Life Systems Inc.</Link> All Rights Reserved.

            </div>

            {/* Bottom Copyright Section */}

        </footer>

    );

};

export default Footer;