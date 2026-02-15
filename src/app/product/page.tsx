"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function ProductPage() {
    const [mainImage, setMainImage] = useState("https://lh3.googleusercontent.com/aida-public/AB6AXuBDw-DhZZRK9h_-bjaRCCpJoR1_gvcL5yd0x1Ei0iP60DCfcoeiCeTBwKQQJSvsRFjKWKaH04HVuaKV0fu5nSxx37iNS0rM7vC8mRnKP6SEwXSw3zTBwn0RRD-ERGFWGua4nSaayOpHLjfv-4Kc8VWHWgNbYI3cvkOxg5AAWv4xJD52LGMzmc-exG7xMRQwh_ZzHtmt_hrM-wwURgK8za1Qlj0g9IGkmbMh0ljDlFdP23iklRIJcbbqsERfkF-L4sG9rTPx9Rl0pFU");

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 min-h-screen flex flex-col">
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

            {/* Breadcrumbs */}
            <div className="container mx-auto px-4 lg:px-8 py-4">
                <nav className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    <ol className="list-none p-0 inline-flex">
                        <li className="flex items-center">
                            <Link href="/" className="hover:text-primary">Home</Link>
                            <span className="mx-2 material-symbols-outlined text-base">chevron_right</span>
                        </li>
                        <li className="flex items-center">
                            <Link href="/shop/essential-oils" className="hover:text-primary">Herbal Oils</Link>
                            <span className="mx-2 material-symbols-outlined text-base">chevron_right</span>
                        </li>
                        <li className="flex items-center text-gray-900 dark:text-white font-semibold">
                            Black Seed Oil (Cold Pressed)
                        </li>
                    </ol>
                </nav>
            </div>

            {/* Main Content */}
            <main className="flex-grow container mx-auto px-4 lg:px-8 py-6 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Image Gallery */}
                    <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4">
                        {/* Thumbnails */}
                        <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-y-auto hide-scrollbar lg:h-[600px] lg:w-24 shrink-0">
                            {[
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuBa1EmP9WZgvc_kiVAM-6cTYQmFwWivDctC1ADCY7KU2pSAG3JLHQx6z7WOmAmLkfpgBY7gfeiBcLx3LAIaMlSiUuGpvbcLgGx18zJiPv-ruvnDgOB1K5lPFf1u2YIBQ7b81qLbo3ILOzK4Po5e1_n6zE48euf_jYrBNJRpS8KJm3iOBn4XmSEkESCkD6Zrv5CAAMy9G5HNMFLdqdTuGGhqSg1KLqOfPTO8syPJu7MUB0HtNAiArV5AkITbQLD2p1qLG2jgB04joh8",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuB2nUL4rLt--3slJ1uzv8VzfJ9Rc2oLtta10J1k4t7ELsIgKn00wh8GaSUitzyzPEbjyQNLqXakDWg-TT7oI15dlO0NMybBfo4TsrFYeYzoHd__MruUQRBFxCr01gHD_9hEj7HBUX8ys6SDmmHFqGeM3T3JeLqqQKwhu4BwHxI0G2nhnuNhFO-l0rDo3sPuDjKFM4Nn4-Tzp187HJlwQIjhCfWZWc79FkXnFNEnAij2KwNJNM6xceepIhl77fXzbC4nMJDycbkuWcg",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuAhTiQZkxHYdLzQrE7Zn3SOb-B2BZjHeOph6xByy8R0Du_7lC1NpGb5AGSo_PdWfw836nzolONjJj-reBByMprqw0K7jXyK_omkQKCFn2NHiKiFTYZzVKOm-5aE_Ucd2zoAxT9TFTW4KtlHv_25Uxz1Z4yIpMYo3yjgLDJ-p_pUoHmwx-4-MJJ7Cn24h8IkxGcEq-3qT0YhZmJ9wCwceUT1E0Q0jWiDAO-YduwCGCz-xs-xYJv-dM4Cpcrx7nCdF7sZ7_YmAr0fcQQ",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuBY64cruzjO7zkOs6icm8IxxPVncu_YZajS4WKkii9J-Y7xP6xdOQ2NrSA5KF_y4L6xCx8ZBc3d58m6HwTFIBnBwFpeK1jxZ2k601_AGEfX9kcE1v1xrjVUZE9U91X4n1Hh-6dQMs2BVZh-_Fa0NIvCFPs8mdZYnHY7sPt_n6CfPdocC_MhibUVkkTPu2D5BzrPJizPPmjkjJ8DTbn2nS6hoLYdlr7nYYBcwndQSfxyUdMv12fnoiZa0roFmN-aVdfMphVdJDCQPjc"
                            ].map((src, index) => (
                                <button
                                    key={index}
                                    onClick={() => setMainImage(src)}
                                    className={`border-2 rounded-xl overflow-hidden aspect-square relative w-20 lg:w-full shrink-0 ${mainImage === src ? 'border-primary' : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'}`}
                                >
                                    <Image
                                        src={src}
                                        alt={`Thumbnail ${index + 1}`}
                                        fill
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                        {/* Main Image */}
                        <div className="flex-grow bg-white dark:bg-[#0a160a] rounded-2xl overflow-hidden relative group h-[400px] lg:h-[600px] shadow-sm">
                            <Image
                                src={mainImage}
                                alt="Main Product"
                                fill
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-zoom-in"
                            />
                            <div className="absolute top-4 left-4 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                Best Seller
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Product Details */}
                    <div className="lg:col-span-5 flex flex-col">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">SKU: ABJ-BSO-100</span>
                            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">Organic Certified</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-bold mb-2 text-gray-900 dark:text-white leading-tight">
                            Premium Organic Black Seed Oil
                        </h1>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex text-primary">
                                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                                <span className="material-symbols-outlined text-[20px] fill-current">star_half</span>
                            </div>
                            <a href="#reviews" className="text-sm text-gray-500 hover:text-primary underline decoration-dotted">4.8 (124 Reviews)</a>
                        </div>
                        <div className="mb-8">
                            <div className="flex items-baseline gap-3">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white">SAR 85.00</span>
                                <span className="text-lg text-gray-400 line-through">SAR 100.00</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Price includes VAT. Free shipping on orders over SAR 200.</p>
                        </div>
                        {/* Variant Selector */}
                        <div className="mb-6">
                            <span className="block text-sm font-semibold mb-3">Select Size</span>
                            <div className="flex flex-wrap gap-3">
                                <button className="px-6 py-3 border-2 border-primary bg-primary/5 text-primary-dark font-medium rounded-lg">100ml</button>
                                <button className="px-6 py-3 border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary rounded-lg transition-colors">250ml</button>
                                <button className="px-6 py-3 border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary rounded-lg transition-colors">500ml</button>
                            </div>
                        </div>
                        {/* Actions */}
                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <div className="col-span-1 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-between px-2">
                                <button className="text-gray-500 hover:text-primary p-1">
                                    <span className="material-symbols-outlined text-lg">remove</span>
                                </button>
                                <span className="font-semibold text-lg">1</span>
                                <button className="text-gray-500 hover:text-primary p-1">
                                    <span className="material-symbols-outlined text-lg">add</span>
                                </button>
                            </div>
                            <button className="col-span-3 btn-primary text-black rounded-lg py-3.5 flex items-center justify-center gap-2 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transform active:scale-[0.98] transition-all">
                                <span className="material-symbols-outlined">shopping_cart</span>
                                Add to Cart
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <button className="col-span-1 bg-gray-900 dark:bg-white text-white dark:text-black rounded-lg py-3 font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors transform active:scale-[0.98]">
                                Buy Now
                            </button>
                            <button className="col-span-1 border border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 rounded-lg py-3 flex items-center justify-center gap-2 font-semibold transition-colors">
                                {/* Whatsapp Logo */}
                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbH_jWaKBtDpZQa8dRlPU4msYw-TJmG-X0ZmFn5dG6SdNlbuOM4Ais7Zp2Jq-V0sPYWNVuu7o6AszBZtbQJb71Y513igrJctHp27rYnKQfLt4ZYWKSPIGuyhtEorVUyERlcPMQwpCSmVeG9Wzk3FbgxSYrK6nwj61dqJXtvjFPoRPMbhVJnbNbyGPjPQORnCWu5CW4g6CSjpWnkh9WrK7ileD8fqkaxuxG2MR7qvx8hnM9UOaBM5dlVs-RQCdU6g9SjjMXD6EHNVc" alt="WhatsApp" width={20} height={20} className="w-5 h-5" />
                                Inquire on WhatsApp
                            </button>
                        </div>
                        {/* Trust Signals */}
                        <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-100 dark:border-gray-800">
                            <div className="flex flex-col items-center text-center gap-2">
                                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                                <span className="text-xs text-gray-600 dark:text-gray-400">100% Authentic<br />Saudi Made</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 border-l border-gray-100 dark:border-gray-800">
                                <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
                                <span className="text-xs text-gray-600 dark:text-gray-400">Fast Delivery<br />Within KSA</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 border-l border-gray-100 dark:border-gray-800">
                                <span className="material-symbols-outlined text-primary text-3xl">eco</span>
                                <span className="text-xs text-gray-600 dark:text-gray-400">Pure & Natural<br />Ingredients</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabbed Information Section */}
                <div className="mt-20 max-w-5xl mx-auto">
                    <div className="border-b border-gray-200 dark:border-gray-700">
                        <nav aria-label="Tabs" className="-mb-px flex space-x-8">
                            <a href="#" className="border-primary text-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm lg:text-base">
                                Description
                            </a>
                            <a href="#" className="border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm lg:text-base">
                                Ingredients & Sourcing
                            </a>
                            <a href="#" className="border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm lg:text-base">
                                Usage Instructions
                            </a>
                            <a href="#" className="border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm lg:text-base">
                                Reviews (124)
                            </a>
                        </nav>
                    </div>
                    <div className="py-8 text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Pure Healing from Nature's Heart</h3>
                        <p>
                            Experience the timeless remedy of the ancient world with ABUJAWAD's Premium Black Seed Oil. Cold-pressed from the finest Ethiopian Nigella Sativa seeds, our oil retains maximum potency, delivering a rich source of Thymoquinone (TQ), essential fatty acids, and antioxidants.
                        </p>
                        <p>
                            Known as "The Seed of Blessing" in Arabic tradition, black seed oil has been used for centuries to support immune health, improve digestion, and enhance hair and skin vitality. Our careful extraction process ensures that no heat or chemicals alter the oil's natural molecular structure, providing you with a raw, unfiltered, and therapeutic-grade product.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 mt-4 marker:text-primary">
                            <li><strong>Immune Support:</strong> Rich in antioxidants to boost your body's natural defenses.</li>
                            <li><strong>Digestive Health:</strong> Aids in soothing the digestive tract and reducing bloating.</li>
                            <li><strong>Hair & Skin:</strong> apply topically to nourish dry skin and strengthen hair follicles.</li>
                            <li><strong>100% Natural:</strong> No additives, preservatives, or artificial colors. Just pure oil.</li>
                        </ul>
                    </div>
                </div>

                {/* Related Products */}
                <div className="mt-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">You May Also Like</h2>
                        <a href="#" className="text-primary hover:text-primary-dark font-medium text-sm flex items-center">
                            View All <span className="material-symbols-outlined text-lg ml-1">arrow_forward</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Product Card 1 */}
                        <div className="bg-white dark:bg-[#0a160a] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-gray-100 dark:border-gray-800">
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRu2J-HvxPnBNqHFTNfN5Q0Tr6gWtAte6aNY8Vr-rcSn4Xy1-NmAqP9xB-gel_LPAYXgXvHROfLlrBROQ1BB-XrY_g44INM2naO6QRCKhg7crH0Ev9_Z0EgixgCNd00kgUczrYuxjIfb21wPDNXp5n4Dvn2ImTPW6Q79pvzqv8u3hICivtuJsVf8WFzMyUxmQMHpGD8GSh-S3iEE2d8Xsh4BPhXUzLnlmOYbp-gOBh1VBWxZbIPe_4Wkexm292PKwTGOj-Mqsd2sQ" alt="Moroccan Argan Oil" fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg text-primary hover:bg-primary hover:text-black transition-colors">
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                                    <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-1">4.9</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Moroccan Argan Oil</h3>
                                <p className="text-xs text-gray-500 mb-3">For Hair & Skin - 50ml</p>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-gray-900 dark:text-white">SAR 120.00</span>
                                </div>
                            </div>
                        </div>
                        {/* Product Card 2 */}
                        <div className="bg-white dark:bg-[#0a160a] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-gray-100 dark:border-gray-800">
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGPOIEA7PN_CUZ3rDjHrW__4ggHClgxGtpnONI0tCcO8pa5IF5xE3jUnKT4Hn6g0_arqpzQ2a185z3JogKGgxXVeDaLJQnolw5R1_n5NPcsrbgnNW4snGyflOAejEJ1kzn8a6eOVWzQCLwls4skjfk8rgYbZsNLZXLUJDK1GGojyNLrLav73y-yLuLKfJE2wM9-Dd9tIRSZTfnsBNI19P-Yz1xRhYjjHydAa8_Lob-noMjGBHy3hNBVXXfxOSVEuYY8fHhr_tlnHQ" alt="Calming Chamomile Tea" fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">SALE</div>
                                <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg text-primary hover:bg-primary hover:text-black transition-colors">
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                                    <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-1">4.7</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Calming Chamomile Tea</h3>
                                <p className="text-xs text-gray-500 mb-3">Organic Loose Leaf - 100g</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-900 dark:text-white">SAR 45.00</span>
                                        <span className="text-xs text-gray-400 line-through">SAR 55.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Product Card 3 */}
                        <div className="bg-white dark:bg-[#0a160a] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-gray-100 dark:border-gray-800">
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUi9cArgI5j-8Tb858wteO8T0Jm11XW8mltzJNHbtF-OvJnlHxeQczyDmRHdOQztlrY18sfOSR6mNGc6YU8090C0XKVvO-na0QE_akEssWwIpzqAXkNB3YuCiRWZ3tFeMivBzRlbSKu7uqPU5nOg8dgf8eEIAbaV4uHX9xIBZjVhl2mIfSdqNs1EXu245-dpS-t0l09LOFQjYeQp4RRPn5WwvB2-DiU4d_z8DPBfPsokL1AasCW33KDGi16xNqqFAlwuTf80qK5tM" alt="Sidr Honey (Royal)" fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg text-primary hover:bg-primary hover:text-black transition-colors">
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                                    <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-1">5.0</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Sidr Honey (Royal)</h3>
                                <p className="text-xs text-gray-500 mb-3">Raw Yemeni Honey - 500g</p>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-gray-900 dark:text-white">SAR 350.00</span>
                                </div>
                            </div>
                        </div>
                        {/* Product Card 4 */}
                        <div className="bg-white dark:bg-[#0a160a] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-gray-100 dark:border-gray-800">
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdKPoC-60S_7Cjq_XtR_QtGPJcAaIwkEDYFQd2ScgcuIWp3Kg6ZmSQbA8S2TRpMJeV6rqw7G57DbVJRsojdINCsofqKvSgNjZ0vC6fG-q9VmyZntAlevOW4eewKomcKsMwaszY6hXLjJgnjDROkpiQdNXtO9Imm1q7hLdN65ZAOC3sx0IU6fQEYSrc_s9qlcfOeWi5LYxolLaCeSdZs7JtCIT-_LZmeIayszNBxKuOJCVb7zpPxc_gC5qAC85aUDiEP3K6jySI-Yc" alt="Premium Frankincense" fill className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg text-primary hover:bg-primary hover:text-black transition-colors">
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                                    <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                                    <span className="text-gray-500 dark:text-gray-400 ml-1">4.5</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Premium Frankincense</h3>
                                <p className="text-xs text-gray-500 mb-3">Luban Hojari - 100g</p>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-gray-900 dark:text-white">SAR 95.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-[#0a160a] border-t border-gray-100 dark:border-gray-800 pt-16 pb-8">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-primary text-3xl">spa</span>
                                <span className="text-xl font-bold tracking-tight">ABUJAWAD</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-6">Premium herbal products sourced directly from nature. Dedicated to wellness and purity for the Saudi home.</p>
                            <div className="flex gap-4">
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">IG</span>
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">X</span>
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-black transition-colors">
                                    <span className="text-xs font-bold">Fb</span>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Shop</h4>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-primary">All Products</a></li>
                                <li><a href="#" className="hover:text-primary">Best Sellers</a></li>
                                <li><a href="#" className="hover:text-primary">New Arrivals</a></li>
                                <li><a href="#" className="hover:text-primary">Offers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                                <li><a href="#" className="hover:text-primary">Shipping & Delivery</a></li>
                                <li><a href="#" className="hover:text-primary">Returns</a></li>
                                <li><a href="#" className="hover:text-primary">Track Order</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Newsletter</h4>
                            <p className="text-sm text-gray-500 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Enter your email" className="bg-gray-50 dark:bg-gray-800 border-none rounded-lg px-4 py-2 w-full text-sm focus:ring-2 focus:ring-primary" />
                                <button className="bg-primary text-black font-bold px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors">Join</button>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-gray-400">© 2023 ABUJAWAD. All rights reserved.</p>
                        <div className="flex gap-4">
                            <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWKEbNjJ-61Oj6iVKd7BOHs4AS5Qpt95mCSQacUfbeeIsTvgfJ6tbKe5pIAs52ARcw3NRgyCZ7a6wxvT76GeuxY16bwIMl7e729uElzb9bNKYvO8qb632QxY75pYopAr_6yAEwbxzC4zytCwytfTFTMUYUz9NgE9zwer3B5A6ChQu_1GsbnrQNM298hw9SLfX3vw9QMlO9me7tyy8xXQO0UxviqxQpWk8T04nUZHLr0iWAa1akPZF6bhN8vys3AjOxmQANV0fali0" alt="PayPal" width={40} height={24} className="h-6 w-auto opacity-60 grayscale hover:grayscale-0 transition-all" />
                            <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWDrZf6SUXSd93p_TM0Dync7NktSCVmt9mwYaVDyysFYCYkkWit46R2cym8cvm6oI5mtNDqZ_5P-17Er_7FEp2Lad9gxeccbhPxdIqGrx0nCOIf33igBeHEadGPBX9gFrnIiGF8ovymS-4oivHhqgeNurhj45RWkBsYP4hFPg5Hq9BiX_lnCWHY4GbUqO6nQG1si9DlvXd5jF1fg9YjQD0OfHxXbqQ-SwejalUfn4bXOYhLZs6JGVP0UppUiPy6f0NCbjR7sQ3EcU" alt="Mastercard" width={40} height={24} className="h-6 w-auto opacity-60 grayscale hover:grayscale-0 transition-all" />
                            <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3IQjXhefjvxvxf27__X5JG86tUTJK3C80Oj2xpG2qzkhnOZVu6AF5d63-o4zJ-Dexn5dELZVjG-odnltyX33xsEc4SA-KR6h4U5w7dhNTUCXEvoJ07Gfl-AClTnmhFZA2Xwtcht2nXrX5jOlSCqu88UGrlF26tCC8PKOAFxI837s5wBXyvhYHhrnS1XzDtYGIEmNuRHNbCcYRszdBmoeXPBnPoErhhFBXgq3sZK1VQ98mW7sRgmwGqoI9lBMuPsEdi6YbiZ1YRU8" alt="Visa" width={40} height={24} className="h-6 w-auto opacity-60 grayscale hover:grayscale-0 transition-all" />
                            <div className="h-6 bg-gray-200 dark:bg-gray-700 w-10 rounded opacity-60 flex items-center justify-center text-[8px] font-bold">MADA</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
