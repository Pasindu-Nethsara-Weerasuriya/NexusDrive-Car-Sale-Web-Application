"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ManageNewCategories } from "@/api/ManageCategoryService/ManageCategories";
import { toast } from "sonner";
import { CategoryItem, LoadCategoriesService } from "@/api/ManageCategoryService/LoadCategories";

const ManageCategories = () => {

    const router = useRouter();

    const pageContainer = useRef(null);

    const [category, setCategories] = useState({

        catId: "",
        catName: "",

    });

    //loadCategoryFromDb

    const [dbCategories, setDbCategories] = useState<CategoryItem[]>([]);

    //call the service

    const {loadCategoriesService} = LoadCategoriesService();

    //call the service

    // get the live categories

    const getTheLiveCategories = () => {

        loadCategoriesService((fetchData) => {

            setDbCategories(fetchData || []);

        });

    };

    //load the categories

    useEffect(() => {

        getTheLiveCategories();

    }, []);

    //load the categories

    // get the live categories

    //loadCategoryFromDb

    //for gsap

    useGSAP(() => {

        gsap.from(".form-card", {

            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out"

        });

        const inputs = document.querySelectorAll(".form-input-node");

        inputs.forEach((input) => {

            input.addEventListener("focus", () => {

                gsap.to(input, { borderColor: "#4F46E5", scale: 1.01, duration: 0.2 });

            });

            input.addEventListener("blur", () => {

                gsap.to(input, { borderColor: "#E2E8F0", scale: 1, duration: 0.2 });

            });

        });

    }, { scope: pageContainer });

    //for gsap

    //forCatHandle

    const categoryEditHandle = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

        setCategories({ ...category, [event.target.name]: event.target.value });

    }

    //forCatHandle

    //for manageCatgories

    //addNewCategories    

    const manageCategories = ManageNewCategories();

    const addNewCategories = manageCategories.newCategoryAdd;

    //for send data to services

    const handleNewCategories = () => {

        //check if teh category is empty

        if (!category.catName || category.catName.trim() === "") {

            toast.warning("Please enter a category name");
            return;

        };

        //check if teh category is empty

        addNewCategories(
            
            {

                catId:category.catId,
                categoryName: category.catName,

            },

            //on success

            () => {

                setCategories({

                    catName:"",
                    catId:"",

                });

                getTheLiveCategories(); //load the categories

            },

            //on success
        );

    };

    //for send data to services

    //addNewCategories

    //for delete categories

    const deleteCategories = manageCategories.categoryDelete;

    const handleDeleteCategories = (catId: string) =>{        
     
        //call the catDelete

        deleteCategories(

            {

                catId: catId,

            },

            () => {

                getTheLiveCategories();
                
            }

        );
        
    };

    //for delete categories

    //for manageCatgories

    return (

        <>

            {/* Main Wrapper Container */}

            <div ref={pageContainer} className="flex flex-col w-full max-w-5xl mx-auto gap-6 pb-12">

                {/* Breadcrumb and Header Dashboard Controls */}

                <div className="flex flex-row justify-between items-center w-full">

                    <div className="flex flex-col gap-1">

                        <h1 className="text-2xl font-bold font-sync tracking-wider text-slate-800 uppercase">

                            Manage Fleet Categories

                        </h1>

                        <p className="text-slate-500 text-xs font-jakarta">

                            Control interface pipeline to structure classification nodes for supply chain routing.

                        </p>

                    </div>

                    <button onClick={() => router.push("/dashboard/inventory")} className="text-xs font-sync font-bold text-indigo-600 hover:text-indigo-800 transition-all cursor-pointer flex items-center gap-1 bg-indigo-50 px-4 py-2.5 rounded-[6px]">

                        ← Live Fleet Catalog

                    </button>

                </div>

                {/* Breadcrumb and Header Dashboard Controls */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start w-full">

                    {/* Category Data Entry Form */}

                    <div className="bg-white border border-slate-200 rounded-[12px] p-6 shadow-xs form-card flex flex-col gap-5">

                        <h2 className="text-xs font-sync font-bold text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-100">Category Configuration </h2>

                        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Category Identifier/Name</label>

                                <input type="text" name="catName" onChange={categoryEditHandle} value={category.catName} placeholder="e.g., SUV, Sedan, Luxury, Electric" className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            {/* Action Operations Toggles */}

                            <div className="flex gap-2 justify-end w-full mt-2">

                                <button type="button" onClick={handleNewCategories} className="bg-slate-900 text-white font-sync font-bold text-xs px-5 py-3 rounded-[6px] hover:bg-slate-800 transition-all active:scale-[0.99] cursor-pointer tracking-wider shadow-sm">

                                    Save Category

                                </button>

                            </div>

                            {/* Action Operations Toggles */}

                        </form>

                    </div>

                    {/* Category Data Entry Form */}

                    {/* Active Categories Matrix Stream */}

                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-[12px] p-6 shadow-xs form-card flex flex-col gap-4">

                        <h2 className="text-xs font-sync font-bold text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-100">Active System Database Nodes</h2>

                        {/* Mobile-First Responsive Overlapping Table Wrapper */}

                        <div className="w-full overflow-x-auto">

                            <table className="w-full text-left border-collapse">

                                <thead>

                                    <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-sync uppercase tracking-wider">

                                        <th className="pb-3 pl-2 w-16">ID</th>

                                        <th className="pb-3">Class Specification</th>

                                        <th className="pb-3 pr-2 text-right">Operations Pipeline</th>

                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-slate-100 text-sm font-jakarta text-slate-700">

                                    {/* categories */}

                                    {

                                        dbCategories.map((category, index) => (

                                            <tr key={index} className="hover:bg-slate-50/60 transition-all group">

                                                <td className="py-3.5 pl-2 text-slate-400 font-mono text-xs">#{index+1}</td>

                                                <td className="py-3.5 font-medium text-slate-800 group-hover:text-indigo-600 transition-all">{category.catName}</td>

                                                <td className="py-3.5 pr-2 text-right">

                                                    <div className="flex justify-end gap-2">

                                                        <button type="button" onClick={() => setCategories({ catId: category.catId.toString(), catName: category.catName.toString() })} className="text-[11px] font-sync font-bold text-slate-600 hover:text-amber-600 hover:bg-amber-50/50 transition-all cursor-pointer bg-slate-100 px-3 py-1.5 rounded-[4px] border border-slate-200/60">

                                                            ✏️ <span className="hidden sm:inline">Edit</span>

                                                        </button>

                                                        <button type="button" onClick={() => handleDeleteCategories(category.catId.toString())} className="text-[11px] font-sync font-bold text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 transition-all cursor-pointer bg-slate-100 px-3 py-1.5 rounded-[4px] border border-slate-200/60">

                                                            🗑️ <span className="hidden sm:inline">Delete</span>

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    }

                                    {/* categories */}

                                </tbody>

                            </table>

                        </div>

                        {/* Mobile-First Responsive Overlapping Table Wrapper */}

                    </div>

                    {/* Active Categories Matrix Stream */}

                </div>

                {/* Brand System Label Bottom */}

                <div className="text-center mt-4 text-[10px] font-sync text-gray-400 tracking-widest uppercase">

                    Life System Incorporated © 2026

                </div>

                {/* Brand System Label Bottom */}

            </div>

            {/* Main Wrapper Container */}

        </>

    );

};

export default ManageCategories;