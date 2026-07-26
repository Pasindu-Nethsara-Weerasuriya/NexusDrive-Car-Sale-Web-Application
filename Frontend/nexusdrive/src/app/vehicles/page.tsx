"use client";
import { CategoryItem, LoadCategoriesService } from "@/api/CategoryService/LoadCategories";
import { ManageVehicle, vehicleResponseData } from "@/api/VehicleService/VehicleService";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const Vehicles = () => {

    const container = useRef(null);

    //for useStates

    const [searchText, setSearchText] = useState("");
    const [searchSelectedCat, setSearchSelectedCat] = useState("all");

    //for useStates

    // vehicle category

    const [dbCategories, setDbCategories] = useState<CategoryItem[]>([]);

    const { loadCategoriesService } = LoadCategoriesService();

    const getLiveCategories = () => {

        loadCategoriesService((categoryData) => {

            setDbCategories(categoryData);

        });

    };

    // vehicle category

    // for vehicle

    //for load vehicle

    const manageVehicleService = ManageVehicle();

    const loadAllVehicleData = manageVehicleService.loadVehicles;

    const [vehicleDataList, setVehicleDataList] = useState<vehicleResponseData[]>([]);

    const getLiveVehicleData = () => {

        loadAllVehicleData((vehicleData) => {

            setVehicleDataList(vehicleData); //set all vehicle data

        })

    }

    //for load vehicle

    // for gsap

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {

        // for heading text

        const headingText = document.querySelector(".cardHeadingTxt");

        if (headingText) {
            gsap.fromTo(headingText, { opacity: 0 },
                {
                    opacity: 1,
                    duration: 2,
                    delay: 0.8,
                    ease: "power2.inOut" // Added smooth fading ease
                }
            );
        }

        // for heading text

        // forSearchBtn

        const searchBtn = document.querySelector(".searchBtn");

        if (searchBtn != null) {

            searchBtn.addEventListener(("mouseenter"), () => {

                gsap.to(searchBtn, {

                    scale: 1.15,
                    backgroundColor: "#701A60",
                    borderColor: "#701A60",
                    duration: 0.4, // slightly longer for smoothness
                    ease: "power3.out", // smooth deceleration
                    overwrite: "auto" // PREVENTS JITTER

                });

            });

            searchBtn.addEventListener(("mouseleave"), () => {

                gsap.to(searchBtn, {

                    scale: 1,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    duration: 0.4,
                    ease: "power3.out",
                    overwrite: "auto" // PREVENTS JITTER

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
                    duration: 0.3,
                    borderColor: "#701A60",
                    ease: "power3.out",
                    overwrite: "auto"

                });

            });

            searchBar.addEventListener(("mouseleave"), () => {

                gsap.to(searchBar, {

                    scale: 1,
                    duration: 0.3,
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    ease: "power3.out",
                    overwrite: "auto"

                });

            });

        };

        // for inputfield

        // for vehicleCards

        const vehicleCards = document.querySelectorAll(".vehicleCards");

        if (vehicleCards.length > 0) {

            gsap.fromTo(vehicleCards,

                { opacity: 0},

                {
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.1,
                    ease: "power3.out",
                    force3D: true,
                    scrollTrigger: {
                        trigger: ".vehicleGridContainer",
                        start: "top 70%",
                        end: "top 50%",
                        toggleActions: "play none none reverse",
                        markers: false,
                    },

                }

            );

        }

        // for vehicleCards

    }, { scope: container, dependencies: [vehicleDataList] });

    // for gsap

    //for pagination

    const [currentPage, setCurrentPage] = useState(1); //set current page to 1

    const productsPerPage = 2; //set the product per page

    const filteredVehicles = vehicleDataList.filter((vehicles) => {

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

    //for loading

    useEffect(() => {

        getLiveVehicleData();
        getLiveCategories();

    }, []);

    //for loading

    return (

        <>

            {/* main container */}

            <div ref={container} className="flex flex-col w-full mt-16 justify-center items-center bg-[#090C15] text-slate-100 font-jakarta selection:bg-[#70256A]/30">

                {/* sub container */}

                <div className="flex flex-col w-full overflow-x-hidden">

                    {/* video container */}

                    <div className="flex flex-row items-center justify-center lg:h-[65vh] h-[50vh] relative w-full overflow-hidden border-b border-white/5">

                        {/* video */}

                        <video src="/video/aboutHeroSectionVideo.mp4" autoPlay={true} loop={true} muted={true} playsInline={true} className="h-full w-full object-cover rounded-b-[20px] filter brightness-[0.6] contrast-[1.1]"></video>

                        {/* video */}

                        {/* overlay */}

                        <div className="flex flex-row w-full h-full justify-center items-center absolute bg-linear-to-t from-[#090C15] via-[#090C15]/40 to-transparent inset-0 p-1 rounded-b-[20px]">

                            <h1 className="lg:text-[60px] md:text-[50px] text-[36px] text-center leading-tight font-sync font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-xl cardHeadingTxt">

                                Fly with your dream

                            </h1>

                        </div>

                        {/* overlay */}

                    </div>

                    {/* video container */}

                    {/* search & category section */}

                    <div className="flex lg:flex-row md:flex-row flex-col-reverse px-6 lg:px-20 py-8 w-full justify-end items-center mt-6 gap-7 max-w-350 mx-auto">

                        {/* combo box */}

                        <div className="flex flex-row bg-white/5 border border-white/10 backdrop-blur-md rounded-[12px] justify-center p-1.5 shadow-lg">

                            <Combobox items={dbCategories} value={searchSelectedCat} onValueChange={(value) => { setSearchSelectedCat(value || "all"); setCurrentPage(1); }}>

                                <ComboboxInput value={searchSelectedCat === "all" ? "" : searchSelectedCat} placeholder="Select Category" className="text-white tracking-wider font-jakarta items-center justify-center h-11 w-72 border border-white/10 rounded-[8px] outline-hidden bg-transparent placeholder:text-slate-500 focus:border-[#70256A]/50 transition-colors" />

                                <ComboboxContent className="bg-[#0D111F] border border-white/10 shadow-2xl rounded-[8px] mt-2 z-50">

                                    <ComboboxEmpty className="text-slate-400 tracking-wider font-jakarta p-4">No items found.</ComboboxEmpty>

                                    <ComboboxList className="p-1">

                                        <ComboboxItem value="all" onSelect={() => setSearchSelectedCat("all")} className="cursor-pointer hover:bg-[#70256A]/40 tracking-wider font-jakarta text-white p-2.5 text-[14px] rounded-[6px] transition-colors">All Categories</ComboboxItem>

                                        {dbCategories.map((vCat) => (

                                            <ComboboxItem key={vCat.catId} value={vCat.catName} className="cursor-pointer hover:bg-white/10 tracking-wider font-jakarta text-slate-200 p-2.5 text-[14px] rounded-[6px] transition-colors mt-1">

                                                {vCat.catName}

                                            </ComboboxItem>

                                        ))}

                                    </ComboboxList>

                                </ComboboxContent>

                            </Combobox>

                        </div>

                        {/* combo box */}

                        {/* search box */}

                        <div className="flex flex-row gap-4">

                            <div className="flex flex-row bg-white/5 h-14 w-72 border border-white/10 items-center rounded-[12px] justify-center p-2 searchBar shadow-lg backdrop-blur-md">

                                {/* input field */}

                                <input type="text" value={searchText} onChange={(text) => { setSearchText(text.target.value); setCurrentPage(1); }} placeholder="Search Vehicles...." className="w-full px-3 py-2 justify-center items-center placeholder:text-slate-500 outline-hidden text-white h-full bg-transparent font-jakarta" />

                                {/* input field */}

                            </div>

                            {/* icon */}

                            <div className="hidden lg:flex border border-white/10 bg-white/5 p-2 items-center w-14 h-14 justify-center rounded-[12px] cursor-pointer searchBtn shadow-lg backdrop-blur-md">

                                <Image src="/icon/search_icon.svg" width={22} height={22} alt="search bar" className="w-6 h-6 invert opacity-80"></Image>

                            </div>

                            {/* icon */}

                        </div>

                        {/* search box */}

                    </div>

                    {/* search & category section */}

                    {/* vehicle cards section */}

                    <div className="flex flex-col justify-center items-center w-full px-6 lg:px-20 pb-12 relative">

                        {/* Decorative ambient glow */}
                        
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[#70256A]/10 rounded-full blur-[150px] pointer-events-none" />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-6 w-full max-w-7xl mx-auto p-2 relative z-10">

                            {/* vehicle cards */}

                            {

                                currentDisplayedVehicles.map((vehicles) => (


                                    <div key={vehicles.id} className="flex flex-col w-full bg-white/5 border border-white/10 backdrop-blur-xl max-w-92 rounded-[24px] shadow-2xl hover:shadow-[0_0_30px_rgba(112,37,106,0.2)] hover:border-[#70256A]/50 transition-all duration-500 overflow-hidden vehicleCards group">

                                        {/* image div */}

                                        <div className="flex w-full relative overflow-hidden h-60">

                                            <Image src={vehicles.imagePath && vehicles.imagePath.length > 0 ? `/uploads/images/vehicles/${vehicles.imagePath[0]}` : "/images/hondacivic.avif"} fill={true} alt="vehicle image" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"></Image>
                                            
                                            <div className="absolute inset-0 bg-linear-to-t from-[#090C15] via-transparent to-transparent opacity-80" />

                                            {/* availability */}

                                            <div className={`absolute top-4 right-4 px-3 py-1.5 text-[9px] tracking-widest uppercase font-bold rounded-full text-white backdrop-blur-md shadow-lg ${vehicles.status === 'In Stock' ? 'bg-green-500/20 border border-green-500/50 text-green-300' : 'bg-red-500/20 border border-red-500/50 text-red-300'}`}>

                                                {vehicles.status}

                                            </div>

                                            {/* availability */}

                                        </div>

                                        {/* image div */}

                                        {/* card body */}

                                        <div className="flex flex-col p-6 w-full gap-5 h-full relative z-10 -mt-5">

                                            {/* title */}

                                            <div className="flex flex-col w-full items-center">

                                                <span className="font-sync font-bold text-white text-[24px] uppercase tracking-wide drop-shadow-md">{vehicles.vehicleName}</span>

                                            </div>

                                            {/* description */}

                                            <p className="text-slate-400 text-[13px] leading-relaxed font-jakarta line-clamp-2">{vehicles.vehicalDesc}</p>

                                            {/* specification */}

                                            <div className="grid grid-cols-2 gap-3 mt-2 bg-white/5 p-4 rounded-[12px] border border-white/5 w-full">

                                                <div className="flex flex-col w-full">

                                                    <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-0.5">Year</span>
                                                    <span className="text-slate-100 text-[13px] font-sync font-bold tracking-wider">{vehicles.manufactureYear}</span>

                                                </div>

                                                <div className="flex flex-col">

                                                    <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-0.5">Capacity</span>
                                                    <span className="text-slate-100 text-[13px] font-sync font-bold tracking-wider">{vehicles.capacity}</span>

                                                </div>

                                                <div className="flex flex-col w-full">

                                                    <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-0.5">Brand</span>
                                                    <span className="text-slate-100 text-[13px] font-sync font-bold tracking-wider">{vehicles.brand}</span>

                                                </div>

                                                <div className="flex flex-col w-full">

                                                    <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-0.5">Model</span>
                                                    <span className="text-slate-100 text-[13px] font-sync font-bold tracking-wider">{vehicles.modelName}</span>

                                                </div>

                                                <div className="flex flex-col col-span-2 mt-1">

                                                    <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-0.5">Available Stock</span>
                                                    <span className="text-[#A781A2] text-[13px] font-sync font-bold tracking-wider">{vehicles.vehicleQuantity} UNITS</span>

                                                </div>

                                            </div>

                                            {/* more details section */}

                                            <Link href={{ pathname:`vehicles/singleVehicleView/${vehicles.id}`, query:{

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

                                                } }} className="flex flex-row justify-center items-center bg-[#70256A]/10 border border-[#70256A]/30 px-4 py-3.5 gap-2 cursor-pointer rounded-[10px] w-full mt-auto hover:bg-[#70256A] hover:border-[#70256A] transition-all duration-300 text-white text-[12px] uppercase tracking-widest font-bold font-sync group/btn">

                                                More Details <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>

                                            </Link>

                                            {/* more details section */}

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

                            <div className="mt-8 w-full flex justify-center mb-16 font-jakarta relative z-10">

                                <Pagination>

                                    <PaginationContent className="gap-2 sm:gap-4 flex-wrap justify-center">

                                        {/* prev btn */}

                                        <PaginationItem>

                                            <PaginationPrevious onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} className="hover:bg-[#70256A] text-slate-300 hover:text-white border border-white/10 bg-white/5 transition-colors cursor-pointer" />

                                        </PaginationItem>

                                        {/* prev btn */}

                                        {/* number */}

                                        {

                                            Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (

                                                <PaginationItem key={pageNumber} className="inline-block">

                                                    <PaginationLink onClick={() => setCurrentPage(pageNumber)} isActive={currentPage === pageNumber} className={`cursor-pointer transition-all duration-200 rounded-lg border ${currentPage == pageNumber ? "bg-[#70256A] text-white border-[#70256A] shadow-[0_0_15px_rgba(112,37,106,0.4)]" : "bg-white/5 hover:bg-[#70256A]/50 text-slate-300 hover:text-white border border-white/10 transition-colors"}`}>

                                                        {pageNumber}

                                                    </PaginationLink>

                                                </PaginationItem>

                                            ))

                                        }

                                        {/* number */}

                                        {/* next btn */}

                                        <PaginationItem>

                                            <PaginationNext onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} className={`bg-white/5 hover:bg-[#70256A] text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer ${currentPage === totalPages ? 'opacity-50 pointer-events-none' : ''}`} />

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

export default Vehicles;