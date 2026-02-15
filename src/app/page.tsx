"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function HomePage() {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-neutral-dark dark:text-gray-100 antialiased selection:bg-primary selection:text-black transition-colors duration-300">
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

            <main>
                {/* Hero Section */}
                <section className="relative bg-cream-light dark:bg-background-dark overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367563-12123d815d19?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-5"></div>
                    <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6 max-w-2xl">
                                <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary-dark font-semibold text-sm tracking-wide">PREMIUM HERBAL REMEDIES</span>
                                <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-neutral-dark dark:text-white">
                                    Nature&apos;s Essence, <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">Delivered.</span>
                                </h1>
                                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
                                    Experience the purity of Saudi heritage with our certified organic oils and supplements. Crafted for your holistic wellness.
                                </p>
                                <div className="flex flex-wrap gap-4 pt-4">
                                    <Link href="/shop" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-primary rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-1">
                                        Shop Now
                                    </Link>
                                    <Link href="/shop" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-neutral-dark dark:text-white bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                                        View Collections
                                    </Link>
                                </div>
                            </div>
                            {/* Hero Image Composition */}
                            <div className="relative hidden lg:block">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl -z-10"></div>
                                <div className="relative w-full max-w-md mx-auto aspect-square">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA362mtaID8grrb59mebn3MrNzUbH7PlUSqU2ARdJe7rKBylpReqoVT0G2AQFvc0yu06sFNdmCh7hEjoqKHmWwNDvbUumsjAotemGvgyIdLvfT1e4QjkQcJCteQMBeghhdUUpfdg87UdfdHrDboxd-3Fr6zO_5z2pFleHYNSEQWAz-qfVFZyZq-QmNMRHhaAgpOqhouSpHdWzPlI6soLpHnIf-RX2YnPUeu91NQFBlgFXHgpeKjfVV2KosY6IJJNBjq5Fd21Xhrtyo"
                                        alt="Premium essential oil bottle with natural herbs"
                                        fill
                                        priority
                                        className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 object-cover"
                                    />
                                </div>
                                {/* Floating card */}
                                <div className="absolute bottom-12 -left-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <span className="material-icons">verified</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm dark:text-white">100% Organic</p>
                                        <p className="text-xs text-gray-500">Certified Quality</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                    <div className="container mx-auto px-4 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="flex flex-col items-center text-center space-y-3 group">
                                <div className="w-14 h-14 rounded-full bg-cream-accent dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                    <span className="material-icons text-gray-700 dark:text-gray-300 group-hover:text-black">eco</span>
                                </div>
                                <h3 className="font-bold text-sm lg:text-base dark:text-white">100% Organic</h3>
                                <p className="text-xs text-gray-500 max-w-[120px]">Sourced directly from nature without additives</p>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3 group">
                                <div className="w-14 h-14 rounded-full bg-cream-accent dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                    <span className="material-icons text-gray-700 dark:text-gray-300 group-hover:text-black">mosque</span>
                                </div>
                                <h3 className="font-bold text-sm lg:text-base dark:text-white">Saudi Heritage</h3>
                                <p className="text-xs text-gray-500 max-w-[120px]">Rooted in traditional Arabian medicine</p>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3 group">
                                <div className="w-14 h-14 rounded-full bg-cream-accent dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                    <span className="material-icons text-gray-700 dark:text-gray-300 group-hover:text-black">local_shipping</span>
                                </div>
                                <h3 className="font-bold text-sm lg:text-base dark:text-white">Fast Delivery</h3>
                                <p className="text-xs text-gray-500 max-w-[120px]">Express shipping across the Kingdom</p>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3 group">
                                <div className="w-14 h-14 rounded-full bg-cream-accent dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                    <span className="material-icons text-gray-700 dark:text-gray-300 group-hover:text-black">verified_user</span>
                                </div>
                                <h3 className="font-bold text-sm lg:text-base dark:text-white">Secure Payment</h3>
                                <p className="text-xs text-gray-500 max-w-[120px]">100% secure checkout process</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories Grid */}
                <section className="py-20 container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 dark:text-white">Shop by Category</h2>
                        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <Link href="/shop" className="group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-md block">
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAByjHGNO-E0bDg2_01WJLay7ndlsmdn--betwj_-yU5hK8WionOSyOwKcwy90ehjn96aU0smCKhizHm71Di39M3H20ulQ9Y0_mnAvvSqBEcyTKtkaKfAnfRwwh1sjYuHFFYIzua-jl6Lq3iYzBtqcjLsSS1yUtoeVwKqE5edPgoeitpso2PP53lChZzurPBfiiulKU6-nEb9WWp9p_tENyqoQCPCabSj7M_Woaw6XHIEg94mzSJ6Jh49Na57O-_VMb2zsmxkcvx3M"
                                alt="Essential oils bottles"
                                fill
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <h3 className="text-2xl font-bold text-white mb-1">Pure Oils</h3>
                                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">Explore our collection of cold-pressed oils.</p>
                                <span className="inline-flex items-center text-primary font-semibold text-sm">
                                    View Products <span className="material-icons text-sm ml-1 group-hover:ml-2 transition-all">arrow_forward</span>
                                </span>
                            </div>
                        </Link>
                        {/* Card 2 */}
                        <Link href="/shop" className="group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-md block">
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4WrSHpY9ujWyewyES1XH_D92bT9qO4F8lColni7M8MIBa8Z4d-bi9gLjJIzvSF7EBGuSq2mhU3XIiDnGFUGR3t3YPIdrPtMLd3mdKW4EEk93c2gSfNVFkzo-41CaZT1j-Hf3c2fxTY7Mu1V7MXdNrv_OxNuFB2WIRHVz8nYyUEPIgpoEulnJa6m38Pw1mnXF67heipSpB4-mCaN_a9JspYwjOOjYOwe7O1sgAoe7WCI_Fkgg5bOQNe-yHNs0llxrtTm4xdUaZX-U"
                                alt="Natural supplements and herbs"
                                fill
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <h3 className="text-2xl font-bold text-white mb-1">Supplements</h3>
                                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">Boost your health naturally.</p>
                                <span className="inline-flex items-center text-primary font-semibold text-sm">
                                    View Products <span className="material-icons text-sm ml-1 group-hover:ml-2 transition-all">arrow_forward</span>
                                </span>
                            </div>
                        </Link>
                        {/* Card 3 */}
                        <Link href="/shop" className="group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-md block">
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL2oNCwfJCzJR8HLSB7u_t-oesPSVItZHkvy_m9y6xDj-JJ0JIdNYXiBln5jAbn5jrJSgdXGOGImCjEH7bQ83Po6uLm54uKnCQ_sJv31zISFq9ky6EPHNykWK_5Q4aLz1e75_W6YhbzKkJ2iweORX4-xV-7DL9NdksyFvepJJdfg04EUo8-qwJ8dD-WFkInsTjeShZmmZYN-uxmGsJnIaWkD5adnRfPFM1vBLaww4MxM5ZWtEW_rQmeolfIFDG0Im44HPmA0lFGg0"
                                alt="Natural skincare cream"
                                fill
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <h3 className="text-2xl font-bold text-white mb-1">Skincare</h3>
                                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">Radiant skin with nature's touch.</p>
                                <span className="inline-flex items-center text-primary font-semibold text-sm">
                                    View Products <span className="material-icons text-sm ml-1 group-hover:ml-2 transition-all">arrow_forward</span>
                                </span>
                            </div>
                        </Link>
                    </div>
                </section>

                {/* Trending Products */}
                <section className="py-20 bg-cream-accent dark:bg-background-dark/50">
                    <div className="container mx-auto px-4 lg:px-8">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-bold dark:text-white">Trending Products</h2>
                                <p className="text-gray-500 mt-2">Discover our most loved herbal solutions.</p>
                            </div>
                            <Link href="/shop" className="hidden md:flex items-center text-sm font-semibold hover:text-primary transition-colors dark:text-white">
                                View All <span className="material-icons text-sm ml-1">arrow_forward</span>
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Product Card 1 */}
                            <div className="bg-white dark:bg-gray-900 rounded-lg p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-transparent hover:border-primary/20">
                                <div className="relative bg-cream-light dark:bg-gray-800 rounded-lg h-64 overflow-hidden mb-4">
                                    <span className="absolute top-2 left-2 bg-black text-primary text-[10px] font-bold px-2 py-1 rounded z-10 uppercase tracking-wide">Best Seller</span>
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6cODByX0xkVVFmTgg2IyYbV20EMd2AX1tSLpq_TunrTU5O19iWh1Oz4G4CUGwxiU5MTy1OgGTIbOYviCYWZfVt2I2GngoIgX6Z_tySaDeeNZmKllmUEpvMBSxqCosUzC7tHVJ4wpJnLZh3OkX0Rsrj7vEqZqTfdf2zfZxt-37i6Txd4030Ge9_2makgwZYHcs7k3u_1yIiYALsrDxn5kQPupjXLtJnuoE9vtRe2jw9dlvmCFBqwr6jrCVK4JcRld1-IkCs-zleMY"
                                        alt="Bottle of Black Seed Oil"
                                        fill
                                        className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Quick actions */}
                                    <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">favorite</span>
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">visibility</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center text-yellow-400 text-xs">
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="text-gray-400 ml-1">(45)</span>
                                    </div>
                                    <Link href="/product" className="font-bold text-lg dark:text-white group-hover:text-primary transition-colors block">Royal Black Seed Oil</Link>
                                    <p className="text-gray-500 text-sm line-clamp-1">Cold pressed, 100% organic Ethiopian seeds.</p>
                                    <div className="flex items-center justify-between pt-2">
                                        <span className="text-xl font-bold text-neutral-dark dark:text-white">SAR 120</span>
                                        <button className="bg-neutral-dark dark:bg-white dark:text-black text-white p-2 rounded-md hover:bg-primary hover:text-black transition-colors">
                                            <span className="material-icons text-sm">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 2 */}
                            <div className="bg-white dark:bg-gray-900 rounded-lg p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-transparent hover:border-primary/20">
                                <div className="relative bg-cream-light dark:bg-gray-800 rounded-lg h-64 overflow-hidden mb-4">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWYP_DR6o-CaIUOyLCxo853CWx5hlTZfk2tPhjtZRNBRodoFDYqXM1WWftgkVhOAUZ72oajFf4dNVVjjLF3zfAG5WJueSv4DQjBYuLalEklqR1aVe7vAg0c_rhdYSbwgfQuML3BZTH7OjZ_LrmAu1dQZkMRX9HxKrHEihTfa4Qkk6r1Su0yFGUEEfwyScxUVTo3fwGZdMIZUeX-t-xBErpvZCrBXKSrlcL8-xBrPGvmo06XMWa3rVsNyFWDWMrLb20qKGT4LUqMDY"
                                        alt="Organic Honey Jar"
                                        fill
                                        className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">favorite</span>
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">visibility</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center text-yellow-400 text-xs">
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star_half</span>
                                        <span className="text-gray-400 ml-1">(120)</span>
                                    </div>
                                    <Link href="/product" className="font-bold text-lg dark:text-white group-hover:text-primary transition-colors block">Yemeni Sidr Honey</Link>
                                    <p className="text-gray-500 text-sm line-clamp-1">Premium raw honey from Hadramout.</p>
                                    <div className="flex items-center justify-between pt-2">
                                        <span className="text-xl font-bold text-neutral-dark dark:text-white">SAR 350</span>
                                        <button className="bg-neutral-dark dark:bg-white dark:text-black text-white p-2 rounded-md hover:bg-primary hover:text-black transition-colors">
                                            <span className="material-icons text-sm">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 3 */}
                            <div className="bg-white dark:bg-gray-900 rounded-lg p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-transparent hover:border-primary/20">
                                <div className="relative bg-cream-light dark:bg-gray-800 rounded-lg h-64 overflow-hidden mb-4">
                                    <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded z-10 uppercase tracking-wide">Sale -20%</span>
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ_h9s7-GkWzGJssiOTSMq7uYKweI7jxUR6fY_yvCeqniKzJm_0j1llcOdiDMjfxGHTXr95B23MYG0ZWAF0Znlki4tZtwLUDjku2QswDPsxHH-2tLpf8zyGk2YZWjYnqJZ_XugLLErho8ByPxTJVnKFjaDpj3OOu3spUbmw9I2oTBMOfMOwkepxChzN7EpjjisP3qhyeSY6fO2aW6gmXwwJ65bJn5WQ1lLOcmZDqQBmI9Nr3bf4Gd9OuiYIzkJJ3-71n3vSSOGonc"
                                        alt="Herbal Tea Box"
                                        fill
                                        className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">favorite</span>
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">visibility</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center text-yellow-400 text-xs">
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px] text-gray-300">star</span>
                                        <span className="text-gray-400 ml-1">(28)</span>
                                    </div>
                                    <Link href="/product" className="font-bold text-lg dark:text-white group-hover:text-primary transition-colors block">Calming Chamomile</Link>
                                    <p className="text-gray-500 text-sm line-clamp-1">Organic tea blend for relaxation.</p>
                                    <div className="flex items-center justify-between pt-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl font-bold text-neutral-dark dark:text-white">SAR 45</span>
                                            <span className="text-sm text-gray-400 line-through">SAR 56</span>
                                        </div>
                                        <button className="bg-neutral-dark dark:bg-white dark:text-black text-white p-2 rounded-md hover:bg-primary hover:text-black transition-colors">
                                            <span className="material-icons text-sm">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 4 */}
                            <div className="bg-white dark:bg-gray-900 rounded-lg p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-transparent hover:border-primary/20">
                                <div className="relative bg-cream-light dark:bg-gray-800 rounded-lg h-64 overflow-hidden mb-4">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmR_0YwxOnqiAFAmHZExOtcibluz58z6dKKs7uXY3EHTvs7JdeOw1M6-5fR5Ksjx2BO0Oxwa3_9BX-BgZnO199RnG2ppjzB-K3mzRRSl9Bj0WNWiUwgW67TfEIvlX2AJVxiENoyARoz_oztydpxp9DlIvb2krzc69Nkurgwqe_c9sbuB84D2zHFoXYuWiQF29CRlr6C7BpcldQoSy48OYhKiGg3v6KKaxKzpt4PeWoS2P8-BW15aP9Cn1yz1vpGBWeX1WEv5U2Wyg"
                                        alt="Argan Oil Bottle"
                                        fill
                                        className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">favorite</span>
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-primary hover:text-black transition-colors text-gray-500 dark:text-gray-200">
                                            <span className="material-icons text-sm">visibility</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center text-yellow-400 text-xs">
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="material-icons text-[14px]">star</span>
                                        <span className="text-gray-400 ml-1">(89)</span>
                                    </div>
                                    <Link href="/product" className="font-bold text-lg dark:text-white group-hover:text-primary transition-colors block">Moroccan Argan Oil</Link>
                                    <p className="text-gray-500 text-sm line-clamp-1">Liquid gold for hair and skin.</p>
                                    <div className="flex items-center justify-between pt-2">
                                        <span className="text-xl font-bold text-neutral-dark dark:text-white">SAR 180</span>
                                        <button className="bg-neutral-dark dark:bg-white dark:text-black text-white p-2 rounded-md hover:bg-primary hover:text-black transition-colors">
                                            <span className="material-icons text-sm">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 text-center md:hidden">
                            <Link href="/shop" className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:border-gray-700">
                                View All Products
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                    <div className="container mx-auto px-4 lg:px-8 relative z-10">
                        <h2 className="text-3xl font-bold text-center mb-16 dark:text-white">What Our Customers Say</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Review 1 */}
                            <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl relative shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute -top-4 left-8">
                                    <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-full shadow-lg">
                                        <span className="material-icons text-black text-lg">format_quote</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 italic mb-6">&quot;The quality of the black seed oil is unmatched. I&apos;ve tried many brands, but ABUJAWAD is truly authentic. Shipping to Riyadh was incredibly fast.&quot;</p>
                                <div className="flex items-center gap-4">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                        <Image
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-NQPnUuI-Ed33r42aqggU_m8XBuRhwKInapAyPGdqKQbEh-ejHox-RAUrKSGFAPX-JPa_8D7o8IHy9KIkUsoxpbqI0chs1BiE5NmesOaptMGbdYPWhBtIRmch4NkmVhUIQ5NNDqB9rkFCMJstrDkQn-mvKiPiND1q7FmmwHgUirtC_AeDZQaiAJSWSeqkbRKwe-OfBI-6UzR_Li5PXLfxFK6reQKKndK5QByjcrJJMCgUgJukATPuatER6J7TM6OwsAKWf6h_wdM"
                                            alt="Ahmed Al-Sayed"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm dark:text-white">Ahmed Al-Sayed</h4>
                                        <p className="text-xs text-gray-500">Riyadh, KSA</p>
                                    </div>
                                </div>
                            </div>
                            {/* Review 2 */}
                            <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl relative shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute -top-4 left-8">
                                    <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-full shadow-lg">
                                        <span className="material-icons text-black text-lg">format_quote</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 italic mb-6">&quot;I love the organic skincare range. The face serum has done wonders for my skin. Highly recommended for anyone looking for natural beauty products.&quot;</p>
                                <div className="flex items-center gap-4">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                        <Image
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyXkmBjduBMehP6FUAID3MwR5mrHhPBwbPwSw8pz0NQfGmMJDktksjPLEgxrHde0mjGJ6ujQZWlpjSuN3LIKKdBgkx2CFKozXHgsI54tuAGYeUvaGTfU1QlucR9KG3wgi5GuE2Y2LLWf7toIQdHyDEffYUC2aLTGoGetIN9HwXc9WJtalA33VHZEcWUXuCN4Z7r1xKI4t1cFzG5NNaY6dEplEyDKfTtbo_MwRXp4hxm5vA9HL0st5fvPn8BuBs8esfxyR6a7ZNx1Y"
                                            alt="Fatima Khalil"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm dark:text-white">Fatima Khalil</h4>
                                        <p className="text-xs text-gray-500">Jeddah, KSA</p>
                                    </div>
                                </div>
                            </div>
                            {/* Review 3 */}
                            <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl relative shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute -top-4 left-8">
                                    <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-full shadow-lg">
                                        <span className="material-icons text-black text-lg">format_quote</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star</span>
                                    <span className="material-icons text-sm">star_half</span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 italic mb-6">&quot;Excellent customer service and packaging. The honey tastes pure and rich. Will definitely be ordering again for my family.&quot;</p>
                                <div className="flex items-center gap-4">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                        <Image
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiV9FiHWJ3In4inGXuhxWd4b5OhlZWEI_5kShB_RLoFC_TiE-GMb8Jof1NbDNan6RX8vDO5H9TIvIqgOvev57X1jgw0lGdMQmSUHu850NigoNCuxNM7oNgVTLxlvcReoghbVoTnMeft4vxMqS3GA_XSaewKzin_4TVFobqeyQNwp8eA-d_QLFRtdVqd9bbjTAjVsynRlP8E1XpgPiiORVz8m17yp1g-HIEnGo1QkkOkk6MlvsCe53ReMvUYweVlcs5ZEIoTgNkiF4"
                                            alt="Omar Hassan"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm dark:text-white">Omar Hassan</h4>
                                        <p className="text-xs text-gray-500">Dammam, KSA</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter CTA */}
                <section className="py-16 bg-neutral-dark dark:bg-black text-white">
                    <div className="container mx-auto px-4 lg:px-8 text-center">
                        <span className="material-icons text-primary text-5xl mb-4">mail_outline</span>
                        <h2 className="text-3xl font-bold mb-4">Join the Wellness Community</h2>
                        <p className="text-gray-400 max-w-lg mx-auto mb-8">Subscribe to receive updates on new arrivals, special offers, and wellness tips tailored for you.</p>
                        <div className="max-w-md mx-auto flex gap-2">
                            <input className="flex-1 rounded-lg border-none bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary h-12 px-4" placeholder="Enter your email address" type="email" />
                            <button className="bg-primary text-black font-bold rounded-lg px-6 hover:bg-white hover:text-black transition-all h-12">Subscribe</button>
                        </div>
                        <p className="text-xs text-gray-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-primary text-2xl">spa</span>
                                <span className="text-xl font-bold tracking-tight dark:text-white">ABUJAWAD</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Providing premium herbal products rooted in tradition and backed by quality. Authentic wellness for the modern lifestyle.
                            </p>
                            <div className="flex gap-4 pt-2">
                                <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">IG</span>
                                </Link>
                                <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">TW</span>
                                </Link>
                                <Link href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">FB</span>
                                </Link>
                            </div>
                        </div>
                        {/* Quick Links */}
                        <div>
                            <h4 className="font-bold text-lg mb-6 dark:text-white">Shop</h4>
                            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                                <li><Link href="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Essential Oils</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Natural Supplements</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Organic Skincare</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Bundle Offers</Link></li>
                            </ul>
                        </div>
                        {/* Company */}
                        <div>
                            <h4 className="font-bold text-lg mb-6 dark:text-white">Company</h4>
                            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Store Locator</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            </ul>
                        </div>
                        {/* Contact Info */}
                        <div>
                            <h4 className="font-bold text-lg mb-6 dark:text-white">Get in Touch</h4>
                            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-primary text-sm mt-0.5">location_on</span>
                                    <span>123 King Fahd Road,<br />Olaya District, Riyadh, KSA</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="material-icons text-primary text-sm">phone</span>
                                    <span>+966 11 234 5678</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="material-icons text-primary text-sm">email</span>
                                    <span>support@abujawad.sa</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-400">© 2023 ABUJAWAD. All rights reserved.</p>
                        <div className="flex items-center gap-4">
                            {/* Payment Icons Placeholders */}
                            <div className="h-6 w-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
                            <div className="h-6 w-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
                            <div className="h-6 w-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
