"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
    return (
        <div className="font-[family-name:var(--font-manrope)] bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 transition-colors duration-300">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span className="material-icons text-white">eco</span>
                        </div>
                        <span className="text-2xl font-extrabold tracking-tighter text-slate-900 dark:text-white">ABUJAWAD</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/shop" className="hover:text-primary transition-colors">Products</Link>
                        <Link href="/contact" className="hover:text-primary transition-colors text-primary">Contact</Link>
                        <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 rounded-full hover:bg-primary/10 text-slate-600 dark:text-slate-300">
                            <span className="material-icons">search</span>
                        </button>
                        <Link href="/shop" className="bg-primary text-white px-5 py-2 rounded-full font-semibold text-sm hover:brightness-110 transition-all">
                            Shop Now
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative bg-[#f0f7f0] dark:bg-primary/5 pt-20 pb-32 px-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
                    <div className="relative w-full h-full">
                        <Image
                            alt="Abstract herbal leaf pattern texture"
                            fill
                            className="object-cover grayscale"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxiaRBMcndr9sOGlulB01Ti2KlFpWvY85lIwzqEqfTr3l2TmSw9hqfgebgRXtlnO-K0soc0-1a2yRxfHSWid5KhlYo3e8TcgyGsZc1vztVLcP9VW4GLSthrPcqKM3Apc_wbFpVcFewLNUHgce1AVN5xzDNDawLVj6hzOecI8heMyHueskYfpgdjszShnM-mkeNvNmx74SvttncKQw0BL1-ZyaimicKySa-o69E_wf00EdQLnKjaL3qeVPOGkYDBX4yzbArFP7yX80"
                        />
                    </div>
                </div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Reach Out to Us</span>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6">Get in Touch</h1>
                    <p className="max-w-xl text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        Whether you have a question about our herbal remedies, shipping, or partnerships, our team in Saudi Arabia is here to help you achieve your wellness goals.
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-20">
                <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                    {/* Enquiry Form */}
                    <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-xl shadow-xl shadow-primary/5 border border-primary/5">
                        <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Enquire Now</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                                    <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white transition-all" placeholder="Khalid Al-Faisal" type="text" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                                    <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white transition-all" placeholder="khalid@example.sa" type="email" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Subject</label>
                                <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white transition-all appearance-none">
                                    <option>Product Inquiry</option>
                                    <option>Shipping &amp; Delivery</option>
                                    <option>Wholesale Opportunities</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                                <textarea className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/50 outline-none text-slate-900 dark:text-white transition-all" placeholder="How can we help you today?" rows={5}></textarea>
                            </div>
                            <button className="w-full bg-primary hover:brightness-110 text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                                <span>Send Message</span>
                                <span className="material-icons text-sm">send</span>
                            </button>
                        </form>
                    </div>

                    {/* Contact Details */}
                    <div className="flex flex-col justify-between py-4">
                        <div className="space-y-8">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-primary/10 group hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                                        <span className="material-icons">phone_in_talk</span>
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Call Us</h3>
                                    <p className="text-slate-500 dark:text-slate-400 mt-1">+966 50 000 0000</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-primary/10 group hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                                        <span className="material-icons">chat</span>
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">WhatsApp</h3>
                                    <p className="text-slate-500 dark:text-slate-400 mt-1">Available 24/7</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-primary/10 group hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                                        <span className="material-icons">alternate_email</span>
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Email Us</h3>
                                    <p className="text-slate-500 dark:text-slate-400 mt-1">hello@abujawad.sa</p>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-primary/10 group hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                                        <span className="material-icons">location_on</span>
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Head Office</h3>
                                    <p className="text-slate-500 dark:text-slate-400 mt-1">Riyadh, Saudi Arabia</p>
                                </div>
                            </div>
                            <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-lg">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Connect with us</h3>
                                <div className="flex gap-4">
                                    <Link href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                        <span className="material-icons text-xl">facebook</span>
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                        <span className="material-icons text-xl">camera_alt</span>
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                        <span className="material-icons text-xl">movie</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Maps Section */}
                <section className="mt-20 rounded-xl overflow-hidden h-[400px] shadow-2xl relative">
                    <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
                    <Image
                        alt="Modern office map location overview"
                        fill
                        className="object-cover relative z-10"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLj46m0TESPt2nzz6WNhHXb6OYyFfkAFCewDXKzBD4XIja_P9fTBcvewLFzJ1ChQaAUywK4n9psRIcomQ1EogTsVJicDtya-D_WmYf4XmjXLpN6g2LV48VgPxp8aQNrYjmLUrZvxi9wN2FX3H1HRUZyAo5TBHPH0s2FvjZehR0Ejx-Rg18Zcg6BVRaNE9CW7-Ze-cRcpOyYuowrly2rgUTdySSYzHPmId0IFWj3DMtSGxaAcVe0ypmePalQpqgTi9Odgu31Nn-CI4"
                    />
                    <div className="absolute bottom-6 left-6 z-20 bg-white dark:bg-slate-900 p-4 rounded-lg shadow-lg border border-primary/20">
                        <p className="text-xs font-bold text-primary mb-1">VISIT OUR SHOWROOM</p>
                        <p className="text-slate-900 dark:text-white font-semibold">Al Olaya District, Riyadh, KSA</p>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="mt-32 max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
                        <p className="text-slate-500">Everything you need to know about our products and services.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-900 border-l-4 border-primary rounded-lg shadow-sm">
                            <button className="w-full px-8 py-6 flex items-center justify-between text-left group">
                                <span className="text-lg font-semibold text-slate-900 dark:text-white">Are your products 100% natural?</span>
                                <span className="material-icons text-primary transition-transform group-hover:rotate-180">expand_more</span>
                            </button>
                            <div className="px-8 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
                                Yes, all ABUJAWAD products are sourced from premium organic herbs, harvested sustainably, and processed without synthetic chemicals.
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-l-4 border-transparent hover:border-primary/30 transition-all rounded-lg shadow-sm">
                            <button className="w-full px-8 py-6 flex items-center justify-between text-left group">
                                <span className="text-lg font-semibold text-slate-900 dark:text-white">How long does shipping take within Saudi Arabia?</span>
                                <span className="material-icons text-slate-400 group-hover:text-primary">expand_more</span>
                            </button>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-l-4 border-transparent hover:border-primary/30 transition-all rounded-lg shadow-sm">
                            <button className="w-full px-8 py-6 flex items-center justify-between text-left group">
                                <span className="text-lg font-semibold text-slate-900 dark:text-white">Do you offer international shipping?</span>
                                <span className="material-icons text-slate-400 group-hover:text-primary">expand_more</span>
                            </button>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-l-4 border-transparent hover:border-primary/30 transition-all rounded-lg shadow-sm">
                            <button className="w-full px-8 py-6 flex items-center justify-between text-left group">
                                <span className="text-lg font-semibold text-slate-900 dark:text-white">What is your return policy for herbal products?</span>
                                <span className="material-icons text-slate-400 group-hover:text-primary">expand_more</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* CTA Banner */}
                <section className="mt-32 rounded-3xl overflow-hidden bg-slate-900 relative">
                    <div className="absolute inset-0 opacity-40">
                        <Image
                            alt="Premium herbal oils and leaves arrangement"
                            fill
                            className="object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfuSFGaBqpVOW1auh7PIukrNzzRtPLq_31Z44aAE_KWF8Z-9ymvQbASGnV3pEHgN5bpYzG4mmfv41d9DcW1dq6O85-SeYCYEhQENRAQe-vzcwM-rzV570wpGAx39KNblO_eazaYxmugMX9icDD2R0k-q-Bd_nBFhlQvPgI_1G1qBHgqTB4cxIlfdgb2Q4wrwOYQT_sNuH8_x14SaG3F93x7_kfyi4DMR_RZ6PdnSBD71xmjXk5P-D4I9jynZRjN3raTo-fyb9tiPE"
                        />
                    </div>
                    <div className="relative z-10 px-8 py-20 md:px-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-xl">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Discover the Power of Nature</h2>
                            <p className="text-slate-300 text-lg mb-8">Elevate your wellness routine with our curated selection of premium herbal products. Handcrafted for your health.</p>
                            <Link href="/shop" className="inline-block bg-primary hover:bg-white hover:text-primary text-slate-900 font-extrabold px-10 py-4 rounded-full transition-all text-lg shadow-xl shadow-primary/20">
                                Shop Collection
                            </Link>
                        </div>
                        <div className="w-64 h-64 md:w-80 md:h-80 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-4 transform rotate-3 shadow-2xl relative">
                            <Image
                                alt="Herbal supplement bottle on green background"
                                fill
                                className="object-cover rounded-xl"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsJabPgaYtjOS_bnR-XQeVICbj0zD_rDLloyINTckWK8ASo5QFrzurr6piuxXFnAVP40qY9Lm27ym_1vAhiwjfyDmFRIwjJb4stIFpP5eiIdNujlhrZxPRQo56pE4Aa7_Y0Q0XFlb7_-zDeJyIIvlMtQxRF5Vj4fF931m8Y8tLqp7tET2_h3LJQYDyy3yffStFHyjWL0PliWNdEpmXS5NOJy3LNtwHU-xegMBDFqbGPKimWewv06mbPleX9j0IEaRyfJH2ikg8xIU"
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-slate-900 pt-20 pb-10 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                                    <span className="material-icons text-white text-sm">eco</span>
                                </div>
                                <span className="text-xl font-extrabold tracking-tighter text-slate-900 dark:text-white">ABUJAWAD</span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                                Bringing the finest herbal traditions from the heart of Arabia to your doorstep. Pure, natural, and trusted.
                            </p>
                            <div className="text-xs text-slate-400 space-y-1">
                                <p>VAT Registration: 3000XXXXXX00003</p>
                                <p>© 2024 ABUJAWAD. All rights reserved.</p>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                                <li><Link href="/about" className="hover:text-primary transition-colors">Our Process</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Sustainability</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Categories</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                                <li><Link href="/shop/essential-oils" className="hover:text-primary transition-colors">Natural Oils</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Organic Teas</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Wellness Kits</Link></li>
                                <li><Link href="/shop" className="hover:text-primary transition-colors">Skincare</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Policies</h4>
                            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Refund Policy</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Shipping Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex gap-4">
                            <Image alt="Visa" width={40} height={25} className="h-4 w-auto opacity-50 grayscale hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4dGc-U4hKNVVtxCg9kYyl5Cb1N4SvcZTue2u1BHMUNxNtDvHQrP3WFRkZLQAHz0J2bcWxILHoTN3ejfXgiitYB4JJ4UtBvqRTNjIb9-yulLh_uZu0-J5HDXHP9zefVXLpKiZIDI2yFr62a0kjoxja500DLl4lwExxGjYOwIFWoyxuPfXfJFnQJ56XXK-Rm3ynXL7rEdTzXb7rLcbEdFhU_-Ahvn0yglEKv-cb3ZXz1hDdmPbKTpth8590F8BUKIg4lParpGl1FLI" />
                            <Image alt="Mastercard" width={40} height={25} className="h-6 w-auto opacity-50 grayscale hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBcewDLIIwwQxnH0sXlkU_9YN7-5QxAFp4Booarr67Lk2NKo7V3TuXYF0wjZbA2tsuK6nur4iAtnDzfF_WWuWeHjrj1gNXOamfo8LYjdOAO0V05_uFgvPYGh3JjHh8OP25lHt4E696MypmtpHlmEo8hQ0Bk5a_zHKOTWSc12pzBfVBHz7iE_BjCRQftc0S1Sqr-uGZ7URNBFjXlhOtVW7XbJIGF_hIS-SP4CojZoNkeTgFmVp7eYcAfiACflMxesUsGn9RryQpvp4" />
                        </div>
                        <p className="text-sm text-slate-400">Made with 💚 for a healthier life.</p>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp */}
            <Link href="#" className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50 group">
                <span className="material-icons text-3xl">chat</span>
                <span className="absolute right-full mr-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    Chat with us
                </span>
            </Link>
        </div>
    );
}
