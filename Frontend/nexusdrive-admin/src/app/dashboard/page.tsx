"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ManageVehicle, vehicleResponseData } from "@/api/AddVehicleManageService/VehicleAddService";

const DashboardHomePage = () => {    

    const router = useRouter(); // Initialize router node reference for safe redirects

    //for load all vehicle count

    const {loadVehicles} = ManageVehicle();

    //for load all vehicle count

    //use states

    const [metric, setMetric] = useState({

        totalInventory:0,
        availableCount:0

    });

    const [isBackendOnline, setIsBackendOnline] = useState(false);

    //use states

    useEffect(() => {

        //get the vehicle count data

        loadVehicles((vehicleList:vehicleResponseData[]) => {

            if(vehicleList && vehicleList.length >= 0){

                //get the total count

                const totalVehicleCount = vehicleList.length;

                //get the available vehicles

                const vehicleAvailableCount = vehicleList.filter((vehicle) =>vehicle.status && vehicle.status.toLowerCase() === "in stock").length;

                setMetric({

                    totalInventory:totalVehicleCount,
                    availableCount:vehicleAvailableCount,

                })

                //get the available vehicles

                //set the backend online

                setIsBackendOnline(true);

                //set the backend online

            }else{

                setIsBackendOnline(false); //if anything happend

            }

        });

        //get the vehicle count data

    }, []);   

    return (

        <>

            {/* main container */}

            <div className="flex flex-col gap-6 w-full animate-fade-in">

                {/* page header */}

                <div className="flex flex-col gap-1">

                    <h1 className="text-2xl font-bold font-sync tracking-wider text-slate-800 uppercase">System Overview</h1>

                    <p className="text-slate-500 text-sm">Real-time metrics and central central control indicators.</p>

                </div>

                {/* page header */}

                {/* materic card grid section */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">

                    {/* materic card 1 */}

                    <div className="bg-white border border-slate-200 p-6 rounded-[12px] flex flex-col w-full justify-center items-center gap-2 shadow-xs">

                        <span className="text-xs font-sync text-slate-400 uppercase tracking-wider">Active Inventory</span>
                        
                        <span className="text-3xl font-bold text-slate-800 font-sync">{metric.totalInventory}</span>

                        <span className="text-xs text-slate-500">{metric.availableCount}&nbsp;Vehicles listed live</span>

                    </div>

                    {/* materic card 1 */}
                    
                    {/* materic card 2 */}

                    <div className="bg-white border border-slate-200 p-6 rounded-[12px] w-full justify-center items-center flex flex-col gap-2 shadow-xs">

                        <span className="text-xs font-sync text-slate-400 uppercase tracking-wider">Backend Status</span>

                        <span className={`text-3xl font-bold font-sync transition-colors duration-300 ${isBackendOnline ? "text-emerald-600" : "text-rose-500 animate-pulse"}`}>

                            {isBackendOnline ? "100%" : "OFFLINE"}

                        </span>

                        <span className={`text-xs px-2 py-0.5 rounded-[4px] self-center font-medium mt-1 transition-all duration-300 ${isBackendOnline ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50 animate-pulse"}`}>

                            {isBackendOnline ? "Spring Boot Active" : "Core Engine Disconnected"}
                            
                        </span>

                    </div>

                    {/* materic card 2 */}

                </div>

                {/* materic card grid section */}

                {/* materic show section */}

                <div className="w-full bg-white border border-slate-200 rounded-[12px] p-8 min-h-[300px] shadow-xs flex flex-col justify-center items-center">

                    {/* Inner Content Grid Block */}
                    <div className="flex flex-col items-center gap-6 max-w-xl w-full">
                        
                        <div className="text-center flex flex-col items-center">

                            {/* Animated Pulse Status Dot */}

                            <div className={`flex items-center gap-2 px-3 py-1  border border-emerald-100 ${isBackendOnline ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100 animate-pulse"} rounded-full mb-3 animate-pulse`}>

                                <span className={`w-1.5 h-1.5 rounded-full ${isBackendOnline ? "bg-emerald-500" : "bg-rose-500 animate-pulse"}`} />

                                <span className={`text-[10px] font-sync font-bold uppercase tracking-wider ${isBackendOnline ? "text-emerald-600" : "text-rose-500 animate-pulse"}`}>{isBackendOnline? "Gateway Matrix Online":"Gateway Matrix Offline"}</span>

                            </div>

                            <h3 className="text-base font-bold text-slate-700 font-sync tracking-wide uppercase">Core Control Operational</h3>

                            <p className="text-slate-400 text-sm mt-1 max-w-md font-jakarta leading-relaxed">Central identity and vehicle registries synchronized. Select administrative pipelines below to initiate fleet configuration sequences.</p>

                        </div>

                        {/* Quick Action Navigation Grid Terminal */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
                            
                            {/* Action Item 1 */}
                            <button type="button" onClick={() => router.push("/dashboard/add-vehicle")}className="p-5 border border-slate-100 hover:border-indigo-200 rounded-[8px] bg-slate-50/40 hover:bg-indigo-50/30 flex flex-col items-center text-center gap-2 transition-all duration-200 active:scale-[0.99] cursor-pointer group shadow-2xs">

                                <span className="text-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-200">🏎️</span>

                                <div className="flex flex-col gap-0.5">

                                    <span className="text-xs font-sync font-bold text-slate-700 uppercase tracking-wider group-hover:text-indigo-600 transition-colors">Deploy Fresh Fleet</span>

                                    <span className="text-[10px] text-slate-400 font-jakarta">Add new vehicles to inventory</span>

                                </div>

                            </button>

                            {/* Action Item 2 */}

                            <button type="button" onClick={() => router.push("/dashboard/manage-categories")}className="p-5 border border-slate-100 hover:border-indigo-200 rounded-[8px] bg-slate-50/40 hover:bg-indigo-50/30 flex flex-col items-center text-center gap-2 transition-all duration-200 active:scale-[0.99] cursor-pointer group shadow-2xs">

                                <span className="text-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">🗂️</span>

                                <div className="flex flex-col gap-0.5">

                                    <span className="text-xs font-sync font-bold text-slate-700 uppercase tracking-wider group-hover:text-indigo-600 transition-colors">Manage Categories</span>

                                    <span className="text-[10px] text-slate-400 font-jakarta">Configure cluster classifications</span>

                                </div>

                            </button>

                        </div>

                    </div>

                </div>

                {/* materic show section */}

            </div>

            {/* main container */}

        </>

    );

};

export default DashboardHomePage;