"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { usePathname, useRouter } from "next/navigation"; // Note: router integration for safe redirects
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import ForcedPasswordReset from "@/components/ForcedPasswordReset/ForcedPasswordReset";

export default function AdminControlCenterLayout ({ children }: { children?: React.ReactNode }){
    
    const pathname = usePathname();
    const router = useRouter(); // Initialize router node reference

    //UI toggle flag set to false by default as requested

    const [isTemporaryKeyActive, setIsTemporaryKeyActive] = useState(false);

    const [isVerifyingSession, setIsVerifyingSession] = useState(true);

   //Verify admin session state, temporary key tokens, and JWT lifecycles on mount

    useEffect(() => {

        const verifyAdminSession = async () => {

            try {

                // ⚡ We change the checkpoint to point directly to our valid master profile loader endpoint
                const response = await axios.post("/api/loadAdminData");

                const data = response.data;

                // Read the dynamic temporaryPassword flag returned inside the adminDataList array index node
                if (data && data.status === true && data.adminDataList && data.adminDataList.length > 0) {

                    const adminNode = data.adminDataList[0];

                    if (adminNode.temporaryPassword === true || adminNode.temporaryPassword === "true") {

                        setIsTemporaryKeyActive(true);

                        toast.info("Security Enforcement: Please configure your permanent password keys.");

                    } else {

                        setIsTemporaryKeyActive(false);

                    }

                } else {
                    
                    setIsTemporaryKeyActive(false); // Grant full passage to system modules
                    
                }

            } catch (error) {

                //24h JWT EXPIRE CHECKS: Catch 401 Unauthorized exceptions instantly

                if (axios.isAxiosError(error) && error.response?.status === 401) {

                    console.log("Core intercept: Admin JWT token has expired or is invalid.");

                    toast.error("Session Expired: Please log in to your account again.");
                    
                    // Clear broken context and eject admin back to central gateway terminal route

                    router.push("/"); //Hard routing straight to your unified home route screen "/"

                }

            } finally {

                setIsVerifyingSession(false);

            }

        };

        verifyAdminSession();

    }, [router, pathname]);

    // Navigation items for the sidebar

    const navItems = [

        { name: "Dashboard", path: "/dashboard", icon: "📊" },

        { name: "Inventory (Cars)", path: "/dashboard/inventory", icon: "🏎️" },

        { name: "Manage Categories", path: "/dashboard/manage-categories", icon: "🗂️" },

        { name: "Add Vehicle", path: "/dashboard/add-vehicle", icon: "🏎️" },

    ];

    return (

        <>

            {/* main container */}

            <SidebarProvider>
                
                {/* second section */}

                {isTemporaryKeyActive ? (

                    /*Forced intercept path layout template design workspace wrapper view */
                    <div className="flex bg-[#F1F5F9] w-full min-h-screen justify-center items-center font-jakarta">

                        {/* Pass a success callback function to let the view switch back cleanly once password changes */}
                        <ForcedPasswordReset onSuccess={() => setIsTemporaryKeyActive(false)} />

                    </div>

                ) : (
                    
                    /* Standard dashboard views context block map wrapper */
                    <div className="flex bg-[#F8FAFC] w-full min-h-screen text-[#334155] font-jakarta">
                        
                        <Sidebar className="border-r border-slate-200 bg-white">

                            <SidebarContent className="p-4 flex flex-col justify-between h-full bg-white">

                                <div className="flex flex-col gap-6">                                    

                                    {/* Brand Header */}

                                    <div className="flex flex-col gap-1 px-3 py-4 border-b border-slate-100">

                                        <span className="text-slate-400 font-sync font-bold tracking-widest text-[9px] uppercase">

                                            Control Panel

                                        </span>

                                        <h2 className="text-lg font-bold font-sync tracking-wider text-slate-800">

                                            NEXUS DRIVE

                                        </h2>

                                    </div>

                                    {/* Brand Header */}

                                    {/* Sidebar Menu Items */}

                                    <SidebarGroup className="p-0">

                                        <SidebarGroupContent>

                                            <SidebarMenu className="gap-1">

                                                {navItems.map((item) => {

                                                    const isActive = pathname === item.path;

                                                    return (

                                                        <SidebarMenuItem key={item.path}>

                                                            <SidebarMenuButton asChild>

                                                                <Link href={item.path} className={`flex items-center gap-4 px-4 py-3 rounded-[6px] text-sm font-medium transition-all duration-200 w-full ${isActive ? "bg-slate-900 text-white shadow-xs font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent" }`}>

                                                                    <span className="text-base">{item.icon}</span>

                                                                    <span>{item.name}</span>

                                                                </Link>

                                                            </SidebarMenuButton>

                                                        </SidebarMenuItem>

                                                    );

                                                })}

                                            </SidebarMenu>

                                        </SidebarGroupContent>

                                    </SidebarGroup>

                                    {/* Sidebar Menu Items */}

                                </div>

                                {/* Sidebar Footer */}

                                <Link href="/dashboard/admin-profile" className="flex flex-col gap-1 border-t border-slate-100 pt-4 px-3">

                                    <span className="text-[9px] font-sync text-slate-400 font-bold tracking-wider">SYSTEM LOGGED</span>

                                    <span className="text-xs text-slate-500 font-medium truncate">Go To Profile</span>

                                </Link>

                                {/* Sidebar Footer */}

                            </SidebarContent>

                        </Sidebar>

                        {/* data section */}

                        <div className="flex flex-col flex-1 p-8 lg:p-12 min-h-screen bg-[#F1F5F9]">

                            {/* Content Router Insertion Point */} 

                            {children}

                            {/* Content Router Insertion Point */}                                                              

                        </div>

                        {/* data section */}

                    </div>
                )}

            </SidebarProvider>

            {/* main container */}
        
        </>

    );

};