"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import Link from "next/link"; // Link එක import කරන්න

const ContactUs = () => {

    const container = useRef(null);

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {

        const headingText = document.querySelector(".cardHeadingTxt");

        gsap.from(headingText, { opacity: 0, y: -30, duration: 1.5, delay: 0.5, ease: "power3.out" });

        const contactBox = document.querySelector(".contactBox");

        if (contactBox) {

            gsap.from(contactBox, {

                opacity: 0, y: 60, duration: 1.2,

                scrollTrigger: { 

                    trigger: contactBox, 
                    start: "top 85%", 
                    toggleActions: "play none none reverse" 

                }

            });

        }

    }, { scope: container });

    return (

        <>
        
            {/* main container */}

            <div ref={container} className="flex flex-col w-full mt-16 justify-center items-center bg-[#0A0D14] text-slate-100 font-jakarta relative overflow-hidden">

                {/* video glowing */}

                <div className="absolute top-1/3 left-0 w-125 h-125 bg-[#70256A]/10 rounded-full blur-[150px] pointer-events-none -z-10" />

                <div className="absolute bottom-0 right-0 w-150 h-150 bg-[#70256A]/10 rounded-full blur-[150px] pointer-events-none -z-10" />

                {/* video glowing */}

                {/* second container */}

                <div className="flex flex-col w-full z-10">

                    {/* hero section video */}

                    <div className="flex flex-row items-center justify-center lg:h-[65vh] h-[50vh] relative w-full border-b border-white/5">

                        <video src="/video/aboutHeroSectionVideo.mp4" autoPlay loop muted playsInline className="h-full w-full object-cover rounded-b-[20px] filter brightness-[0.6] contrast-[1.1]"></video>
                        
                        <div className="flex flex-row w-full h-full justify-center items-center absolute bg-linear-to-t from-[#0A0D14] via-[#0A0D14]/50 to-transparent inset-0 p-1 rounded-b-[20px]">

                            <h1 className="lg:text-[60px] md:text-[50px] text-[36px] text-center leading-tight font-sync font-black uppercase tracking-widest text-transparent bg-clip-text bg-linear-to-b from-white via-slate-200 to-slate-500 drop-shadow-xl cardHeadingTxt">Contact US</h1>

                        </div>

                    </div>

                    {/* hero section video */}

                    {/* contact detail section */}

                    <div className="flex flex-col justify-center items-center w-full p-6 lg:py-24 py-12">
                                                
                        <div className="contactBox flex flex-col w-full max-w-150 bg-white/5 backdrop-blur-xl shadow-[0_0_50px_rgba(112,37,106,0.15)] rounded-[24px] overflow-hidden border border-white/10 p-10 lg:p-16 text-center">
                            
                            {/* heading */}

                            <span className="font-sync text-[#c084fc] font-bold tracking-widest text-[12px] uppercase mb-4 block">Reach the Fleet</span>

                            <h2 className="text-white text-4xl lg:text-5xl font-black font-sync tracking-wider leading-[1.1] uppercase mb-8">Let&apos;s Connect</h2>

                            <p className="text-slate-400 text-[15px] font-jakarta leading-relaxed mb-12">

                                Have questions about our fleet or custom integrations? Click below to send us an email directly.

                            </p>

                            {/* heading */}

                            <div className="flex flex-col gap-6 w-full">

                                {/* mail send btn remember add our mail to here */}

                                <Link href="https://mail.google.com/mail/?view=cm&fs=1&to=pasindunethsaraweerasuriya01@gmail.com" target="_blank" className="group flex flex-row items-center justify-center gap-4 w-full bg-[#70256A] hover:bg-[#8C2E85] text-white font-sync font-bold tracking-widest py-5 rounded-[14px] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(112,37,106,0.5)] hover:shadow-[0_0_30px_rgba(157,59,149,0.6)]">

                                    <span>Send An Email</span>

                                </Link>

                                {/* mail send btn remember add our mail to here */}

                                {/* contact detail btn */}

                                <div className="mt-8 text-slate-500 font-jakarta text-sm">

                                    Or call us: <span className="text-white font-bold">+94 77 123 4560</span>

                                </div>

                                {/* contact detail btn */}

                            </div>

                        </div>

                    </div>

                    {/* contact detail section */}

                </div>

                {/* second container */}

            </div>

            {/* main container */}

        </>

    );
};

export default ContactUs;