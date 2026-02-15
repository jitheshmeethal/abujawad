"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CustomerDashboard() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-200">
            <div className="flex flex-col md:flex-row min-h-screen">
                {/* Sidebar Navigation */}
                <aside className={`w-full md:w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex-shrink-0 ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
                    <div className="p-6 flex items-center justify-between md:justify-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-background-dark font-bold text-lg">A</div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">ABUJAWAD</h1>
                        <button className="md:hidden text-neutral-500" onClick={() => setMobileMenuOpen(false)}>
                            <span className="material-icons">close</span>
                        </button>
                    </div>

                    {/* User Profile Snippet Mobile */}
                    <div className="md:hidden px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center gap-3">
                        <Image alt="Profile Avatar" width={40} height={40} className="w-10 h-10 rounded-full object-cover border-2 border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj8WWbavixl-z92L_Yl98JxT40n5cMgDS_iLV0X7Lx9800OH2wIBNpSoxgIr-JJJghuzQOwb2aYGpa-vIQXWlH2xxF3nMcWs7wXJIAwvdr0wTqDxZGprTOKFWOfW9PDCqK1SGkb7hQKeymEeGnKSTI366rqr7Ci1V37LZwlgvK4x9F079336YEXlJNej1i1chWAaONJMd2oRrQD_qcZj8FjYqS977F8daOJzspZg2vkTSkxLwwR5ZO2hTNFDtopqj0ItkWlZao9LM" />
                        <div>
                            <p className="text-sm font-semibold text-neutral-900 dark:text-white">Ahmed Al-Sayed</p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">ahmed@example.com</p>
                        </div>
                    </div>

                    <nav className="mt-4 px-4 space-y-1">
                        <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg bg-primary/10 text-primary-dark dark:text-primary transition-colors">
                            <span className="material-icons text-xl">dashboard</span>
                            Dashboard
                        </Link>
                        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                            <span className="material-icons text-xl">shopping_bag</span>
                            My Orders
                        </Link>
                        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                            <span className="material-icons text-xl">favorite_border</span>
                            Wishlist
                        </Link>
                        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                            <span className="material-icons text-xl">place</span>
                            Addresses
                        </Link>
                        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                            <span className="material-icons text-xl">person_outline</span>
                            Account Details
                        </Link>
                    </nav>

                    <div className="mt-auto p-4 border-t border-neutral-100 dark:border-neutral-800">
                        <Link href="/" className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                            <span className="material-icons text-xl">logout</span>
                            Sign Out
                        </Link>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto">
                    {/* Header */}
                    <div className="md:hidden flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-background-dark font-bold text-lg">A</div>
                            <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">ABUJAWAD</h1>
                        </div>
                        <button className="text-neutral-500" onClick={() => setMobileMenuOpen(true)}>
                            <span className="material-icons">menu</span>
                        </button>
                    </div>

                    <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Welcome back, Ahmed</h2>
                            <p className="text-neutral-500 dark:text-neutral-400 mt-1">Here's what's happening with your herbal wellness journey.</p>
                        </div>
                        {/* Desktop Profile Snippet */}
                        <div className="hidden md:flex items-center gap-4 bg-white dark:bg-neutral-900 p-2 pl-4 pr-2 rounded-full shadow-sm border border-neutral-100 dark:border-neutral-800">
                            <div className="text-right">
                                <p className="text-xs font-bold text-neutral-900 dark:text-white">Ahmed Al-Sayed</p>
                                <p className="text-[10px] text-primary-dark dark:text-primary font-medium">VIP Member</p>
                            </div>
                            <Image alt="Profile Avatar" width={40} height={40} className="w-10 h-10 rounded-full object-cover border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArLhaVeexzv4S-C8Eo_73_eOv_lPsDCFEvuvM4wggGiuYqK7QDKcELymfyavnX0hBgAYBZQfYio7g8oS55YFcHhESqDRn79wVyabb2T6UoW9XMVIRxr-7QmDt-XDtr32zgd0OjhggIseURaX2fNlaDQFGoB_N55jtVMcL7XIl_JhsMLKBTz7wxzazohJNDdbmD54FLPxER-TmuiZZAZtLwMTncwVe1aX2ZHYZ1dHq00GVDRhuSQjZ7A54lLMvgEuSyC-APiGwLUUc" />
                        </div>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {/* Stat Card 1 */}
                        <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-icons text-6xl text-primary">shopping_bag</span>
                            </div>
                            <div className="relative z-10">
                                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Orders</p>
                                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mt-2">24</h3>
                                <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
                                    <span className="text-primary-dark font-medium flex items-center">
                                        <span className="material-icons text-sm">arrow_upward</span> 2
                                    </span>
                                    this month
                                </p>
                            </div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-icons text-6xl text-primary">stars</span>
                            </div>
                            <div className="relative z-10">
                                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Reward Points</p>
                                <h3 className="text-3xl font-bold text-primary-dark dark:text-primary mt-2">1,250</h3>
                                <p className="text-xs text-neutral-500 mt-2">
                                    You are <span className="font-bold text-neutral-800 dark:text-neutral-200">250 pts</span> away from a Free Gift
                                </p>
                            </div>
                        </div>
                        {/* Stat Card 3 */}
                        <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-icons text-6xl text-primary">local_shipping</span>
                            </div>
                            <div className="relative z-10">
                                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Active Shipments</p>
                                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mt-2">2</h3>
                                <p className="text-xs text-neutral-500 mt-2">Arriving within 3 days</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Section */}
                    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 overflow-hidden">
                        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Recent Orders</h3>
                            <Link href="#" className="text-sm font-medium text-primary-dark dark:text-primary hover:underline">View All Orders</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-neutral-50 dark:bg-neutral-800/50 text-neutral-500 dark:text-neutral-400 text-xs uppercase tracking-wider">
                                        <th className="px-6 py-4 font-semibold">Order ID</th>
                                        <th className="px-6 py-4 font-semibold">Date</th>
                                        <th className="px-6 py-4 font-semibold">Product Summary</th>
                                        <th className="px-6 py-4 font-semibold">Status</th>
                                        <th className="px-6 py-4 font-semibold">Total</th>
                                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-sm">
                                    {/* Row 1 */}
                                    <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">#ORD-7382</td>
                                        <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Oct 24, 2023</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 overflow-hidden relative">
                                                    <Image alt="Herbal Oil" fill className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASbOWwIegLXh7LJCMjHlP8hfob24Qhn_7svUIa9FQcTBfaB11Iq1uTeTbvfuA-EUupabT9MSAk6kSzV59eP1O7Em4EoH1ZjXaF8LPHdBz3X-JOQ_br0e9nE8lthizAyWDlPGJT71zkfNN1Auuev1l97irkPG_Nbafrd12b_irBDg49ieXC_N4Ih_wCxyxZ1BohLL5JpMkpXmXorg8Llwg3AvSUe2xgln-YT_mm_MY9xv4fnf-8fyfUgWG-MKKc3TyFI88Ouc8fREM" />
                                                </div>
                                                <span className="text-neutral-700 dark:text-neutral-200 truncate max-w-[150px]">Organic Lavender Oil + 2 others</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary-dark dark:text-primary">
                                                Processing
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">SAR 245.00</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-neutral-400 hover:text-primary-dark dark:hover:text-primary transition-colors">
                                                <span className="material-icons">visibility</span>
                                            </button>
                                        </td>
                                    </tr>
                                    {/* Row 2 */}
                                    <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">#ORD-7310</td>
                                        <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Oct 12, 2023</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 overflow-hidden relative">
                                                    <Image alt="Herbal Tea" fill className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVoW4YG5p8_pU75Cb7MyzPdmOBKhEe2FLIejpD1KYVFcjgzPinNgfhOG8gQnbH_8kK5yv1danJFY2-bHs5c5uRKMg4-tpd43kkgMjZQAKcbnX5INowLTQP9O9wxOCfpgPU_-TRCNCxqdphqns7Usv7RDzfRRL4XAKby3kzuR86E0WnME1pFvdeh8sFHJjfTUAmzUxoS5rmd76fG4fz0U3n2pWiIrjf79RHquusqJtF5jEsyVfekTvygFJ3cI8AKCaPnj6dSox-BfQ" />
                                                </div>
                                                <span className="text-neutral-700 dark:text-neutral-200 truncate max-w-[150px]">Premium Mint Tea Set</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-100">
                                                Shipped
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">SAR 120.00</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-neutral-400 hover:text-primary-dark dark:hover:text-primary transition-colors">
                                                <span className="material-icons">visibility</span>
                                            </button>
                                        </td>
                                    </tr>
                                    {/* Row 3 */}
                                    <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">#ORD-7155</td>
                                        <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Sep 28, 2023</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 overflow-hidden relative">
                                                    <Image alt="Aloe Vera Gel" fill className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9vTKA97a7cHQteyw89SQv7lnPU4qT1glIvPTOAZkGE5AOt6WuaEa_gPh8cq-2mZ60QVpK9xRZvTFIajeo3ETmCVHVujIfNzNCwQbaHcvOhI_OZT2oLmUmNu9aM7jBbwk-yWhDxfRh6R9OMOLe0Q_rYqsPh4dIwAJTiLNx40SXQiIQ9rlT0SEjP53YJj8-LqmMcdKMk92H-w7znesv49ZLSOUE1766fua4GqRSIoF0UhVhedTnNgIfmcHkk6rhuaGRVVssVZXrLyA" />
                                                </div>
                                                <span className="text-neutral-700 dark:text-neutral-200 truncate max-w-[150px]">Pure Aloe Vera Gel</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                                Delivered
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">SAR 85.00</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-neutral-400 hover:text-primary-dark dark:hover:text-primary transition-colors">
                                                <span className="material-icons">visibility</span>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Bottom Widgets Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                        {/* Featured Product / Recommendation */}
                        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 p-6 flex flex-col md:flex-row gap-6 items-center">
                            <div className="w-full md:w-1/3 aspect-square rounded-lg overflow-hidden bg-neutral-100 relative">
                                <Image alt="Wellness Salad" fill className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7zhUz_iJBAj9MJKCQWe-ETBSdoyMRo5orTiCU6926honPpPU5Dgr8_QwuYDcMVxy4-IL0G4BIKTbkUi-eLEPvRCWyQULHtuFxjLKKktBYrGatyysJVaqXnH-DdDpqtypZkLTLkKPVqQqrwgvHmTZ0b93fZuVqD614LzBd3HrJfx_e6_y3z0sZeCaTpZ69bJVMA4GzbE2xrq8eYK4wl-YklRMH5zy1EmN6Pex7FBaQWMEBxYqVUVUbLPn5SDi0ADBYT2pGrUtIv9o" />
                                <div className="absolute top-2 left-2 bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded">New Arrival</div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h4 className="text-lg font-bold text-neutral-900 dark:text-white">Discover the Black Seed Collection</h4>
                                <p className="text-neutral-500 text-sm mt-2 mb-4">Enhance your daily wellness routine with our new premium Black Seed oil extracts, sourced directly from Al-Qassim.</p>
                                <button className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary hover:text-background-dark transition-colors">
                                    Shop Now
                                </button>
                            </div>
                        </div>

                        {/* Address Summary */}
                        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Default Address</h3>
                                <button className="text-sm text-primary-dark dark:text-primary font-medium">Edit</button>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 text-primary">
                                    <span className="material-icons">home</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-neutral-900 dark:text-white">Home (Riyadh)</p>
                                    <p className="text-neutral-500 text-sm mt-1 leading-relaxed">
                                        King Fahd Road, Al Olaya District<br />
                                        Building 45, Floor 3, Apt 12<br />
                                        Riyadh 12214, Saudi Arabia
                                    </p>
                                    <div className="mt-3 flex gap-4 text-xs text-neutral-400">
                                        <span className="flex items-center gap-1"><span className="material-icons text-sm">phone</span> +966 55 123 4567</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
