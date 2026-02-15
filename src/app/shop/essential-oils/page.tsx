"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function EssentialOilsPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display transition-colors duration-300">
            {/* Sticky Header */}
            <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors">
                {/* Top Bar */}
                <div className="bg-primary text-black text-xs font-semibold py-2 text-center">
                    <p>Free Shipping on orders over SAR 250 | 100% Organic & Halal Certified</p>
                </div>
                {/* Main Nav */}
                <div className="container mx-auto px-4 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <span className="material-icons text-primary text-3xl">spa</span>
                            <span className="text-2xl font-bold tracking-tight text-neutral-dark dark:text-white">ABUJAWAD</span>
                        </div>
                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-8">
                            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
                            <div className="group relative">
                                <Link href="/shop" className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                                    Shop <span className="material-icons text-sm">expand_more</span>
                                </Link>
                                {/* Mega Menu Dropdown */}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white dark:bg-slate-900 shadow-xl rounded-lg border border-gray-100 dark:border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2 p-6 grid grid-cols-3 gap-6 z-50">
                                    <div>
                                        <h4 className="font-bold mb-3 text-primary">Essential Oils</h4>
                                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                            <li><Link href="/shop/essential-oils" className="hover:text-primary">Black Seed Oil</Link></li>
                                            <li><Link href="/shop/essential-oils" className="hover:text-primary">Argan Oil</Link></li>
                                            <li><Link href="/shop/essential-oils" className="hover:text-primary">Lavender Oil</Link></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-3 text-primary">Supplements</h4>
                                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                            <li><Link href="/shop" className="hover:text-primary">Honey Blends</Link></li>
                                            <li><Link href="/shop" className="hover:text-primary">Herbal Capsules</Link></li>
                                            <li><Link href="/shop" className="hover:text-primary">Immunity Boosters</Link></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-3 text-primary">Skincare</h4>
                                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                            <li><Link href="/shop" className="hover:text-primary">Facial Serums</Link></li>
                                            <li><Link href="/shop" className="hover:text-primary">Organic Soaps</Link></li>
                                            <li><Link href="/shop" className="hover:text-primary">Body Scrubs</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About Us</Link>
                            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
                        </nav>
                        {/* Utility Icons */}
                        <div className="flex items-center gap-4">
                            <div className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-1.5 focus-within:ring-2 ring-primary ring-opacity-50 transition-all">
                                <input className="bg-transparent border-none text-sm w-32 focus:w-48 transition-all focus:ring-0 placeholder-gray-500 dark:text-white focus:outline-none" placeholder="Search products..." type="text" />
                                <span className="material-icons text-gray-400 text-sm cursor-pointer hover:text-primary">search</span>
                            </div>
                            <Link href="/login" className="hover:text-primary transition-colors relative">
                                <span className="material-icons">person_outline</span>
                            </Link>
                            <button className="hover:text-primary transition-colors relative">
                                <span className="material-icons">favorite_border</span>
                            </button>
                            <Link href="/shop" className="hover:text-primary transition-colors relative">
                                <span className="material-icons">shopping_bag</span>
                                <span className="absolute -top-1 -right-1 bg-primary text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col mb-10">
                    <nav aria-label="Breadcrumb" className="flex text-sm text-slate-500 mb-4">
                        <ol className="inline-flex items-center space-x-1 md:space-x-2">
                            <li className="inline-flex items-center">
                                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                            </li>
                            <li>
                                <span className="material-icons text-base align-middle">chevron_right</span>
                            </li>
                            <li className="inline-flex items-center">
                                <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
                            </li>
                            <li>
                                <span className="material-icons text-base align-middle">chevron_right</span>
                            </li>
                            <li aria-current="page">
                                <span className="text-slate-900 dark:text-white font-medium">Essential Oils</span>
                            </li>
                        </ol>
                    </nav>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="max-w-3xl">
                            <h1 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-3">Essential Oils</h1>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                                Discover our collection of 100% pure, therapeutic-grade essential oils. Hand-selected for their aromatic potency and restorative properties, each drop captures the pure essence of nature's most healing botanicals.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-slate-500 hidden sm:inline whitespace-nowrap">Sort by:</span>
                            <div className="relative group">
                                <button className="flex items-center justify-between w-48 px-4 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                                    <span className="font-medium">Popularity</span>
                                    <span className="material-icons text-slate-400 text-lg">expand_more</span>
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 py-1 hidden group-hover:block z-20">
                                    <Link href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary">Newest Arrivals</Link>
                                    <Link href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary">Price: Low to High</Link>
                                    <Link href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary">Price: High to Low</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                                Categories
                                <span className="material-icons text-slate-400 text-sm">remove</span>
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">All Products</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Teas & Infusions</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input defaultChecked className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-900 dark:text-white font-medium">Essential Oils</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Honey & Bee Products</span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Price Range</h3>
                            <div className="px-1">
                                <input className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" max="500" min="0" type="range" defaultValue="180" />
                                <div className="flex justify-between items-center mt-4">
                                    <div className="bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">SAR 0</div>
                                    <div className="text-slate-400">-</div>
                                    <div className="bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">SAR 180</div>
                                </div>
                            </div>
                        </div>
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                                Scent Profile
                                <span className="material-icons text-slate-400 text-sm">remove</span>
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Floral & Sweet</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Citrus & Refreshing</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Woody & Earthy</span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Herbaceous</span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                        <div className="pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Ratings</h3>
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer group">
                                    <input className="form-radio h-4 w-4 text-primary focus:ring-primary/50 border-slate-300" name="rating" type="radio" />
                                    <span className="ml-3 flex items-center">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="material-icons text-slate-300 text-sm">star</span>
                                        <span className="text-xs text-slate-500 ml-2">& Up</span>
                                    </span>
                                </label>
                            </div>
                        </div>
                    </aside>

                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Product 1: Lavender */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuACZ0I3VBoCwWWAhb7obKGx86BwrdImdnQcbc8Oft5idNtUHXo_N5G4Lm79bTp_ZLbVHqfWvy50QKsEr6bZOy21zZ6rZhkcpIH03T8mBWl2PlByx6OurQ1wTIHox-zhAI43FrHodgzPU38kQr4CTg1sGLJOsi1CMcDtCA_LT57W-ZQsf6AlEa1Pi5SMJLkKRHFdQIijVf1bBHrI8rFHA5mzxX5XmP70vT_oOrSXzISdKahjLVLYetR2i6PCSmx_K1SuPApcMKrHKxc"
                                        alt="Lavender Essential Oil Bottle"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                    <div className="absolute top-3 left-3 px-2 py-1 bg-primary/20 backdrop-blur-sm rounded text-[10px] font-bold text-green-800 dark:text-green-100 border border-primary/20 uppercase">
                                        Pure Grade
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">4.9 (214)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">French Lavender Essential Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Calming and soothing aromatherapy for better sleep and relaxation.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 65.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-primary text-black rounded-lg hover:bg-primary/90 transition-colors shadow-sm active:scale-95">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product 2: Eucalyptus */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDscKMqKzSlOQ7ptR00QRO3LMp6kd2BoJVVFKa5ePUrJ1-rfHNjhEivu8ofX97BaPLWnnRzR27HI64cnbuMJTxBmz6MuJULa85X-Rh-2TsORLFAb4IzcEiFQLdCZ70N9VAITkzypolvoE3jsgWXeRJSSdwKPGVFedqE1S8GntNXLf0Q9de710v4No4rECdeedN_txyCYN98qJC-LgRt1G1sYievz_uy3Dv_7ZsIWDxrqQBux8tiNCT3A5F81Mr2HQeqGcb4y9e5lMA"
                                        alt="Eucalyptus Essential Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">4.8 (156)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">Australian Eucalyptus Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Invigorating scent that supports respiratory wellness and focus.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 52.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm active:scale-95 group-hover:bg-primary group-hover:text-black">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product 3: Peppermint */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcy19TW5L3wFGjP39gCRQOABy_LUY_q5Xe0K8wybRcEP3KK_497H_RrTx1SVI_9hiOOxv2g-yAxhuk5nTrKhY9J6gZ8hDP19Tg_uPoo8R0TYv6fxC_ZHdGOAjnOhyZ0LKkSXjk-VOG9AGIDE7ijKaSXKC_tv-4eXP-AZlL9z2-fHwq5ILkenizkYSW4WMzC_y9fRlQfGwWyGRdz6hLaanIfRmjXs9gm6_LNEgM5ndEceXBrFXWizymHCAnhmPQRDxeEsakesJAivs"
                                        alt="Peppermint Essential Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">4.7 (98)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">Organic Peppermint Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Cooling and refreshing oil, perfect for energy and mental clarity.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 48.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm active:scale-95 group-hover:bg-primary group-hover:text-black">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product 4: Tea Tree */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuClbjT1SytMyl5AGOyvg6dCr--RMcgd_OUMxahjehCmocIWq1Jq8f7VATvLEvfNr1UPuoI-sNTJB7sCLzbi2s6oZeRTZNl5-M0iTjSp6qwHAxx7u1EYSAa64f0TZ-MESakL8UE-IzURL9nHqTBDZ53TEQw7kYMeZLZPq3WcTCTx06lZRWoHEdXD4FIG-uDDGzaCRe_YRQGa1-hGsO7QVr5CraCGRvnxY1bSOJdPTx_nkisBjG7mmbFHSCqed_XlvoADy5rZpHCg_wg"
                                        alt="Tea Tree Essential Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                    <div className="absolute top-3 left-3 px-2 py-1 bg-red-50 dark:bg-red-900/30 backdrop-blur-sm rounded text-[10px] font-bold text-red-600 dark:text-red-200 border border-red-200 dark:border-red-800 uppercase">
                                        Low Stock
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">5.0 (342)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">Therapeutic Tea Tree Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Powerful cleansing properties for skin health and natural home care.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 75.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm active:scale-95 group-hover:bg-primary group-hover:text-black">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product 5: Frankincense */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnkHsOIr8Aj8RcDzbK90ipnsmPQ3NYC4-fRDHhh9225qGOkMY9hm_fIPiD1QXGVS6zcCUApt-Ui_i79YEV9xYIpyrmgCUP05Le_8Oy53mypepQLpixvHZTkf8dYBblBepRsm6mHVTBlBOUIkCx-DfB3006VJc2ZicWkk9TOok8XFORBC0scHp1XNSdfZd4dzh5anjoAt8tzWINvfnQlxyJMfsa3gEGxC2AFovzIDr4Z1TmlpEIzk_6f16wj85bI04JrDSAlbU6_G4"
                                        alt="Frankincense Essential Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">4.9 (88)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">Premium Frankincense Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Exquisite resinous aroma for meditation and skin rejuvenation.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 125.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm active:scale-95 group-hover:bg-primary group-hover:text-black">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Product 6: Lemongrass */}
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw1hTL3PCvcqJasG0z8zo2aPUXV6oDbLsLL_OXP0XbfVmXJ2RCOOQoVohnRHRP2e8mXHqVqZBN8aOuZU8kg8ki9yJCf95mTRwn4ckWV5P-AQZsWM1SoAwkWelU5xuE31rApsbsIuX8ZuZRd6jxkW4DXT_bCNyGFQFf7wZqq7iu7RzqbacZ2Zng--97d5ZIl1P0CFGk4qtIC1JSQIr7550Dpbwc5lDlV3vZ2aIgfCaX0VhohtzLGc296J9MuhFsOOko6OudUDScKOQ"
                                        alt="Lemongrass Essential Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
                                        <span className="material-icons text-xl">favorite_border</span>
                                    </button>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">star</span>
                                        <span className="text-[10px] text-slate-500 ml-1">4.6 (112)</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors leading-tight">Zesty Lemongrass Oil</h3>
                                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">Bright citrus scent to uplift mood and refresh your environment.</p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white">SAR 45.00</span>
                                            <span className="text-[9px] uppercase text-slate-400 font-medium tracking-wide">Inc. VAT</span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm active:scale-95 group-hover:bg-primary group-hover:text-black">
                                            <span className="material-icons text-lg">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pagination */}
                        <div className="mt-16 flex justify-center">
                            <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                                <Link href="#" className="relative inline-flex items-center rounded-l-md px-3 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 dark:ring-slate-700 dark:hover:bg-slate-800">
                                    <span className="sr-only">Previous</span>
                                    <span className="material-icons text-sm">chevron_left</span>
                                </Link>
                                <Link href="#" aria-current="page" className="relative z-10 inline-flex items-center bg-primary px-4 py-2 text-sm font-semibold text-black focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">1</Link>
                                <Link href="#" className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 dark:text-white dark:ring-slate-700 dark:hover:bg-slate-800">2</Link>
                                <Link href="#" className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 dark:text-white dark:ring-slate-700 dark:hover:bg-slate-800">3</Link>
                                <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-300 focus:outline-offset-0 dark:text-slate-400 dark:ring-slate-700">...</span>
                                <Link href="#" className="relative inline-flex items-center rounded-r-md px-3 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 dark:ring-slate-700 dark:hover:bg-slate-800">
                                    <span className="sr-only">Next</span>
                                    <span className="material-icons text-sm">chevron_right</span>
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-24 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex justify-center items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-black font-bold text-sm">A</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">ABUJAWAD</span>
                    </div>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">Premium herbal wellness direct from nature. Certified organic and therapeutic grade products for your well-being.</p>
                    <div className="flex justify-center gap-8 mb-8 text-sm font-medium text-slate-600 dark:text-slate-400">
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Shipping</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
                    </div>
                    <p className="text-xs text-slate-400">© 2023 ABUJAWAD. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
