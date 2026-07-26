"use client";

import React, { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

const SingleVehicleView = () => {

    //params 

    const searchParams = useSearchParams();

    //params

    //use states and refs

    const imageContainerRef = useRef<HTMLDivElement>(null);
    
    const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center" });

    const [vehicle, setVehicle] = useState(() => {

        return {

            vehicleName: searchParams.get("vehicleName") || "",
            vehicleBrand: searchParams.get("vehicleBrand") || "",
            vehicleModel: searchParams.get("vehicleModel") || "",
            vehicleBuildYear: searchParams.get("vehicleBuildYear") || "",
            vehicleCapacity: searchParams.get("vehicleCapacity") || "",
            vehiclePrice: searchParams.get("vehiclePrice") || "",
            vehicleDesc: searchParams.get("vehicleDesc") || "",
            vehiclesQuantity: searchParams.get("vehiclesQuantity") || "",
            vehicleAvailablity: searchParams.get("vehicleAvailablity") || "",
            vehicleCategory: searchParams.get("vehicleCategory") || "",
            vehicleImage: searchParams.get("vehicleImage") || "",

        }

    });

    //use states and refs

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {

        if (!imageContainerRef.current){
            
            return;

        }

        const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();

        const x = ((e.clientX - left) / width) * 100;

        const y = ((e.clientY - top) / height) * 100;

        setZoomStyle({ transformOrigin: `${x}% ${y}%` });

    };

    const handleMouseLeave = () => {

        setZoomStyle({ transformOrigin: "center" });

    };

    if (!vehicle) {

        return <div className="flex justify-center items-center h-screen bg-[#0A0D14] text-[#c084fc] font-sync font-bold tracking-widest uppercase animate-pulse">Initializing System...</div>

    };

    return (

        <>

            {/* main container */}

            <div className="min-h-screen bg-[#0A0D14] text-white pt-32 pb-20 px-6 lg:px-20 font-jakarta relative overflow-hidden">

                {/* Decorative ambient glows */}

                <div className="absolute top-1/4 left-0 w-125 h-125 bg-[#70256A]/5 rounded-full blur-[150px] pointer-events-none -z-10" />

                <div className="absolute bottom-0 right-0 w-150 h-150 bg-[#70256A]/5 rounded-full blur-[150px] pointer-events-none -z-10" />

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-[1600px] mx-auto relative z-10">

                    {/* left side img */}

                    <div ref={imageContainerRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="rounded-[32px] overflow-hidden bg-[#12141D] relative aspect-4/3 lg:aspect-[1.2] w-full group cursor-zoom-in">

                        <Image src={`/uploads/images/vehicles/${vehicle.vehicleImage}`} alt={vehicle.vehicleName} fill={true} style={zoomStyle} className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.6] filter brightness-[0.95] group-hover:brightness-100 z-10" />

                        <div className="absolute inset-0 bg-linear-to-t from-[#0A0D14] via-transparent to-transparent opacity-60 pointer-events-none z-20 transition-opacity duration-300 group-hover:opacity-20" />

                    </div>

                    {/* left side img */}

                    {/* detailm pannel */}

                    <div className="flex flex-col justify-center">

                        {/* badge */}

                        <div className="inline-block px-4 py-1.5 bg-[#161324] rounded-full text-[10px] font-bold text-[#c084fc] uppercase tracking-widest mb-6 w-max">

                            {vehicle.vehicleCategory} | {vehicle.vehicleAvailablity}

                        </div>

                        {/* badge */}

                        {/* heading */}

                        <h1 className="text-5xl lg:text-[72px] font-black font-sync uppercase tracking-tighter mb-6 leading-[1.05] text-white">

                            {vehicle.vehicleName}

                        </h1>

                        {/* heading */}

                        {/* description */}

                        <p className="text-slate-400 text-[15px] lg:text-[16px] leading-relaxed mb-8 max-w-xl font-medium">

                            {vehicle.vehicleDesc}

                        </p>

                        {/* description */}

                        {/* vehicle details */}

                        <div className="grid grid-cols-2 gap-4 mb-10">

                            <div className="bg-[#12141D] rounded-[20px] p-5 border border-[#70256A]/20 shadow-[0_0_15px_rgba(112,37,106,0.15)] hover:shadow-[0_0_25px_rgba(192,132,252,0.3)] hover:border-[#c084fc]/40 transition-all duration-300">

                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Brand</p>

                                <p className="text-[18px] font-sync font-bold text-white">{vehicle.vehicleBrand}</p>

                            </div>

                            <div className="bg-[#12141D] rounded-[20px] p-5 border border-[#70256A]/20 shadow-[0_0_15px_rgba(112,37,106,0.15)] hover:shadow-[0_0_25px_rgba(192,132,252,0.3)] hover:border-[#c084fc]/40 transition-all duration-300">

                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Model</p>

                                <p className="text-[18px] font-sync font-bold text-white truncate">{vehicle.vehicleModel}</p>

                                </div>

                            <div className="bg-[#12141D] rounded-[20px] p-5 border border-[#70256A]/20 shadow-[0_0_15px_rgba(112,37,106,0.15)] hover:shadow-[0_0_25px_rgba(192,132,252,0.3)] hover:border-[#c084fc]/40 transition-all duration-300">

                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Year</p>

                                <p className="text-[18px] font-sync font-bold text-white">{vehicle.vehicleBuildYear}</p>

                            </div>

                            <div className="bg-[#12141D] rounded-[20px] p-5 border border-[#70256A]/20 shadow-[0_0_15px_rgba(112,37,106,0.15)] hover:shadow-[0_0_25px_rgba(192,132,252,0.3)] hover:border-[#c084fc]/40 transition-all duration-300">

                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Capacity</p>

                                <p className="text-[18px] font-sync font-bold text-white">{vehicle.vehicleCapacity}</p>

                            </div>

                        </div>

                        {/* vehicle details */}

                        {/* price section */}

                        <div className="flex pt-7 border-t flex-row border-white/10 justify-center w-full">

                            <div className="flex flex-col gap-1 w-full">

                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">Market Value</span>

                                <span className="text-xl lg:text-[25px] font-sync font-bold text-[#c084fc]">LKR:&nbsp;{vehicle.vehiclePrice}</span>

                            </div>

                        </div>

                        {/* price section */}

                    </div>

                    {/* detailm pannel */}

                </div>

            </div>

            {/* main container */}

        </>

    );

}

export default SingleVehicleView;