"use client";

import { LoadCustomerFeedback, ManageCustomerFeedback } from "@/api/CustomerFeedback/ManageCustomerFeedback";
import { ManageVehicle, vehicleResponseData } from "@/api/VehicleService/VehicleService";
import { validateCustomerFeedback, validateCustomerName } from "@/util/UserValidations";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function Home() {

  gsap.registerPlugin(ScrollTrigger);

  const containerRef = useRef(null);

  //for load all vehicle count

  const { loadVehicles } = ManageVehicle();

  //for load all vehicle count

  //use state

  const [clientReview, setClientReview] = useState({

    clientName: "",
    clientFeedbackText: ""

  });

  const [metric, setMetric] = useState({

    totalInventory: 0,
    availableCount: 0

  });

  const [dbCustomerFeedback, setDbCustomerFeedback] = useState<LoadCustomerFeedback[]>([]);

  //use state

  //for video array

  const smVideos = [

    { src: "/video/smVideo1.mp4", lhref: "/", isrc: "/icon/right_arrow_icon.svg", hname: "More" },
    { src: "/video/smVideo2.mp4", lhref: "/", isrc: "/icon/right_arrow_icon.svg", hname: "More" },
    { src: "/video/smVideo3.mp4", lhref: "/", isrc: "/icon/right_arrow_icon.svg", hname: "More" },

  ];

  //for video array

  // gsap animaion

  useGSAP(() => {

    //for the heding text

    const headingText = document.querySelector(".nexusDriveTextHeading");
    const headerSubHeading = document.querySelector(".nexusDriveSubHeading");
    const headerMoreBtn = document.querySelector(".HeadingMoreBtnContainer");

    gsap.from([headingText, headerSubHeading, headerMoreBtn], {

      opacity: 0,
      y: 50,
      skewY: 3,
      duration: 1.8,
      delay: 1.2,
      ease: "power4.out",
      stagger: 0.25

    });

    //for the heding text

    //for the Morebtn

    if (headerMoreBtn != null) {

      const headerMArrowImg = document.querySelector(".moreBtnArrowImg"); ///if action not null get the image

      headerMoreBtn.addEventListener("mouseenter", () => {

        gsap.to(headerMoreBtn, {

          scale: 1.05,
          backgroundColor: "#70256A", // Elegant brand purple shift
          borderColor: "#A781A2",
          boxShadow: "0px 12px 40px rgba(112, 37, 106, 0.5)", // Brand purple glow
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",

        });

        if (headerMArrowImg) {

          gsap.to(headerMArrowImg, {

            x: 6,
            duration: 0.3,
            ease: "power2.out",

          });

        };

      });

      headerMoreBtn.addEventListener("mouseleave", () => {

        gsap.to(headerMoreBtn, {

          scale: 1,
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          borderColor: "rgba(255, 255, 255, 0.15)",
          boxShadow: "0px 0px 0px rgba(0, 0, 0, 0)",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",

        });

        if (headerMArrowImg) {

          gsap.to(headerMArrowImg, {

            x: 0,
            duration: 0.3,
            ease: "power2.in",

          });

        };

      });

    };

    //for the Morebtn

    // small video container

    const smallVideoCards = document.querySelectorAll(".smVideoCard");

    // ⚡ INTERACTIVE CASCADE: Removed static frames to implement an ultra-fluid kinetic vector flow
    gsap.fromTo(smallVideoCards,

      { opacity: 0, y: 40, skewY: 2 },

      {
        opacity: 1,
        y: 0,
        skewY: 0,
        duration: 1.4,
        ease: "power4.out",

        scrollTrigger: {

          trigger: ".smVideoSection",
          start: "top 85%",
          toggleActions: "play none none reverse",
          markers: false,

        },
        stagger: 0.2

      }

    );

    // small video container

  }, { scope: containerRef });

  //feedback card marque

  useEffect(() => {

    if (dbCustomerFeedback.length > 0) {

      const initFeedbackAnimation = () => {

        const feedBackCardSlider = document.querySelectorAll(".feedBackSliderContainer > div");

        gsap.killTweensOf(".feedBackSliderContainer > div");

        gsap.set(feedBackCardSlider, { opacity: 1 });

        gsap.to(feedBackCardSlider, {

          xPercent: -100 * (feedBackCardSlider.length / 2),

          ease: "none",

          duration: 20,

          repeat: -1,

          modifiers: {

            xPercent: gsap.utils.unitize(x => parseFloat(x) % 100),

          },

        });

      }

      setTimeout(initFeedbackAnimation, 500);

    }

  }, [dbCustomerFeedback]);

  //feedback card marque

  // gsap animaion

  const handleInlineReviewSubmit = (e: React.FormEvent) => {

    setClientReview({ clientName: "", clientFeedbackText: "" });

  };

  //for add client reviews

  const manageClientFeedbackService = ManageCustomerFeedback();

  const addNewCustomerFeedback = manageClientFeedbackService.addCustomerFeedbackService;

  //for add review

  const handleAddCustomerFeedback = () => {

    const CustomerFeedbackNameError = validateCustomerName(clientReview.clientName);

    const CustomerFeedbackTextError = validateCustomerFeedback(clientReview.clientFeedbackText);

    //validation

    if (CustomerFeedbackNameError) {

      toast.warning(CustomerFeedbackNameError);

      return;

    }

    if (CustomerFeedbackTextError) {

      toast.warning(CustomerFeedbackTextError);

      return;

    }

    //validation

    addNewCustomerFeedback(

      {

        customerName: clientReview.clientName,
        customerFeedback: clientReview.clientFeedbackText,

      },

      () => {

        setDbCustomerFeedback(prev => [

          ...prev,

          {

            id: Date.now(), //temp id
            customerFeedbackName: clientReview.clientName,
            customerFeedback: clientReview.clientFeedbackText

          }

        ]);

        setClientReview({

          clientName: "",
          clientFeedbackText: "",

        })

      }

    );

  };

  //for add review

  //for add client reviews

  //load reviews

  const loadCustomerFeedbackDataService = manageClientFeedbackService.loadCustomerFeedbackService;

  const getLiveCustomerFeedback = () => {

    loadCustomerFeedbackDataService((customerFeedback) => {

      setDbCustomerFeedback(customerFeedback);

    });

  };

  //load reviews

  //for load vehicle metric and reviews

  useEffect(() => {

    //get the vehicle count data

    loadVehicles((vehicleList: vehicleResponseData[]) => {

      if (vehicleList && vehicleList.length >= 0) {

        //get the total count

        const totalVehicleCount = vehicleList.length;

        //get the available vehicles

        const vehicleAvailableCount = vehicleList.filter((vehicle) => vehicle.status && vehicle.status.toLowerCase() === "in stock").length;

        setMetric({

          totalInventory: totalVehicleCount,
          availableCount: vehicleAvailableCount,

        })

        //get the available vehicles

      }

    });

    //get the vehicle count data

    //load live feedback

    getLiveCustomerFeedback();

    //load live feedback

  }, []);

  //for load vehicle metric adn reviews

  return (

    <>

      {/* main container */}

      <div ref={containerRef} className="flex flex-col justify-center items-center pt-16 bg-[#090C15] text-slate-100 selection:bg-[#70256A]/30 overflow-hidden font-jakarta">

        {/* second container */}

        <div className="flex flex-col w-full">

          {/* video container */}

          <div className="w-full lg:h-[92vh] md:h-[85vh] h-auto flex flex-col lg:flex-row max-w-350 mx-auto lg:px-20 md:px-12 px-6 py-6 gap-6 relative">

            {/* Left Glassmorphic Fleet Terminal Navigation Console (w-1/4) */}
            <div className="w-full lg:w-[32%] flex flex-col justify-between items-start bg-linear-to-b from-white/3 to-white/1 border border-white/6 rounded-[28px] p-8 backdrop-blur-3xl shadow-2xl relative overflow-hidden z-20">

              <div className="absolute top-0 right-0 w-32 h-32 bg-[#70256A]/5 rounded-full blur-xl pointer-events-none" />

              <div className="flex flex-col items-start w-full">

                <div className="inline-flex items-center gap-2 px-3 py-1 bg-linear-to-r from-[#70256A]/10 to-[#A781A2]/5 border border-[#70256A]/30 rounded-full mb-6 shadow-sm">

                  <span className="w-1.5 h-1.5 rounded-full bg-[#A781A2] animate-pulse shadow-[0_0_8px_#A781A2]" />

                  <span className="text-[9px] font-sync font-bold text-[#A781A2] uppercase tracking-widest">Nexus Showroom</span>

                </div>

                <h1 className="lg:text-[54px] md:text-[44px] text-[36px] font-black font-sync uppercase leading-tight tracking-tight nexusDriveTextHeading bg-clip-text text-transparent bg-linear-to-b from-white via-slate-200 to-slate-500 filter drop-shadow-md">

                  Nexus<br />Drive

                </h1>

                <div className="mt-4 overflow-hidden">

                  <p className="text-[10px] font-bold font-sync uppercase text-[#A781A2] tracking-[0.6em] nexusDriveSubHeading">

                    Driven By Innovation

                  </p>

                </div>

                <p className="text-xs text-slate-400 font-medium mt-6 leading-relaxed">

                  Unlock access to the definitive ecosystem of bespoke, high-performance supercar inventory deployment.

                </p>

              </div>

              {/* Advanced Interactive Metrics Cluster */}

              <div className="w-full grid grid-cols-2 gap-4 mt-8 p-6 border-t border-white/4">

                <div className="flex flex-col">

                  <span className="text-[10px] font-sync font-bold text-slate-500 uppercase tracking-wider">Top Velocity</span>

                  <span className="text-sm font-sync font-bold text-white mt-1">350 KM/H</span>

                </div>

                <div className="flex flex-col">

                  <span className="text-[10px] font-sync font-bold text-slate-500 uppercase tracking-wider">Active Fleet</span>

                  <span className="text-sm font-sync font-bold text-[#A781A2] mt-1">{metric.availableCount} UNITS</span>

                </div>

              </div>

              <Link href="vehicles" className="flex flex-row bg-white/5 mt-10 w-full rounded-xl h-12 items-center justify-center cursor-pointer font-bold tracking-widest text-white font-sync shadow-lg HeadingMoreBtnContainer border border-white/10 backdrop-blur-md active:scale-[0.98] group">

                LAUNCH TERMINAL&nbsp;

                <Image src="/icon/right_arrow_icon.svg" width={16} height={16} alt="more button" className="w-4 h-4 invert transition-transform duration-300 group-hover:translate-x-2 moreBtnArrowImg"></Image>

              </Link>

            </div>

            {/* Right Frameless Widescreen Interactive Cinema Showcase Viewport (w-3/4) */}

            <div className="w-full lg:w-[68%] h-[50vh] lg:h-full relative rounded-[28px] overflow-hidden border border-white/4 shadow-2xl z-10 group/hero">

              <video src="/video/heroVideoCarInterior.mp4" autoPlay={true} loop={true} muted={true} playsInline={true} className="w-full h-full object-cover brightness-[0.70] contrast-[1.10] saturate-[1.20] scale-101 filter transition-all duration-1000 ease-out group-hover/hero:scale-[1.03]"></video>

              <div className="absolute inset-0 bg-linear-to-t from-[#090C15]/40 via-transparent to-transparent pointer-events-none" />

              {/* Dynamic Overlay Floating Badge */}
              <div className="absolute bottom-6 right-6 px-4 py-2 bg-slate-950/40 backdrop-blur-xl border border-white/10 rounded-xl text-[9px] font-sync font-bold text-white/80 uppercase tracking-widest pointer-events-none shadow-lg">

                Live Cockpit Stream

              </div>

            </div>

          </div>

          {/* video container */}

          {/* small video section */}

          <div className="flex flex-row justify-center bg-[#090C15] py-32 smVideoSection relative">

            {/* Glowing cosmic energy particles below list matrix */}
            <div className="absolute top-0 left-1/4 w-[750px] h-125 bg-[#70256A]/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[550px] h-[550px] bg-[#A781A2]/3 rounded-full blur-[130px] pointer-events-none" />

            {/* sm video container */}

            <div className="grid lg:grid-cols-3 grid-cols-1 gap-10 w-full max-w-350 mx-auto lg:px-20 md:px-12 px-6 items-center z-10">

              {/* video section */}

              {

                smVideos.map((video, index) => (

                  <div key={index} className="flex flex-col relative w-full h-[70vh] rounded-[24px] overflow-hidden shadow-2xl border border-white/4 bg-slate-950 group smVideoCard transition-all duration-500 hover:border-[#70256A]/40 hover:shadow-[0_25px_60px_rgba(112,37,106,0.15)]">

                    {/* video */}

                    <video src={video.src} autoPlay={true} loop={true} muted={true} playsInline={true} className="object-cover absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700 ease-out filter brightness-[0.88] contrast-[1.06]"></video>

                    {/* video */}

                    {/* Infinite heavy cinematic vignette shading gradient mask */}
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent opacity-95 pointer-events-none transition-all group-hover:opacity-85" />

                    {/* more btn */}

                    <div className="flex w-full h-full absolute justify-center items-end p-8 z-10">

                      <Link href="vehicles" className="flex flex-row px-6 py-3.5 w-full justify-center items-center bg-white/5 hover:bg-white backdrop-blur-md rounded-[14px] cursor-pointer shadow-md transition-all duration-300 group/btn border border-white/10 hover:border-white">

                        <span className="text-white group-hover/btn:text-slate-950 text-xs font-sync font-bold tracking-widest uppercase transition-colors">{video.hname}</span>

                        <Image src={video.isrc} width={16} height={16} alt="More btn arrow" className="w-4 h-4 ml-2 group-hover/btn:translate-x-1.5 group-hover/btn:invert transition-transform duration-200"></Image>

                      </Link>

                    </div>

                    {/* more btn */}

                  </div>

                ))

              }

              {/* video section */}

            </div>

            {/* sm video container */}

          </div>

          {/* small video section */}

          {/* customer feedback section */}

          <div className="flex flex-col py-28 bg-linear-to-b from-[#090C15] via-[#0D111F] to-[#090C15] border-t border-white/3 justify-center items-center overflow-hidden relative">

            {/* title */}

            <div className="flex flex-col w-full justify-center items-center px-6 mb-6 z-10">

              <span className="text-[#A781A2] font-sync font-bold tracking-widest text-[9px] uppercase mb-2">Vouch Registry</span>

              <h2 className="text-white lg:text-[36px] md:text-[28px] text-[24px] text-center tracking-wide font-sync font-bold uppercase">Customer Feedback</h2>

            </div>

            {/* title */}

            <div className="flex flex-row items-center justify-center mt-8 w-full gap-6 feedBackSliderContainer py-6 px-4 overflow-hidden mask-[linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] z-10">

              {/* customer feedback */}

              {

                dbCustomerFeedback.map((cFeedback) => (

                  <div key={cFeedback.id} className="flex flex-col p-8 bg-white/1 border border-white/3 shrink-0 lg:w-97.5 md:w-[350px] w-72.5 items-start rounded-[20px] shadow-2xl hover:bg-white/3 hover:border-[#70256A]/20 transition-all duration-300 backdrop-blur-xl group/card">

                    {/* user and info header */}
                    <div className="flex items-center gap-4 mb-4">

                      {/* user image */}

                      <div className="flex flex-row bg-linear-to-br from-[#70256A]/20 to-transparent border border-[#70256A]/20 lg:w-11 lg:h-11 w-10 h-10 rounded-full justify-center items-center shadow-lg group-hover/card:scale-105 transition-transform duration-300">

                        <Image src="/users/user_icon.svg" width={22} height={22} alt="User feedback icon" className="lg:w-5 lg:h-5 w-4 h-4 opacity-70 invert"></Image>

                      </div>

                      {/* user image */}

                      {/* user name */}

                      <div className="flex flex-col items-start">

                        <span className="text-sm text-slate-200 font-bold tracking-wide font-jakarta group-hover/card:text-white transition-colors">{cFeedback.customerFeedbackName}</span>

                        <span className="text-[9px] text-[#A781A2] font-bold font-sync uppercase tracking-widest mt-0.5">Verified Client Log</span>

                      </div>

                      {/* user name */}

                    </div>

                    {/* user feedback */}

                    <div className="flex flex-row w-full mt-1">

                      <p className="text-slate-400 text-[13px] md:text-[14px] leading-relaxed font-medium font-jakarta italic group-hover/card:text-slate-300 transition-colors">&ldquo;{cFeedback.customerFeedback}&rdquo;</p>

                    </div>

                    {/* user feedback */}

                  </div>

                ))

              }

              {/* customer feedback */}

            </div>

            {/* feedback add section */}
            <div className="w-full max-w-xl mx-auto px-6 mt-24 pt-20 border-t border-white/3 z-10">

              <div className="flex flex-col gap-2 mb-10 text-center sm:text-left">

                <h3 className="font-sync font-bold text-sm text-slate-200 uppercase tracking-wide">Broadcast Experience</h3>

                <p className="text-xs text-slate-400 font-jakarta font-medium">Inject your custom review statement down straight into the central platform ledger registries.</p>

              </div>

              <form onSubmit={handleInlineReviewSubmit} className="flex flex-col gap-5 font-jakarta">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* customerName */}

                  <div className="flex flex-col gap-2">

                    <label className="text-[10px] font-bold text-slate-400 font-sync uppercase tracking-wider">Identity Name</label>

                    <input type="text" value={clientReview.clientName} onChange={(e) => setClientReview({ ...clientReview, clientName: e.target.value })} placeholder="e.g. Sunil Perera" className="px-5 py-3.5 rounded-[12px] border border-white/5 text-sm outline-hidden focus:border-[#70256A]/50 bg-white/1 focus:bg-white/3 transition-all text-slate-200 shadow-inner placeholder:text-slate-700" required />

                  </div>

                  {/* customerName */}

                  {/* registry signature */}

                  <div className="flex flex-col gap-2">

                    <label className="text-[10px] font-bold text-slate-400 font-sync uppercase tracking-wider">Registry Signature</label>

                    <input type="text" placeholder="VERIFIED ACQUISITION" className="px-5 py-3.5 rounded-[12px] border border-white/5 text-xs font-sync font-bold bg-white/1 text-[#A781A2]/50 cursor-not-allowed outline-hidden tracking-widest text-center" disabled />

                  </div>

                  {/* registry signature */}

                </div>

                {/* feedback text */}

                <div className="flex flex-col gap-2">

                  <label className="text-[10px] font-bold text-slate-400 font-sync uppercase tracking-wider">Testimony Transmission Payload</label>

                  <textarea rows={4} value={clientReview.clientFeedbackText} onChange={(e) => setClientReview({ ...clientReview, clientFeedbackText: e.target.value })} placeholder="Transmit your premium vehicle lifecycle feedback metrics natively..." className="px-5 py-3.5 rounded-[12px] border border-white/5 text-sm outline-hidden focus:border-[#70256A]/50 bg-white/1 focus:bg-white/3 transition-all text-slate-200 resize-none leading-relaxed shadow-inner placeholder:text-slate-700" required />

                </div>

                {/* feedback text */}

                <button type="button" onClick={() => handleAddCustomerFeedback()} className="mt-4 w-full sm:w-auto sm:self-start bg-white hover:bg-[#70256A] hover:text-white text-slate-950 font-sync font-bold text-[11px] px-8 py-4 rounded-[12px] tracking-widest uppercase transition-all shadow-md active:scale-[0.98] cursor-pointer">

                  Add Youre Feedback

                </button>

              </form>

            </div>

            {/* feedback add section */}

          </div>

          {/* customer feedback section */}

        </div>

        {/* second container */}

      </div>

      {/* main container */}

    </>

  );

}