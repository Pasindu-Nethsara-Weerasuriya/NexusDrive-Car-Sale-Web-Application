"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap"; // Note: standard input triggers clean wrap
import ManageAdminService, { AdminDataLoad } from "@/api/AdminLoginService/ManageAdminService";

const AdminProfile = () => {

    const router = useRouter();

    const container = useRef(null);

    //ui toggle to switch between standard profile and force password change design

    const [isFirstLogin, setIsFirstLogin] = useState(false);

    // state management for inputs

    const [adminData, setAdminData] = useState({

        id:"",
        email: "",
        currentPassword: "",          
        newPassword: "",

    });

    // state management for inputs

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        setAdminData({ ...adminData, [e.target.name]: e.target.value });

    };

    const handleSubmit = (e: React.FormEvent) => {

        //e.preventDefault();

        console.log("Committing Master Admin Node to Security Context:", adminData);                

    };

    // real-time password strength validation logic mapping loop

    const getPasswordStrength = (password: string) => {
        
        if (!password) return { score: 0, label: "", color: "bg-slate-200" };
        
        let score = 0;

        if (password.length >= 8) score++;

        if (/[A-Z]/.test(password)) score++;

        if (/[a-z]/.test(password)) score++;

        if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;
        
        switch (score) {

            case 1: return { score: 1, label: "Weak Security Core", color: "bg-rose-500" };

            case 2: return { score: 2, label: "Medium Security Core", color: "bg-amber-500" };

            case 3: return { score: 3, label: "Strong Security Core", color: "bg-indigo-500" };

            case 4: return { score: 4, label: "Optimal Security Cluster", color: "bg-emerald-500" };

            default: return { score: 0, label: "", color: "bg-slate-200" };

        }

    };

    const strength = getPasswordStrength(adminData.newPassword);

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

                gsap.to(input, { borderColor: "#4F46E5", scale: 1.01, duration: 0.2 });

            });

            input.addEventListener("blur", () => {

                gsap.to(input, { borderColor: "#E2E8F0", scale: 1, duration: 0.2 });

            });

        });

        // input fields

    }, { scope: container });

    // for gsap

    //for load data realtime
    
    const {loadAdminDataService} = ManageAdminService();

    const [dbAdminData, setDbAdminData] = useState<AdminDataLoad[]>([]);
    
    const getLiveAdminData = () => {

        loadAdminDataService((fetchAdminData) => {

            setDbAdminData(fetchAdminData || []);

            if(fetchAdminData && fetchAdminData.length > 0){

                setAdminData(prev => ({...prev, id:fetchAdminData[0].id?.toString() || "" ,email:fetchAdminData[0].adminEmailAddress || ""}));

            };

        });

    };

    useEffect(() => {

        getLiveAdminData();

    },[]);

    //for load data realtime

    //for update adminData

    const manageAdminService = ManageAdminService();

    const adminUpdateService = manageAdminService.adminUpdateDataService;

    const handleAdminUpdate = (adminId:number) => {
        
        adminUpdateService(

            {

                id:adminId,
                adminEmail:adminData.email,
                admiCurrentPassword:adminData.currentPassword,
                adminNewPassword:adminData.newPassword,

            },

            () => {

                //on success get the data

                getLiveAdminData();

                router.push("/"); //send to login

            }

        )

    }

    //for update adminData

    return (

        <>

            {/* main container */}

            <div ref={container} className="flex flex-col gap-6 w-full p-1 animate-fade-in">

                {/* sub container */}

                {/* button and heading */}

                <div className="flex flex-row justify-between items-center w-full gap-4">

                    <div className="flex flex-col gap-1">

                        <div className="flex flex-row">

                            <h1 className="lg:text-[24px] text-xl font-bold font-sync tracking-wider text-slate-800 uppercase">
                                {!isFirstLogin ? "Admin Profile" : "Credentials Enforcement Loop"}
                            </h1>

                        </div>

                        <div className="flex flex-row">

                            <p className="lg:text-[11px] text-[10px] text-slate-500 font-jakarta font-medium">

                                {!isFirstLogin ? "Manage master administrative credentials and global security boundaries." : "Temporary authentication token detected. You are required to update your security keys before proceeding."}

                            </p>

                        </div>

                    </div>

                    {!isFirstLogin && (

                        <button onClick={() => router.push("/dashboard/inventory")} className="lg:text-xs text-[10px] font-sync font-bold text-indigo-600 hover:text-indigo-800 transition-all cursor-pointer flex items-center gap-1 bg-indigo-50 px-4 py-2.5 rounded-[6px] whitespace-nowrap">
    
                            ← Live Fleet Catalog
    
                        </button>

                    )}                  

                </div>

                {/* button and heading */}

                {/* sub container */}

                {/* admin content container */}

                <div className="w-full max-w-3xl mx-auto p-1">

                    {/* detail form */}

                    <form onSubmit={handleSubmit} className="flex flex-col items-start gap-6 form-card bg-white border border-slate-200 rounded-[12px] shadow-xs p-6 md:p-8 w-full">

                        {/* heading */}

                        <h2 className="text-xs font-sync font-bold text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-100 w-full">

                            {!isFirstLogin ? "Administrative Identity Node" : "Required Key Mutation Specifications"}

                        </h2>

                        {/* heading */}

                        {/* content */}

                        <div className="flex flex-col justify-between gap-5 w-full">

                            {!isFirstLogin ? (

                                <>

                                    {/* admin email */}
        
                                    <div className="flex flex-col gap-1.5">
        
                                        <label className="text-xs font-bold text-slate-600 font-jakarta">Admin Email</label>
        
                                        <input type="email" name="email" value={adminData.email} onChange={handleChange} placeholder="e.g., admin@gmail.com" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" readOnly required />
        
                                    </div>
        
                                    {/* admin email */}
        
                                    {/* admin current password verification */}
        
                                    <div className="flex flex-col gap-1.5">
        
                                        <label className="text-xs font-bold text-slate-600 font-jakarta">Verify Current Password</label>
        
                                        <input type="password" name="currentPassword" value={adminData.currentPassword} onChange={handleChange} placeholder="••••••••" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />
        
                                    </div>
        
                                    {/* admin current password verification */}

                                    {/* admin new password update */}
        
                                    <div className="flex flex-col gap-1.5">
        
                                        <label className="text-xs font-bold text-slate-600 font-jakarta">New Password (Optional)</label>
        
                                        <input type="password" name="newPassword" value={adminData.newPassword} onChange={handleChange} placeholder="Enter new password for reset password" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />
        
                                        {/* Dynamic Password Strength Visual Indicator Grid Bar */}

                                        {adminData.newPassword && (

                                            <div className="flex flex-col gap-1.5 mt-1 transition-all duration-300">

                                                <div className="flex gap-1 w-full max-w-xs">

                                                    {[1, 2, 3, 4].map((index) => (

                                                        <div key={index} className={`h-1 flex-1 rounded-full transition-all duration-300 ${index <= strength.score ? strength.color : "bg-slate-100"}`} />

                                                    ))}

                                                </div>

                                                <span className="text-[10px] font-sync font-bold tracking-wide uppercase text-slate-400 mt-0.5">{strength.label}</span>

                                            </div>

                                        )}

                                        {/* Dynamic Password Strength Visual Indicator Grid Bar */}

                                    </div>
        
                                    {/* admin new password update */}

                                </>

                            ) : (

                                <>

                                    {/* forced change input elements */}

                                    <div className="flex flex-col gap-1.5">

                                        <label className="text-xs font-bold text-rose-600 font-jakarta">New Secure Password</label>

                                        <input type="password" name="password" value={adminData.newPassword} onChange={handleChange} placeholder="Enter your new permanent password" className="px-4 py-2.5 rounded-[6px] border border-rose-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />

                                        {/* Dynamic Password Strength Visual Indicator Grid Bar for Forced Reset Layout variant */}

                                        {adminData.newPassword && (

                                            <div className="flex flex-col gap-1.5 mt-1 transition-all duration-300">

                                                <div className="flex gap-1 w-full max-w-xs">

                                                    {[1, 2, 3, 4].map((index) => (

                                                        <div key={index} className={`h-1 flex-1 rounded-full transition-all duration-300 ${index <= strength.score ? strength.color : "bg-slate-100"}`} />

                                                    ))}

                                                </div>

                                                <span className="text-[10px] font-sync font-bold tracking-wide uppercase text-slate-400 mt-0.5">{strength.label}</span>

                                            </div>

                                        )}
                                        
                                    </div>

                                    <div className="flex flex-col gap-1.5">

                                        <label className="text-xs font-bold text-slate-600 font-jakarta">Confirm New Password</label>

                                        <input type="password" name="confirmPassword" placeholder="Repeat your new permanent password" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all text-slate-800" required />

                                    </div>
                                    
                                    {/* forced change input elements */}

                                </>

                            )}

                            {/* submit button */}

                            <button type="button" onClick={() => {handleAdminUpdate(Number(adminData.id))}} className="mt-2 bg-slate-900 hover:bg-slate-800 text-white font-sync font-bold text-xs px-6 py-3.5 rounded-[6px] transition-all active:scale-[0.99] leading-6 self-end cursor-pointer tracking-wider shadow-sm">

                                {!isFirstLogin ? "Commit Node to Core Engine" : "Initialize Master Key Mutation"}

                            </button>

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

export default AdminProfile;