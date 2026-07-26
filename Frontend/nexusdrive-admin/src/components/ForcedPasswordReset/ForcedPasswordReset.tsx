"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap"; // Note: standard input triggers clean wrap
import ManageAdminService, { AdminDataLoad } from "@/api/AdminLoginService/ManageAdminService";
import { toast } from "sonner";
import ManageFOrcedPasswordResetService from "@/api/AdminLoginService/ManageForcedPasswordResetService";

//Explicitly declaring the success callback contract for TypeScript compilers

interface ForcedPasswordResetProps {

    onSuccess?: () => void;

}

const ForcedPasswordReset: React.FC<ForcedPasswordResetProps> = ({ onSuccess }) => {

    const router = useRouter();

    const container = useRef(null);


    // state management for inputs

    const [adminData, setAdminData] = useState({

        id: "",
        email: "",
        confirmPassword: "",
        newPassword: "",

    });

    // state management for inputs


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        setAdminData({ ...adminData, [e.target.name]: e.target.value });

    };

    const handleSubmit = (e: React.FormEvent) => {

        console.log("Initializing Master Key Mutation across security registers:", adminData);

    };

    // gsapAnimation

    useGSAP(() => {

        // entrance animation

        gsap.from(".form-card", {

            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out"

        });

        // input fields

        const inputs = document.querySelectorAll(".form-input-node");

        inputs.forEach((input) => {

            input.addEventListener("focus", () => {

                gsap.to(input, { borderColor: "#6D5EF0", scale: 1.01, duration: 0.2 });

            });

            input.addEventListener("blur", () => {

                gsap.to(input, { borderColor: "#E2E8F0", scale: 1, duration: 0.2 });

            });

        });

        // input fields

    }, { scope: container });

    // for gsap

    //for load data realtime

    //Integrating your custom enforcement reset axios transaction hook node
    const { passwordForcedResetService } = ManageFOrcedPasswordResetService();

    const { loadAdminDataService } = ManageAdminService();

    const [dbAdminData, setDbAdminData] = useState<AdminDataLoad[]>([]);

    const getLiveAdminData = () => {

        loadAdminDataService((fetchAdminData) => {

            setDbAdminData(fetchAdminData || []);

            if (fetchAdminData && fetchAdminData.length > 0) {

                setAdminData(prev => ({ ...prev, id: fetchAdminData[0].id?.toString() || "", email: fetchAdminData[0].adminEmailAddress || "" }));

            };

        });

    };

    useEffect(() => {

        getLiveAdminData();

    }, []);

    //for load data realtime

    //for handle password mutation trigger loop
    const handleForcedKeyMutation = () => {                
        
        passwordForcedResetService(

            {

                adminEmailAddress: adminData.email,

                newPassword: adminData.newPassword,

                confirmPassword: adminData.confirmPassword
            },

            () => {

                
                if(onSuccess) {

                    onSuccess();

                    document.cookie = "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                
                    getLiveAdminData();

                    router.push("/");

                }

            }

        );
        
    };
    //for handle password mutation trigger loop

    return (

        <>

            {/* main container */}

            <div ref={container} className="flex flex-col justify-center items-center min-h-[75vh] w-full p-4">

                {/* admin content container */}

                <div className="w-full max-w-md mx-auto">

                    {/* detail form */}

                    <form onSubmit={handleSubmit} className="flex flex-col items-start gap-6 form-card bg-white border border-slate-200 rounded-[12px] shadow-md p-6 md:p-8 w-full">

                        {/* heading and descriptors */}

                        <div className="flex flex-col gap-2 w-full border-b border-slate-100 pb-4">

                            <h1 className="text-xl font-bold font-sync tracking-wider text-slate-800 uppercase">Credentials Enforcement Loop</h1>

                            <p className="text-[11px] text-slate-500 font-jakarta font-medium leading-relaxed">Temporary authentication token detected. You are required to configure permanent security keys before access to core systems can be authorized.</p>

                        </div>

                        {/* heading and descriptors */}

                        {/* content */}

                        <div className="flex flex-col justify-between gap-5 w-full">

                            {/* email address input */}

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Admin Loged Email Address</label>

                                <input type="email" name="email" value={adminData.email} onChange={handleChange} placeholder="Admin email address" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" readOnly required />

                            </div>

                            {/* email address password input */}

                            {/* secure fresh password input */}

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">New Permanent Password</label>

                                <input type="password" name="newPassword" value={adminData.newPassword} onChange={handleChange} placeholder="Enter your secure new password" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />

                            </div>

                            {/* secure fresh password input */}

                            {/* confirm password match input */}

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Confirm Permanent Password</label>

                                <input type="password" name="confirmPassword" value={adminData.confirmPassword} onChange={handleChange} placeholder="Repeat your secure new password" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />

                            </div>

                            {/* confirm password match input */}

                            {/* submit button */}

                            <button type="button" onClick={handleForcedKeyMutation} className="mt-2 w-full bg-slate-900 hover:bg-slate-800 text-white font-sync font-bold text-xs px-6 py-3.5 rounded-[6px] transition-all active:scale-[0.99] leading-6 cursor-pointer tracking-wider shadow-sm"> Initialize Master Key Mutation </button>

                            {/* submit button */}

                        </div>

                        {/* content */}

                    </form>

                    {/* detail form */}

                </div>

                {/* admin content container */}

            </div>

            {/* main container */}

        </>

    )

}

export default ForcedPasswordReset;