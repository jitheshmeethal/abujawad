"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function ShopPage() {
    const [priceRange, setPriceRange] = useState(250);

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display transition-colors duration-300">
            <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-black font-bold text-lg">A</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                                ABUJAWAD
                            </span>
                        </div>
                        <div className="hidden md:flex flex-1 max-w-lg mx-8">
                            <div className="relative w-full">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="material-icons text-slate-400">search</span>
                                </div>
                                <input
                                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-colors"
                                    placeholder="Search for herbs, oils, skincare..."
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-2 text-slate-500 hover:text-primary transition-colors relative">
                                <span className="material-icons">favorite_border</span>
                            </button>
                            <button className="p-2 text-slate-500 hover:text-primary transition-colors relative">
                                <span className="material-icons">shopping_bag</span>
                                <span className="absolute top-1 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full">
                                    2
                                </span>
                            </button>
                            <Link
                                href="/login"
                                className="p-2 text-slate-500 hover:text-primary transition-colors hidden sm:block"
                            >
                                <span className="material-icons">person_outline</span>
                            </Link>
                            <button className="md:hidden p-2 text-slate-500">
                                <span className="material-icons">menu</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <nav aria-label="Breadcrumb" className="flex text-sm text-slate-500 mb-6">
                    <ol className="inline-flex items-center space-x-1 md:space-x-2">
                        <li className="inline-flex items-center">
                            <Link href="/" className="hover:text-primary transition-colors">
                                Home
                            </Link>
                        </li>
                        <li>
                            <span className="material-icons text-base align-middle">
                                chevron_right
                            </span>
                        </li>
                        <li aria-current="page">
                            <span className="text-slate-900 dark:text-white font-medium">
                                Shop
                            </span>
                        </li>
                    </ol>
                </nav>
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                            Shop by Category
                        </h2>
                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800 ml-6 hidden md:block"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Link href="/shop/essential-oils" className="group text-center">
                            <div className="relative mx-auto w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg mb-4 category-circle transition-all">
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACZ0I3VBoCwWWAhb7obKGx86BwrdImdnQcbc8Oft5idNtUHXo_N5G4Lm79bTp_ZLbVHqfWvy50QKsEr6bZOy21zZ6rZhkcpIH03T8mBWl2PlByx6OurQ1wTIHox-zhAI43FrHodgzPU38kQr4CTg1sGLJOsi1CMcDtCA_LT57W-ZQsf6AlEa1Pi5SMJLkKRHFdQIijVf1bBHrI8rFHA5mzxX5XmP70vT_oOrSXzISdKahjLVLYetR2i6PCSmx_K1SuPApcMKrHKxc"
                                    alt="Herbal Oils"
                                    fill
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                Herbal Oils
                            </h3>
                            <p className="text-sm text-slate-500">Pure cold-pressed extracts</p>
                        </Link>
                        <Link href="/shop" className="group text-center">
                            <div className="relative mx-auto w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg mb-4 category-circle transition-all">
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuClbjT1SytMyl5AGOyvg6dCr--RMcgd_OUMxahjehCmocIWq1Jq8f7VATvLEvfNr1UPuoI-sNTJB7sCLzbi2s6oZeRTZNl5-M0iTjSp6qwHAxx7u1EYSAa64f0TZ-MESakL8UE-IzURL9nHqTBDZ53TEQw7kYMeZLZPq3WcTCTx06lZRWoHEdXD4FIG-uDDGzaCRe_YRQGa1-hGsO7QVr5CraCGRvnxY1bSOJdPTx_nkisBjG7mmbFHSCqed_XlvoADy5rZpHCg_wg"
                                    alt="Natural Supplements"
                                    fill
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                Supplements
                            </h3>
                            <p className="text-sm text-slate-500">
                                Essential wellness boosters
                            </p>
                        </Link>
                        <Link href="/shop" className="group text-center">
                            <div className="relative mx-auto w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg mb-4 category-circle transition-all">
                                <Image
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcy19TW5L3wFGjP39gCRQOABy_LUY_q5Xe0K8wybRcEP3KK_497H_RrTx1SVI_9hiOOxv2g-yAxhuk5nTrKhY9J6gZ8hDP19Tg_uPoo8R0TYv6fxC_ZHdGOAjnOhyZ0LKkSXjk-VOG9AGIDE7ijKaSXKC_tv-4eXP-AZlL9z2-fHwq5ILkenizkYSW4WMzC_y9fRlQfGwWyGRdz6hLaanIfRmjXs9gm6_LNEgM5ndEceXBrFXWizymHCAnhmPQRDxeEsakesJAivs"
                                    alt="Skincare"
                                    fill
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                Skincare
                            </h3>
                            <p className="text-sm text-slate-500">
                                Botanical beauty treatments
                            </p>
                        </Link>
                    </div>
                </section>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
                            All Products
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Discover our full range of natural remedies
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-500 hidden sm:inline">
                            Sort by:
                        </span>
                        <div className="relative group">
                            <button className="flex items-center justify-between w-48 px-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                                <span className="font-medium">Popularity</span>
                                <span className="material-icons text-slate-400 text-lg">
                                    expand_more
                                </span>
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-100 dark:border-slate-700 py-1 hidden group-hover:block z-10">
                                <Link
                                    href="#"
                                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary"
                                >
                                    Newest Arrivals
                                </Link>
                                <Link
                                    href="#"
                                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary"
                                >
                                    Price: Low to High
                                </Link>
                                <Link
                                    href="#"
                                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary"
                                >
                                    Price: High to Low
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                                Categories
                                <span className="material-icons text-slate-400 text-sm">
                                    remove
                                </span>
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            defaultChecked
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-900 dark:text-white font-medium">
                                            All Products
                                        </span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">
                                            Herbal Oils
                                        </span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">
                                            Supplements
                                        </span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">
                                            Skincare
                                        </span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                                Price Range
                            </h3>
                            <div className="px-1">
                                <input
                                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                                    max="500"
                                    min="0"
                                    type="range"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(Number(e.target.value))}
                                />
                                <div className="flex justify-between items-center mt-4">
                                    <div className="bg-slate-100 dark:bg-slate-800 rounded px-3 py-1 text-sm text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                        SAR 0
                                    </div>
                                    <div className="text-slate-400">-</div>
                                    <div className="bg-slate-100 dark:bg-slate-800 rounded px-3 py-1 text-sm text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                        SAR {priceRange}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                                Herbal Type
                                <span className="material-icons text-slate-400 text-sm">
                                    remove
                                </span>
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">
                                            Black Seed
                                        </span>
                                    </label>
                                </li>
                                <li>
                                    <label className="flex items-center cursor-pointer group">
                                        <input
                                            className="form-checkbox h-4 w-4 text-primary rounded border-slate-300 focus:ring-primary/50 transition duration-150 ease-in-out"
                                            type="checkbox"
                                        />
                                        <span className="ml-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">
                                            Moringa
                                        </span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                        <div className="pb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                                Ratings
                            </h3>
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer group">
                                    <input
                                        className="form-radio h-4 w-4 text-primary focus:ring-primary/50 border-slate-300"
                                        name="rating"
                                        type="radio"
                                    />
                                    <span className="ml-3 flex items-center">
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="material-icons text-slate-300 text-sm">
                                            star
                                        </span>
                                        <span className="text-xs text-slate-500 ml-2">& Up</span>
                                    </span>
                                </label>
                            </div>
                        </div>
                    </aside>
                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <Link href="/product" className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden block">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuACZ0I3VBoCwWWAhb7obKGx86BwrdImdnQcbc8Oft5idNtUHXo_N5G4Lm79bTp_ZLbVHqfWvy50QKsEr6bZOy21zZ6rZhkcpIH03T8mBWl2PlByx6OurQ1wTIHox-zhAI43FrHodgzPU38kQr4CTg1sGLJOsi1CMcDtCA_LT57W-ZQsf6AlEa1Pi5SMJLkKRHFdQIijVf1bBHrI8rFHA5mzxX5XmP70vT_oOrSXzISdKahjLVLYetR2i6PCSmx_K1SuPApcMKrHKxc"
                                        alt="Organic Black Seed Oil"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors pointer-events-auto">
                                        <span className="material-icons text-xl">
                                            favorite_border
                                        </span>
                                    </button>
                                </Link>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="text-xs text-slate-500 ml-1">
                                            4.9 (128)
                                        </span>
                                    </div>
                                    <Link href="/product" className="text-lg font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors block">
                                        Royal Black Seed Oil
                                    </Link>
                                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                                        Immunity support from pure cold-pressed Ethiopian nigella
                                        seeds.
                                    </p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-xl font-bold text-slate-900 dark:text-white">
                                                SAR 85.00
                                            </span>
                                            <span className="text-[10px] uppercase text-slate-400 font-medium tracking-wide">
                                                Inc. VAT
                                            </span>
                                        </div>
                                        <button className="p-2 bg-primary text-black rounded-lg hover:bg-primary/90 transition-colors shadow-sm active:scale-95">
                                            <span className="material-icons">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <Link href="/product" className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden block">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDscKMqKzSlOQ7ptR00QRO3LMp6kd2BoJVVFKa5ePUrJ1-rfHNjhEivu8ofX97BaPLWnnRzR27HI64cnbuMJTxBmz6MuJULa85X-Rh-2TsORLFAb4IzcEiFQLdCZ70N9VAITkzypolvoE3jsgWXeRJSSdwKPGVFedqE1S8GntNXLf0Q9de710v4No4rECdeedN_txyCYN98qJC-LgRt1G1sYievz_uy3Dv_7ZsIWDxrqQBux8tiNCT3A5F81Mr2HQeqGcb4y9e5lMA"
                                        alt="Chamomile Tea"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors pointer-events-auto">
                                        <span className="material-icons text-xl">
                                            favorite_border
                                        </span>
                                    </button>
                                </Link>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="text-xs text-slate-500 ml-1">
                                            4.7 (84)
                                        </span>
                                    </div>
                                    <Link href="/product" className="text-lg font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors block">
                                        Premium Chamomile Flowers
                                    </Link>
                                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                                        Hand-picked organic chamomile for calming herbal infusions.
                                    </p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-xl font-bold text-slate-900 dark:text-white">
                                                SAR 45.00
                                            </span>
                                            <span className="text-[10px] uppercase text-slate-400 font-medium tracking-wide">
                                                Inc. VAT
                                            </span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm">
                                            <span className="material-icons">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
                                <Link href="/product" className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden block">
                                    <Image
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuClbjT1SytMyl5AGOyvg6dCr--RMcgd_OUMxahjehCmocIWq1Jq8f7VATvLEvfNr1UPuoI-sNTJB7sCLzbi2s6oZeRTZNl5-M0iTjSp6qwHAxx7u1EYSAa64f0TZ-MESakL8UE-IzURL9nHqTBDZ53TEQw7kYMeZLZPq3WcTCTx06lZRWoHEdXD4FIG-uDDGzaCRe_YRQGa1-hGsO7QVr5CraCGRvnxY1bSOJdPTx_nkisBjG7mmbFHSCqed_XlvoADy5rZpHCg_wg"
                                        alt="Matcha Powder"
                                        fill
                                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors pointer-events-auto">
                                        <span className="material-icons text-xl">
                                            favorite_border
                                        </span>
                                    </button>
                                </Link>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex items-center mb-1">
                                        <span className="material-icons text-yellow-400 text-sm">
                                            star
                                        </span>
                                        <span className="text-xs text-slate-500 ml-1">
                                            5.0 (210)
                                        </span>
                                    </div>
                                    <Link href="/product" className="text-lg font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors block">
                                        Organic Matcha Powder
                                    </Link>
                                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                                        Japanese ceremonial grade matcha rich in antioxidants.
                                    </p>
                                    <div className="mt-auto flex items-end justify-between">
                                        <div>
                                            <span className="block text-xl font-bold text-slate-900 dark:text-white">
                                                SAR 160.00
                                            </span>
                                            <span className="text-[10px] uppercase text-slate-400 font-medium tracking-wide">
                                                Inc. VAT
                                            </span>
                                        </div>
                                        <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-primary hover:text-black transition-colors shadow-sm">
                                            <span className="material-icons">add_shopping_cart</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12 flex justify-center">
                            <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                                <Link
                                    href="#"
                                    className="relative inline-flex items-center rounded-l-md px-3 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 dark:ring-slate-700 dark:hover:bg-slate-800"
                                >
                                    <span className="material-icons text-sm">chevron_left</span>
                                </Link>
                                <Link
                                    href="#"
                                    className="relative z-10 inline-flex items-center bg-primary px-4 py-2 text-sm font-semibold text-black"
                                >
                                    1
                                </Link>
                                <Link
                                    href="#"
                                    className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-inset ring-slate-300 dark:text-white dark:ring-slate-700 hover:bg-slate-50"
                                >
                                    2
                                </Link>
                                <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-300 dark:text-slate-400 dark:ring-slate-700">
                                    ...
                                </span>
                                <Link
                                    href="#"
                                    className="relative inline-flex items-center rounded-r-md px-3 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 dark:ring-slate-700"
                                >
                                    <span className="material-icons text-sm">chevron_right</span>
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-16 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                            <span className="text-black font-bold text-xs">A</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                            ABUJAWAD
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-6">
                        Premium herbal wellness direct from nature.
                    </p>
                    <div className="flex justify-center gap-6 mb-8 text-slate-400">
                        <Link href="#" className="hover:text-primary">
                            <span className="material-icons">facebook</span>
                        </Link>
                        <Link href="#" className="hover:text-primary">
                            <span className="material-icons">instagram</span>
                        </Link>
                    </div>
                    <p className="text-xs text-slate-400">
                        © 2023 ABUJAWAD. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
