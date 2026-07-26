"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const Header = () => {

    ///for nav links array

    const navLinks = [

        { name: "Home", href: "/" },
        { name: "Vehicles", href: "/vehicles" },
        { name: "Contact Us", href: "/contact_us" },
        { name: "About Us", href: "/about_us" },

    ];

    const smNavLinks = [


        { name: "Home", href: "/", icon: "/icon/home_icon.svg" },
        { name: "Vehicles", href: "/vehicles", icon: "/icon/vehicle_icon.svg" },
        { name: "Contact Us", href: "/contact_us", icon: "/icon/contact_icon.svg" },
        { name: "About Us", href: "/about_us", icon: "/icon/info_icon.svg" },

    ];

    ///for nav links array

    ///for gsap animation

    const container = useRef(null);

    const timeLineRef = useRef<gsap.core.Timeline | null>(null); ///create a timeLine ref

    useGSAP(() => {

        timeLineRef.current = gsap.timeline({ paused: true }); ///create the time line

        ///add to timeline

        gsap.from(".lgDeviceNavLinks, .logoImage", {

            y: -50,
            opacity: 0,
            duration: 1,
            delay: 0.5,
            yoyo: true,
            stagger: {

                amount: 1,
                from: "start",
                ease: "bounce",

            },

        });

        ///show the sm device menu

        timeLineRef.current.to(".smMenuNavContainer", {

            y: 0,

        })

        const smNavmenuShowBtn = document.querySelector(".showSmNavMenu");

        if (smNavmenuShowBtn != null) {

            smNavmenuShowBtn.addEventListener("click", () => {

                gsap.from(smNavmenuShowBtn, {

                    scale: 0.2,
                    delay: 0.05,

                    onComplete: () => {

                        timeLineRef.current?.play();

                    }

                })

            });

        };

        ///show the sm device menu        

        ///close the sm device menu

        const smdeviceCloseBtn = document.querySelector(".smdeviceMenuCloseBtn");

        if (smdeviceCloseBtn != null) {

            smdeviceCloseBtn.addEventListener("click", () => {

                gsap.from(smdeviceCloseBtn, {

                    scale: 0.2,
                    delay: 0.05,

                    onComplete: () => {

                        timeLineRef.current?.reverse();

                    }

                })

            })

        }

        ///close the sm device menu

        ///animate the smdevice nav menu

        timeLineRef.current.from(".smNavMenuIcon, .smNavMenuLinks", {

            y: -500,
            delay: 0.06,
            duration: 1,
            ease: "back.inOut",
            stagger: {

                amount: 1,
                from: "start",

            }

        });

        ///animate the smdevice nav menu

        ///for lg navlinks animetion

        const lgDeviceNavLinks = gsap.utils.toArray(".lgDeviceNavLinks");

        lgDeviceNavLinks.forEach((lgDeviceNavLinks) => {

            (lgDeviceNavLinks as HTMLElement).addEventListener("mouseenter", () => {


                gsap.to(lgDeviceNavLinks as HTMLElement, {

                    y: -5,
                    duration: 1,
                    color: "#F0ABFC",
                    ease: "back.out",
                    overwrite: "auto",

                })

            });

            (lgDeviceNavLinks as HTMLElement).addEventListener("mouseleave", () => {

                gsap.to(lgDeviceNavLinks as HTMLElement, {

                    y: 0,
                    color: "#E2E8F0",
                    duration: 0.5,
                    overwrite: "auto",

                });

            });

        });

        ///for lg navlinks animetion

        ///add to timeline

    }, { scope: container });


    ///for gsap animation

    return (

        <>

            {/* main container */}

            <nav ref={container} className="flex flex-row p-3 md:py-4 md:px-8 z-50 top-0 left-0 right-0 fixed bg-[#70256A]/85 backdrop-blur-md w-full border-b border-white/10 shadow-[0_4px_30px_rgba(112,37,106,0.15)] rounded-b-md transition-all duration-300">

                {/* sub container */}

                <div className="flex flex-row p-1 justify-between items-center w-full">

                    {/* logo container */}

                    <Link href="/" className="flex flex-col items-center">

                        <Image src="/images/favicon.png" preload={true} width={50} height={50} alt="Logo" className="w-[40px] h-[40px] rounded-md logoImage"></Image>

                    </Link>

                    {/* logo container */}

                    {/* sm device open menu icon */}

                    <div className="flex flex-col border border-white/20 items-center justify-center p-1.5 rounded-md cursor-pointer lg:hidden md:hidden showSmNavMenu">

                        <Image src="/icon/menu_open_dropDown_icon.svg" width={50} height={50} alt="menu open icon" className="w-[30px] h-[30px] invert brightness-0"></Image>

                    </div>

                    {/* sm device open menu icon */}

                    {/* nav links lg devices */}

                    <div className="lg:flex flex-col items-center w-full md:flex hidden">

                        <div className="flex flex-row space-x-8 font-sync text-[12px] font-bold">

                            {

                                navLinks.map((navlinks) => (

                                    <Link key={navlinks.name} href={navlinks.href} className="flex flex-col text-[#E2E8F0] p-2 rounded-md tracking-wider lgDeviceNavLinks">{navlinks.name}</Link>

                                ))

                            }


                        </div>

                    </div>

                    {/* nav links lg devices */}

                    {/* nav links sm devices */}

                    <div className="flex flex-col bg-[#70256A]/95 backdrop-blur-3xl h-screen w-full absolute top-0 right-0 -translate-y-full p-6 lg:hidden smMenuNavContainer">

                        {/* menu close icon */}

                        <div className="flex flex-row justify-end items-center w-full mt-2 me-3">

                            <div className="flex flex-col rounded-full items-center bg-linear-to-br from-[#F8FAFC] to-[#70256A] p-2 w-fit h-fit cursor-pointer smdeviceMenuCloseBtn">

                                <Image src="/icon/menu_close_icon.svg" width={50} height={50} alt="small device menu close icon" className="w-[28px] h-[28px] invert brightness-0"></Image>

                            </div>

                        </div>

                        {/* menu close icon */}

                        {/* sm nav menu */}

                        <div className="flex grow items-start justify-start flex-col mt-2">

                            {

                                smNavLinks.map((smLink) => (

                                    <div key={smLink.name} className="flex flex-row p-3 mt-2 mb-4 w-full gap-4 border-b border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300 hover:cursor-pointer">

                                        <Image src={smLink.icon} width={20} height={20} alt="sm nav icon" className="smNavMenuIcon"></Image>

                                        <Link href={smLink.href} className="text-[20px] text-[#E2E8F0] font-jakarta font-bold tracking-wider smNavMenuLinks">{smLink.name}</Link>

                                    </div>

                                ))

                            }

                        </div>

                        {/* sm nav menu */}

                    </div>

                    {/* nav links sm devices */}

                </div>

                {/* sub container */}

            </nav>

            {/* main container */}

        </>

    )

}

export default Header;
