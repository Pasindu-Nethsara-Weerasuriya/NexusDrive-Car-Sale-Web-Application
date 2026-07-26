"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

const AboutUs = () => {
    const container = useRef(null);

    // Car Sale / Luxury Dealership metrics

    const companyStats = [

        { value: "50+", label: "Premium Fleet", color: "#c084fc" },
        { value: "3K+", label: "Elite Deliveries", color: "#c084fc" },
        { value: "100%", label: "Real-time Inventory", color: "#c084fc" },
        { value: "24/7", label: "VIP Client Care", color: "#c084fc" }

    ];

    if (typeof window !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);

    }

    useGSAP(() => {

        // Hero heading animation

        const headingText = document.querySelector(".cardHeadingTxt");

        gsap.from(headingText, {

            opacity: 0,
            y: -30,
            duration: 1.5,
            delay: 0.5,
            ease: "power3.out"

        });

        // About container animation using ScrollTrigger

        const aboutSection = document.querySelector(".aboutSectionBox");

        if (aboutSection) {

            gsap.from(aboutSection, {

                opacity: 0,
                y: 50,
                duration: 1.2,
                scrollTrigger: {

                    trigger: aboutSection,
                    start: "top 80%",
                    toggleActions: "play none none reverse",

                },

            });

        };

        // Stats grid stagger animation

        const statNodes = document.querySelectorAll(".statNode");

        if (statNodes.length > 0) {

            gsap.fromTo(statNodes, {opacity:0},

                {

                    opacity: 1,
                    scale: 0.9,
                    duration: 1,
                    stagger: 0.15,
                    scrollTrigger: {

                        trigger: ".statsGrid",
                        start: "top 85%",
                        toggleActions: "play none none reverse",

                    },

                }
            );

        };

    }, { scope: container });

    return (

        <>

            {/* main container */}

            <div ref={container} className="flex flex-col w-full pt-16 justify-center items-center bg-[#0A0D14] text-white font-jakarta relative overflow-hidden">

                {/* Decorative ambient glows */}
                <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#70256A]/5 rounded-full blur-[150px] pointer-events-none -z-10" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#70256A]/5 rounded-full blur-[150px] pointer-events-none -z-10" />

                {/* sub container */}

                <div className="flex flex-col w-full z-10">

                    {/* video container */}

                    <div className="flex flex-row items-center justify-center lg:h-[65vh] h-[50vh] relative w-full border-b border-white/5">

                        <video src="/video/aboutHeroSectionVideo.mp4" autoPlay={true} loop={true} muted={true} playsInline={true} className="h-full w-full object-cover rounded-b-[20px] filter brightness-[0.7]"></video>

                        {/* overlay */}

                        <div className="flex flex-row w-full h-full justify-center items-center absolute bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/50 to-transparent inset-0 p-1 rounded-b-[20px]">

                            <h1 className="lg:text-[60px] text-[40px] text-center font-sync font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-xl cardHeadingTxt">

                                Our Legacy

                            </h1>

                        </div>

                        {/* overlay */}

                    </div>

                    {/* video container */}

                    {/* About details layout wrap */}

                    <div className="flex flex-col justify-center items-center w-full p-6 lg:py-24 py-12">

                        {/* content section box split */}

                        <div className="aboutSectionBox flex lg:flex-row flex-col w-full max-w-6xl bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(112,37,106,0.15)] rounded-[24px] overflow-hidden border border-white/10 relative">

                            {/* LEFT PANEL: Graphic & Brand Architectural Tag */}

                            <div className="flex lg:flex-col md:flex-row flex-col lg:w-5/12 w-full bg-[#12141D] p-8 lg:p-12 md:p-10 justify-between items-center lg:items-start relative min-h-[320px] gap-6 md:gap-8 lg:border-r border-white/5">

                                <div className="flex flex-col gap-4 z-10 md:w-1/2 lg:w-full">

                                    {/* panel heading small */}

                                    <span className="font-sync text-[#c084fc] font-bold tracking-widest text-[11px] uppercase">

                                        Ecosystem Vision

                                    </span>

                                    {/* panel heading small */}

                                    {/* panel heading lg */}

                                    <h2 className="text-white lg:text-4xl md:text-3xl text-3xl font-black font-sync tracking-wider leading-tight uppercase">

                                        Driven By <br className="hidden lg:inline" />Engineering <br className="hidden lg:inline" />Perfection.

                                    </h2>

                                    {/* panel heading lg */}

                                </div>

                                {/* panel img */}

                                <div className="w-full md:w-1/2 lg:w-full h-40 relative rounded-[16px] overflow-hidden opacity-90 border border-white/10 my-0 lg:my-4 shadow-lg">

                                    <Image src="/images/toyotaLc250.jpg" fill={true} alt="Luxury legacy fleet vehicle showcase" className="object-cover filter brightness-[0.85]" />

                                </div>

                                {/* panel img */}

                                {/* panel label */}

                                <div className="text-[10px] font-sync font-bold text-slate-500 tracking-widest uppercase z-10 absolute bottom-3 left-8 lg:static md:bottom-4 md:left-10">

                                    Life System Incorporated

                                </div>

                            </div>

                            {/* LEFT PANEL: Graphic & Brand Architectural Tag */}

                            {/* RIGHT PANEL: Clean Typography Narrative */}

                            <div className="flex flex-col lg:w-7/12 w-full p-8 lg:p-14 md:p-10 justify-center gap-6">

                                <span className="text-[#c084fc] font-bold tracking-widest text-lg font-sync uppercase">

                                    Redefining Luxury Dealerships, Beyond Transactions.

                                </span>

                                <p className="text-slate-300 text-[15px] tracking-wider leading-relaxed font-jakarta text-justify">

                                    At Nexus Drive, we believe that acquiring a luxury vehicle shouldn&lsquo;t just be a purchase—it should be an elite, unforgettable experience. Founded under the architectural vision of Life System Incorporated, Nexus Drive was born out of a pure passion for premium automotive engineering, high-end technology, and uncompromising luxury.

                                </p>

                                <p className="text-slate-400 text-[15px] tracking-wider leading-relaxed font-jakarta text-justify">

                                    At Nexus Drive, our mission has been to decentralize the traditional car dealership model and establish Sri Lanka&lsquo;s premier luxury automobile inventory. Whether it is the silent sophistication of our Electric Sedans, the dominant presence of our Luxury SUVs, or the raw track-bred adrenaline of our Hyper Hypercars, every single masterpiece in our showroom is curated, certified, and delivered to absolute perfection.

                                </p>
                            </div>

                        </div>

                        {/* content section box split */}

                        {/* CORE VALUES / STATS METRICS GRID SECTION */}

                        <div className="statsGrid grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 w-full max-w-6xl gap-6 mt-12">

                            {companyStats.map((stat, i) => (

                                <div key={i} className="statNode flex flex-col justify-center items-center bg-white/5 border border-white/10 p-8 rounded-[20px] backdrop-blur-md shadow-[0_0_15px_rgba(112,37,106,0.15)] hover:border-[#c084fc]/40 hover:shadow-[0_0_25px_rgba(192,132,252,0.3)] transition-all duration-300 text-center">

                                    <span className="text-4xl font-black font-sync tracking-wider mb-2" style={{ color: stat.color }}>

                                        {stat.value}

                                    </span>

                                    <span className="text-slate-400 font-sync font-bold text-[10px] uppercase tracking-[0.2em]">

                                        {stat.label}

                                    </span>

                                </div>

                            ))}

                        </div>

                        {/* CORE VALUES / STATS METRICS GRID SECTION */}

                    </div>

                    {/* contact section box */}

                </div>

                {/* sub container */}

            </div>

            {/* main container */}

        </>

    );

};

export default AboutUs;