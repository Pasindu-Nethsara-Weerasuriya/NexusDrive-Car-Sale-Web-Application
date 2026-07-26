"use client";
import { ManageVehicle, vehicleResponseData } from "@/api/AddVehicleManageService/VehicleAddService";
import { CategoryItem, LoadCategoriesService } from "@/api/ManageCategoryService/LoadCategories";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CarsInventory = () => {

    const container = useRef(null);

    const [searchText, setSearchText] = useState("");
    const [searchSelectedCat, setSearchSelectedCat] = useState("all");

    // vehicle category    

    //for db cat

    const [dbCategories, setDbCategories] = useState<CategoryItem[]>([]);

    //for db cat

    const { loadCategoriesService } = LoadCategoriesService();

    const getLiveCategories = () => {

        loadCategoriesService((categoryData) => {

            setDbCategories(categoryData);

        });

    };

    // vehicle category    

    // for gsap

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {

        // forSearchBtn

        const searchBtn = document.querySelector(".searchBtn");

        if (searchBtn != null) {

            searchBtn.addEventListener(("mouseenter"), () => {

                gsap.to(searchBtn, {

                    scale: 1.15,
                    backgroundColor: "#4F46E5",
                    borderColor: "#4F46E5",
                    duration: 0.3,
                    ease: "power2.out",

                });

            });

            searchBtn.addEventListener(("mouseleave"), () => {

                gsap.to(searchBtn, {

                    scale: 1,
                    backgroundColor: "#FFFFFF",
                    borderColor: "#A855F7",
                    duration: 0.3,
                    ease: "power2.out",

                });

            });

        };

        // forSearchBtn

        // for inputfield

        const searchBar = document.querySelector(".searchBar");

        if (searchBar != null) {

            searchBar.addEventListener(("mouseenter"), () => {

                gsap.to(searchBar, {

                    scale: 1.10,
                    duration: 0.2,
                    borderColor: "#4F46E5",
                    ease: "power2.out",

                });

            });

            searchBar.addEventListener(("mouseleave"), () => {

                gsap.to(searchBar, {

                    scale: 1,
                    duration: 0.2,
                    borderColor: "#A855F7",
                    ease: "power2.out",

                });

            });

        };

        // for inputfield

        // for vehicleCards

        const vehicleCards = document.querySelectorAll(".vehicleCards");

        if (vehicleCards.length > 0) {

            gsap.from(vehicleCards, {

                opacity: 0,
                y: 50,
                duration: 1.5,
                stagger: 0.2,
                scrollTrigger: {

                    trigger: ".grid",
                    start: "top 75%",
                    end: "top 30%",
                    toggleActions: "play none none reverse",
                    markers: false,

                },

            });

        }

        // for vehicleCards

    }, { scope: container });

    // for gsap

    //for laods vehicles

    const manageVehicleService = ManageVehicle();

    const loadAllVehicleData = manageVehicleService.loadVehicles;

    const [vehicleList, setVehicleList] = useState<vehicleResponseData[]>([]);

    const getTheLiveVehicleData = () => {

        loadAllVehicleData((vData) => {

            setVehicleList(vData);

        });

    };

    useEffect(() => {

        getLiveCategories();
        getTheLiveVehicleData();

    }, []);

    //for laods vehicles

    //for pagination

    const [currentPage, setCurrentPage] = useState(1); //set current page to 1

    const productsPerPage = 3; //set the product per page

    const filteredVehicles = vehicleList.filter((vehicles) => {

        const cleanSearchText = searchText.trim().toLowerCase();

        const matchesCategory = searchSelectedCat === "all" || vehicles.category.toLowerCase() === searchSelectedCat.toLowerCase();

        const matchesText = !cleanSearchText || vehicles.vehicleName.toLowerCase().includes(cleanSearchText) || vehicles.category.toLowerCase().includes(cleanSearchText);        

        return matchesCategory && matchesText;

    });

    //get the total page count base on product count

    const totalPages = Math.ceil(filteredVehicles.length / productsPerPage);

    //get the total page count base on product count

    //slice to the exactly 5-items for actuve viewport

    const indexOfLastProduct = currentPage * productsPerPage;

    const indexOffFirstProduct = indexOfLastProduct - productsPerPage;

    const currentDisplayedVehicles = filteredVehicles.slice(indexOffFirstProduct, indexOfLastProduct);

    //slice to the exactly 5-items for actuve viewport

    //for pagination

    //for delete vehicle

    const deleteVehicleService = manageVehicleService.deleteVehicleService;

    const handleDeleteVehicle = (vehicleId: number) => {

        if(confirm("Are you sure you want to delete this vehicle permenatly")){

            deleteVehicleService(

                {

                    id:vehicleId,

                },

                //if delete success, load products

                () => {

                    getTheLiveVehicleData();

                }

                //if delete success, load products

            );

        };

    };

    //for delete vehicle

    return (

        <>

            {/* main container */}

            <div ref={container} className="flex flex-col w-full justify-center items-center bg-[#F7F7FB] overflow-x-hidden">

                {/* sub container */}

                <div className="flex flex-col w-full">

                    {/* search & category section */}

                    <div className="flex lg:flex-row md:flex-row flex-col-reverse p-4 w-full justify-end items-center mt-6 gap-7">

                        {/* combo box */}

                        <div className="flex flex-row bg-[#FFFFFF] rounded-xl justify-center p-2 shadow-md shadow-black/5 hover:shadow-lg transition-shadow duration-300">

                            <Combobox items={dbCategories} value={searchSelectedCat} onValueChange={(value) => { setSearchSelectedCat(value || "all"); setCurrentPage(1); }}>

                                <ComboboxInput value={searchSelectedCat === "all" ? "" : searchSelectedCat} placeholder="Select Category" className="text-[#1E1B2E] tracking-wider font-jakarta items-center justify-center h-11 w-72 border-2 border-[#A855F7]/60 outline-hidden bg-transparent rounded-lg" />

                                <ComboboxContent className="bg-white border border-[#E7E5F0] shadow-xl shadow-black/10 rounded-lg mt-1 z-50">

                                    <ComboboxEmpty className="text-[#1E1B2E] tracking-wider font-jakarta">No items found.</ComboboxEmpty>

                                    <ComboboxList>

                                        <ComboboxItem value="all" onSelect={() => setSearchSelectedCat("all")} className="cursor-pointer hover:bg-[#F3F0FC] tracking-wider font-jakarta text-[#1E1B2E] p-2 text-[14px] rounded-md transition-colors">All Categories</ComboboxItem>

                                        {dbCategories.map((vCat) => (

                                            <ComboboxItem key={vCat.catId} value={vCat.catName} onSelect={() => setSearchSelectedCat(vCat.catName)} className="cursor-pointer hover:bg-[#F3F0FC] tracking-wider font-jakarta text-[#1E1B2E] p-2 text-[14px] rounded-md transition-colors">

                                                {vCat.catName}

                                            </ComboboxItem>

                                        ))}

                                    </ComboboxList>

                                </ComboboxContent>

                            </Combobox>

                        </div>

                        {/* combo box */}

                        {/* search box */}

                        <div className="flex flex-row gap-6">

                            <div className="flex flex-row bg-[#FFFFFF] h-11 w-72 border-2 border-[#A855F7]/60 items-center rounded-xl justify-center p-2 searchBar shadow-md shadow-black/5 hover:shadow-lg transition-shadow duration-300">

                                {/* input field */}

                                {/* reset page indexing after search */}

                                <input type="text" value={searchText} onChange={(text) => { setSearchText(text.target.value); setCurrentPage(1); }} placeholder="Search Vehicles...." className="w-full px-2 py-2 justify-center items-center placeholder:text-[#8A87A0] outline-hidden text-[#1E1B2E] h-full bg-transparent" />

                                {/* input field */}

                            </div>

                            {/* icon */}

                            <div className="hidden lg:flex border-2 border-[#A855F7]/60 p-2 items-center w-11 h-11 justify-center rounded-full cursor-pointer searchBtn bg-white shadow-md shadow-black/5 hover:shadow-lg transition-shadow duration-300">

                                <Image src="/icon/search_icon.svg" width={25} height={25} alt="search bar" className="w-10 h-10 invert" unoptimized={true}></Image>

                            </div>

                            {/* icon */}

                        </div>

                        {/* search box */}

                    </div>

                    {/* search & category section */}

                    {/* vehicle cards section */}

                    <div className="flex flex-col justify-center items-center w-full p-6">

                        <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 justify-center items-center lg:gap-6 md:gap-5 gap-6 w-full bg-gradient-to-br from-[#262B48] to-[#1D2138] p-8 rounded-2xl shadow-inner shadow-black/20 grid">

                            {/* vehicle cards */}

                            {

                                currentDisplayedVehicles.map((vehicles, index) => (


                                    <div key={vehicles.id || index} className="flex flex-col justify-between items-center w-full bg-gradient-to-b from-[#333A5C] to-[#282E4C] rounded-2xl border border-white/10 shadow-lg shadow-black/25 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 hover:border-[#A855F7]/30 transition-all duration-300 overflow-hidden vehicleCards">

                                        {/* image div */}

                                        <div className="flex w-full relative overflow-hidden h-[240px] border-b border-white/10 shadow-sm shadow-black/20">

                                            <Image src={vehicles.imagePath && vehicles.imagePath.length > 0 ? `/uploads/images/vehicles/${vehicles.imagePath[0]}` : "/images/hondacivic.avif"} priority={true} unoptimized fill={true} alt="vehicle image" className="w-full h-full object-cover"></Image>

                                        </div>

                                        {/* image div */}

                                        {/* card body */}

                                        <div className="flex flex-col mt-4 p-4 w-full gap-3 pb-5 items-stretch h-full">

                                            {/* title */}

                                            <div className="flex flex-col w-full justify-center items-center gap-1">

                                                <span className="font-sync text-center font-bold tracking-wide text-[#F5F4FC] text-[21px]">{vehicles.vehicleName}</span>
                                                <span className="text-[11px] font-sync font-semibold tracking-[0.15em] text-[#C7A6FA] uppercase mt-0.5">{vehicles.brand} • {vehicles.modelName}</span>

                                            </div>

                                            {/* description */}

                                            <div className="flex flex-row p-3 w-full justify-center items-center bg-black/15 rounded-lg border border-white/10 min-h-[72px]">

                                                <p className="text-[#AEB4CE] text-[13px] text-center leading-relaxed font-medium font-jakarta line-clamp-3">{vehicles.vehicalDesc}</p>

                                            </div>

                                            {/* description */}

                                            {/* specification */}

                                            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 w-full p-3 bg-white/5 rounded-lg font-jakarta text-[13px]">

                                                <div className="flex flex-row justify-between border-b border-white/10 pb-1 pr-1">
                                                    <span className="text-[#8E93AE] font-medium">Year:</span>
                                                    <span className="text-[#F1F0FA] font-semibold">{vehicles.manufactureYear}</span>
                                                </div>

                                                <div className="flex flex-row justify-between border-b border-white/10 pb-1 pl-1">
                                                    <span className="text-[#8E93AE] font-medium">Capacity:</span>
                                                    <span className="text-[#F1F0FA] font-semibold">{vehicles.capacity}CC</span>
                                                </div>

                                                <div className="flex flex-row justify-between pr-1">
                                                    <span className="text-[#8E93AE] font-medium">Category:</span>
                                                    <span className="text-[#F1F0FA] font-semibold">{vehicles.category}</span>
                                                </div>

                                                <div className="flex flex-row justify-between pl-1">
                                                    <span className="text-[#8E93AE] font-medium">Stock:</span>
                                                    <span className="text-[#F1F0FA] font-semibold">{vehicles.vehicleQuantity} Pcs</span>
                                                </div>

                                                <div className="col-span-2 flex flex-row justify-between border-t border-white/10 pt-2 mt-1">
                                                    <span className="text-[#8E93AE] font-medium">Status:</span>
                                                    <span className={`font-sync text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${vehicles.status.toLowerCase() === "in stock" || vehicles.status.toLowerCase() === "available" ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" : "text-rose-400 bg-rose-400/10 border-rose-400/20"}`}>{vehicles.status}</span>
                                                </div>

                                            </div>

                                            {/* specification */}

                                            {/* price$etc... */}

                                            <div className="flex flex-row justify-center items-center gap-2 mt-2 w-full">

                                                <div className="flex flex-row justify-between items-center w-full gap-2">

                                                    {/* price btn */}

                                                    <div className="flex flex-row bg-white/10 gap-1 px-3 py-2 rounded-lg border border-white/10 items-center">

                                                        <span className="text-[#AEB4CE] text-[11px] font-bold font-sync">LKR</span>
                                                        <span className="text-[#F1F0FA] text-[13px] font-bold font-jakarta ml-0.5">{Number(vehicles.price).toLocaleString('en-LK')}</span>

                                                    </div>

                                                    {/* price btn */}

                                                    <div className="flex flex-row gap-2">
                                                        
                                                        {/* update btn */}

                                                        <div className="flex flex-row bg-[#6D5EF0] hover:bg-[#5B4CDB] hover:scale-105 shadow-md shadow-[#6D5EF0]/20 transition-all duration-200 rounded-lg">

                                                            <Link href={{ pathname:`/dashboard/inventory/update-vehicle/${vehicles.id}`, query: {

                                                                vehicleName:vehicles.vehicleName,
                                                                vehicleBrand:vehicles.brand,
                                                                vehicleModel:vehicles.modelName,
                                                                vehicleBuildYear:vehicles.manufactureYear,
                                                                vehicleCapacity:vehicles.capacity,
                                                                vehiclePrice:vehicles.price,
                                                                vehicleDesc:vehicles.vehicalDesc,
                                                                vehiclesQuantity:vehicles.vehicleQuantity,
                                                                vehicleAvailablity:vehicles.status,
                                                                vehicleCategory:vehicles.category,
                                                                vehicleImage: vehicles.imagePath && vehicles.imagePath.length > 0 ? vehicles.imagePath[0] : ""                                                       

                                                            } }} className="text-white text-[13px] tracking-wide font-semibold font-jakarta px-4 py-2 flex items-center justify-center">Update</Link>

                                                        </div>

                                                        {/* update btn */}

                                                        {/* delete btn */}

                                                        <div onClick={() => handleDeleteVehicle(vehicles.id)} className="flex flex-row bg-rose-500/10 hover:bg-rose-600 hover:scale-105 border border-rose-400/20 rounded-lg items-center transition-all duration-200 group">

                                                            <span className="px-3 py-2 flex items-center justify-center">

                                                                <Image src="/icon/delete_icon.svg" width={16} height={16} alt="delete btn" className="w-4 h-4 invert transition-transform" unoptimized={true}></Image>

                                                            </span>

                                                        </div>

                                                        {/* delete btn */}
                                                    </div>

                                                </div>

                                            </div>

                                            {/* price$etc... */}

                                        </div>

                                        {/* card body */}

                                    </div>

                                ))

                            }

                            {/* vehicle cards */}

                        </div>

                    </div>

                    {/* vehicle cards section */}

                    {/* pagination */}

                    {

                        totalPages > 1 && (

                            <div className="mt-12 w-full flex justify-center text-[#CBD5E1] font-jakarta">

                                <Pagination>

                                    <PaginationContent className="gap-2 sm:gap-4 flex-wrap justify-center">

                                        {/* prev btn */}

                                        <PaginationItem>

                                            <PaginationPrevious onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} className="rounded-lg hover:bg-[#2E3454] text-[#1E1B2E] hover:text-white border border-[#DEDBEA] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer" />

                                        </PaginationItem>

                                        {/* prev btn */}

                                        {/* page number */}

                                        {

                                            Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (

                                                <PaginationItem key={pageNumber} className="inline-block">

                                                    <PaginationLink onClick={() => setCurrentPage(pageNumber)} isActive={currentPage === pageNumber} className={`cursor-pointer transition-all duration-200 rounded-lg border ${currentPage === pageNumber ? "bg-[#7C3AED] text-white border-[#7C3AED] hover:bg-[#6D28D9] shadow-md shadow-[#7C3AED]/30" : "hover:bg-[#2E3454] text-[#1E1B2E] hover:text-white border-[#DEDBEA] shadow-sm hover:shadow-md"}`}>

                                                        {pageNumber}

                                                    </PaginationLink>

                                                </PaginationItem>

                                            ))

                                        };

                                        {/* page number */}

                                        {/* next btn */}

                                        <PaginationItem>

                                            <PaginationNext onClick={() => setCurrentPage (prev => Math.min(prev + 1, totalPages))} className={`rounded-lg hover:bg-[#2E3454] text-[#1E1B2E] hover:text-white border border-[#DEDBEA] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${currentPage === totalPages ? 'opacity-50 pointer-events-none' : ''}`} />

                                        </PaginationItem>

                                        {/* next btn */}

                                    </PaginationContent>

                                </Pagination>

                            </div>

                        )

                    }

                    {/* pagination */}

                </div>

                {/* sub container */}

            </div>

            {/* main container */}

        </>

    );

};

export default CarsInventory;