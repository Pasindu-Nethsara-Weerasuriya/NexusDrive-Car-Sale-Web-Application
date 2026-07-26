"use client";
import React, { useState, useRef, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { CategoryItem, LoadCategoriesService } from "@/api/ManageCategoryService/LoadCategories";
import { AvailableStatus, LoadVehicleAvailabilities } from "@/api/AddVehicleManageService/LoadAvailabilityService";
import { ManageVehicle } from "@/api/AddVehicleManageService/VehicleAddService";

const UpdateVehicle = () => {

    //params

    const router = useRouter();

    const params = useParams(); //grabs the id from url

    const searchParams = useSearchParams();

    //params

    const container = useRef(null);

    // for file selector

    const fileInputRef = useRef<HTMLInputElement>(null);

    // for file selector

    const [vehicle, setVehicle] = useState(() => {

        return {
            
            vehicleName: searchParams.get("vehicleName") || "",
            brand: searchParams.get("vehicleBrand") || "",
            modelName: searchParams.get("vehicleModel") || "",
            manufactureYear: searchParams.get("vehicleBuildYear") || "",
            capacity: searchParams.get("vehicleCapacity") || "",
            price: searchParams.get("vehiclePrice") || "",
            vehicalDesc: searchParams.get("vehicleDesc") || "",
            vehicleQuantity: searchParams.get("vehiclesQuantity") || "",
            status: searchParams.get("vehicleAvailablity") || "",
            category: searchParams.get("vehicleCategory") || "",
            vImage: searchParams.get("vehicleImage") || "",

        };

        // return {

        //     vehicleName: "",
        //     brand: "",
        //     modelName: "",
        //     manufactureYear: "",
        //     price: "",
        //     vehicleQuantity: "",
        //     capacity: "",
        //     status: "",
        //     category: "",
        //     vImage: "",
        //     vehicalDesc: ""

        // }

    })

    // to show live image preview

    const [imagePreview, setImagePreview] = useState<string>(() => {

        //get the image from searchParam

        const initialImage = searchParams.get("vehicleImage");

        //get the image from searchParam

        if(initialImage){

            //if theres a image

            return (`/uploads/images/vehicles/${initialImage}`);

        }

        return ("/images/hondacivic.avif");

    });

    // to show live image preview

    // to handle the inputs data

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

        setVehicle({ ...vehicle, [e.target.name]: e.target.value });

    };

    // to handle the inputs data

    //for select image

    const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const imageFile = e.target.files?.[0];

        if (imageFile) {

            const previewUrl = URL.createObjectURL(imageFile);

            setImagePreview(previewUrl);

            setSelectedImageFile(imageFile);

            setVehicle({ ...vehicle, vImage: imageFile.name });

        };

    };

    //for select image

    //for add vehicle
    
    const updatevehicleService = ManageVehicle();

    const updateVehicle = updatevehicleService.updateVehicleService;

    const handleSubmit = (e: React.FormEvent) => {        

        e.preventDefault();

        console.log("Pushing structured node to Nexus Drive REST API:", vehicle);

        updateVehicle(

            {

                id: Number(params.id),
                vehicleName:vehicle.vehicleName,
                brand:vehicle.brand,
                modelName:vehicle.modelName,
                manufactureYear:vehicle.manufactureYear,
                capacity:vehicle.capacity,
                price:vehicle.price,
                vehicalDesc:vehicle.vehicalDesc,
                vehicleQuantity:vehicle.vehicleQuantity,
                status:vehicle.status,
                category:vehicle.category,

            },

            selectedImageFile || null,

            () =>{

                //on success refresh all data

                console.log("Successfully add vehicle to db");

                //empty the fields

                setVehicle({

                    brand:"",
                    vehicleName:"",
                    modelName:"",
                    manufactureYear:"",
                    price:"",
                    vehicleQuantity:"",
                    capacity:"",
                    status:"",
                    category:"",
                    vImage:"",
                    vehicalDesc:""

                });

                setSelectedImageFile(null);

                setImagePreview("/images/hondacivic.avif");

                //if data fields not reset forse reset

                if(fileInputRef.current){

                    fileInputRef.current.value="";

                };

                //if data fields not reset forse reset

                //empty the fields

            }

        )

    };

    //for add vehicle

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

    }, { scope: container });

    // for gsap    

    //for laod Categories

    const [dbCategories, setDBCategories] = useState<CategoryItem[]>([]);

    const { loadCategoriesService } = LoadCategoriesService();

    const getLiveCategories = () => {

        loadCategoriesService((fetchData) => {

            setDBCategories(fetchData || []);

        });

    };

    useEffect(() => {

        getLiveCategories();

    }, []);

    //for laod Categories

    const [dbAvailableStatus, setDBAvailableStatus] = useState<AvailableStatus[]>([]);

    //get the live data and set

    const { loadAvailabilities } = LoadVehicleAvailabilities();

    const getTheLiveVehicleAvailabilities = () => {

        loadAvailabilities((fetchData) => {

            setDBAvailableStatus(fetchData || []);

        });

    };

    useEffect(() => {

        //this useEffect for call the live one

        getTheLiveVehicleAvailabilities();

    }, []);

    //for load Available status

    return (

        <>

            {/* main section */}

            <div ref={container} className="flex flex-col w-full max-w-5xl mx-auto gap-6 pb-12">

                {/*breadcrumb and header */}

                <div className="flex flex-row justify-between items-center w-full">

                    <div className="flex flex-col gap-1">

                        <h1 className="text-2xl font-bold font-sync tracking-wider text-slate-800 uppercase">

                            Deploy Vehicle Node

                        </h1>

                        <p className="text-slate-500 text-xs font-jakarta">

                            Direct interface pipeline to inject active records into the live system database.

                        </p>

                    </div>

                    <button onClick={() => router.push("/dashboard/inventory")} className="text-xs font-sync font-bold text-indigo-600 hover:text-indigo-800 transition-all cursor-pointer flex items-center gap-1 bg-indigo-50 px-4 py-2.5 rounded-[6px]">

                        ← Live Fleet Catalog

                    </button>

                </div>

                {/*breadcrumb and header */}

                {/* main sections2 */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start w-full">

                    {/* data entry section */}

                    <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white border border-slate-200 rounded-[12px] p-8 shadow-xs form-card flex flex-col gap-6">

                        <h2 className="text-xs font-sync font-bold text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-100">Entity Configuration Specifications</h2>

                        {/* Image Resource Selection Field */}

                        <div className="flex flex-col gap-1.5">

                            <label className="text-xs font-bold text-slate-600 font-jakarta">Vehicle Image Resource</label>

                            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

                            <div className="flex gap-3 items-center">

                                <button type="button" onClick={() => fileInputRef.current?.click()} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-[6px] transition cursor-pointer border border-slate-200">

                                    Choose Vehicle Image

                                </button>

                                <span className="text-xs text-slate-400 font-jakarta truncate max-w-xs">

                                    {vehicle.vImage || "No file selected"}

                                </span>

                            </div>

                        </div>

                        {/* Image Resource Selection Field */}

                        {/* Brand & Model Fields */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Vehicle Name</label>

                                <input type="text" name="vehicleName" placeholder="e.g., Toyota LC250" value={vehicle.vehicleName} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Brand</label>

                                <input type="text" name="brand" placeholder="e.g., Toyota, Honda, Sony Bundle Spec" value={vehicle.brand} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Model Name</label>

                                <input type="text" name="modelName" placeholder="e.g., Civic, Land Cruiser, Vess" value={vehicle.modelName} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Select Vehicle Category</label>

                                <select name="category" value={vehicle.category} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-white outline-hidden transition-all">

                                    <option value="0">Select Category</option>

                                    {

                                        dbCategories.map((category) => (

                                            <option key={category.catId} value={category.catName}>{category.catName}</option>

                                        ))

                                    }

                                </select>

                            </div>

                        </div>

                        {/* Brand & Model Fields */}

                        {/* Year, Capacity & Price Fields */}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Build Year</label>

                                <input type="number" name="manufactureYear" placeholder="2026" value={vehicle.manufactureYear} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Engine Capacity (CC)</label>

                                <input type="number" name="capacity" placeholder="e.g., 1500, 2000" value={vehicle.capacity} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Valuation Price (LKR)</label>

                                <input type="number" name="price" placeholder="e.g., 14500000" value={vehicle.price} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Vehicle Quantity</label>

                                <input type="number" name="vehicleQuantity" placeholder="e.g., 3" value={vehicle.vehicleQuantity} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all" required />

                            </div>

                        </div>

                        {/* Year, Capacity & Price Fields */}

                        {/* Infrastructure Selections */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div className="flex flex-col gap-1.5">

                                <label className="text-xs font-bold text-slate-600 font-jakarta">Stock Allocation Status</label>

                                <select name="status" value={vehicle.status} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-white outline-hidden transition-all" required>

                                    <option value="0">Select Vehicle Availability</option>

                                    {

                                        dbAvailableStatus.map((vehicleAvStatus, index) => (

                                            <option key={index} value={vehicleAvStatus.statusName}>{vehicleAvStatus.statusName}</option>

                                        ))

                                    }

                                </select>

                            </div>

                        </div>

                        {/* Infrastructure Selections */}

                        {/* vehicle desc */}

                        <div className="flex flex-col gap-1.5">

                            <label className="text-xs font-bold text-slate-600 font-jakarta">Public Description Narrative</label>

                            <textarea name="vehicalDesc" rows={4} placeholder="Describe engineering performance, grade specifications and custom kit conditions..." value={vehicle.vehicalDesc} onChange={handleChange} className="px-4 py-2.5 rounded-[6px] border border-slate-200 text-sm font-jakarta bg-slate-50/50 outline-hidden form-input-node transition-all resize-none" required />

                        </div>

                        {/* vehicle desc */}

                        {/* Submit Operations Toggle */}

                        <button type="submit" className="mt-2 bg-slate-900 text-white font-sync font-bold text-xs px-6 py-3.5 rounded-[6px] hover:bg-slate-800 transition-all active:scale-[0.99] self-end cursor-pointer tracking-wider shadow-sm" > Commit Node to Core Engine </button>

                        {/* Submit Operations Toggle */}

                    </form>

                    {/* data entry section */}

                    {/* LIVE RUNTIME PREVIEW MONITOR */}

                    <div className="bg-white border border-slate-200 rounded-[12px] p-6 shadow-xs flex flex-col gap-4 sticky top-6">

                        <h2 className="text-xs font-sync font-bold text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100">Live Matrix Stream</h2>

                        {/* Simulated Visual Dashboard Card Node */}

                        <div className="w-full bg-[#0F1424] rounded-[8px] p-4 text-white flex flex-col gap-3">

                            {/* Live Preview Image Node */}

                            <div className="w-full relative h-[140px] rounded-[4px] overflow-hidden bg-slate-800 flex justify-center items-center text-xs text-slate-500">

                                <Image src={imagePreview} fill={true} alt="Live Preview Node" className="object-cover w-full h-full" unoptimized />

                            </div>

                            {/* Live Preview Image Node */}

                            <span className="text-[10px] font-sync font-bold text-indigo-400 tracking-widest uppercase">{vehicle.brand || "MAKE"} - {vehicle.status}</span>

                            <h3 className="text-base font-sync font-bold truncate">{vehicle.modelName || "MODEL VARIABLE"}</h3>

                            <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-800/50 p-2 rounded-sm font-mono text-slate-300">

                                <div>Year: {vehicle.manufactureYear || "----"}</div>

                                <div>Capacity: {vehicle.capacity || "----"} CC</div>

                                <div>Category: {vehicle.category || "----"}</div>

                            </div>

                            <div className="text-sm font-sync font-bold text-emerald-400 mt-1">LKR {vehicle.price ? parseInt(vehicle.price).toLocaleString() : "0.00"}</div>

                        </div>

                        {/* Simulated Visual Dashboard Card Node */}

                    </div>

                    {/* LIVE RUNTIME PREVIEW MONITOR */}

                </div>

            </div>

            {/* main section */}

        </>

    );

}

export default UpdateVehicle;