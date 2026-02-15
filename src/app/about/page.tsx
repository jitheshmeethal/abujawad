"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="font-[family-name:var(--font-newsreader)] bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 transition-colors duration-300">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold tracking-tight text-primary uppercase">ABUJAWAD</div>
                    <div className="hidden md:flex space-x-10 text-sm font-medium uppercase tracking-widest">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/about" className="text-primary border-b-2 border-primary">Our Story</Link>
                        <Link href="/shop" className="hover:text-primary transition-colors">Products</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Wellness Blog</Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="material-icons cursor-pointer hover:text-primary">search</span>
                        <Link href="/dashboard" className="hover:text-primary">
                            <span className="material-icons cursor-pointer">shopping_bag</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        alt="Serene herbal landscape"
                        fill
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRGfhw8YNaiuaK4XQzy-6-m093SHWYCd3bn3HGiKnMJoJlSmPpiRIiagO1tcUEX_8f305YKl8sG9ZfaFtzPhvrFw1kFR1lAkzikHCLZpADwRXhxyZ-GFwX1MYLPwuqL7nEiU_17DdetlRhsAODsX08YSdbO53wNeD1joGEct_WnXuBeVr9bg4J0Jp-JKA4z_kAgRdmnINpmwcveNvtzlv0ImgHiEsIAXytI7T2MxWjfJglx4MI99U7579MrByVKWfGPqBu7nsbtJM"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl mb-6 leading-tight">Our Story — <br /><span className="italic">A Journey of Wellness</span></h1>
                    <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto opacity-90 leading-relaxed">
                        Bringing the ancient wisdom of nature from the heart of the desert to your modern sanctuary.
                    </p>
                </div>
            </header>

            {/* Content Sections (Z-Pattern) */}
            <main className="max-w-7xl mx-auto px-6 py-24 space-y-32">
                {/* Section 1: Heritage */}
                <section className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <span className="text-primary font-medium tracking-widest uppercase text-sm">Our Roots</span>
                        <h2 className="text-4xl md:text-5xl text-slate-900 dark:text-white leading-tight">Honoring the Saudi Botanical Heritage</h2>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                            Founded in the heart of Riyadh, ABUJAWAD began with a single mission: to reconnect our community with the healing power of regional herbs. For generations, these plants have been the bedrock of local wellness, whispered through family recipes and traditional markets.
                        </p>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                            We combine these time-honored traditions with modern laboratory standards to ensure every bottle contains the purest essence of the Earth.
                        </p>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-2xl rotate-1 relative h-[500px]">
                        <Image
                            alt="Traditional herbal preparation"
                            fill
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB83BRlIMELeQzTK_ezCuFU7RTGYIX8CWv84Pt7r2Dx04v4ezZPH_7-DhRLC5Ja_e1p1iSD5LTMzHzgYrRV5QEiNWryCd5hDNQ5oS5AHu_eVH-Zg6_YfFOZ9jWjC_RSa9dgS9fdwZm_lyoVxkatSmAR51S8grFT0VqRzQgiPUlzZOCnkofWimardsMjHA58HLUm54eyudfAWV8Ruvy83Pm22QjtCdXKvlmB4YMVx8rJgSngh-XD5Cr6GZAkrCRpRonKyWhNnXdzUs"
                        />
                    </div>
                </section>

                {/* Section 2: Craftsmanship */}
                <section className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 rounded-xl overflow-hidden shadow-2xl -rotate-1 relative h-[500px]">
                        <Image
                            alt="Herbal artisan at work"
                            fill
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOQvh1KeAuymcJYU52oB7xDfu5N6l1e_Vr6DYAxHD91AjiLzFuLjVwOwYLl5xU9Adm4qe6vUtlm0jYr1SisLPGkkavE5YcvtS8kRK4wIUQ47zD5ZqwYNzRiQHMCz_za4y7BOiKTpwdH_yt1lce88lTkoh_r4-Uei7Iy48JDze42vo1gqxdGjoobJELSW-wJRVYYZ6r78v5eryMFJmjTVeDlXKdlyfJVPlLMC6L87v1PFquYDcucUFHOLy6cydu7pSYEKGss9LfauQ"
                        />
                    </div>
                    <div className="order-1 md:order-2 space-y-6">
                        <span className="text-primary font-medium tracking-widest uppercase text-sm">The Process</span>
                        <h2 className="text-4xl md:text-5xl text-slate-900 dark:text-white leading-tight">Artisanal Purity in Every Drop</h2>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                            Our process is slow by design. We believe that true wellness cannot be rushed. From hand-picking the herbs at their peak potency to our meticulous cold-extraction methods, every step is handled with reverence for the ingredient.
                        </p>
                        <div className="flex items-center space-x-4 pt-4">
                            <div className="w-12 h-px bg-primary"></div>
                            <span className="italic text-xl">"Nature's rhythm is our only clock."</span>
                        </div>
                    </div>
                </section>

                {/* Values Grid */}
                <section className="py-12">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display mb-4">Our Core Values</h2>
                        <div className="w-20 h-1 bg-primary mx-auto"></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="p-8 bg-neutral-soft dark:bg-primary/5 rounded-xl text-center space-y-4 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="material-icons text-primary text-3xl">eco</span>
                            </div>
                            <h3 className="text-2xl font-display">Pure &amp; Organic</h3>
                            <p className="text-slate-600 dark:text-slate-400">100% natural ingredients, sourced without chemicals or pesticides. Purity is our promise.</p>
                        </div>
                        <div className="p-8 bg-neutral-soft dark:bg-primary/5 rounded-xl text-center space-y-4 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="material-icons text-primary text-3xl">history_edu</span>
                            </div>
                            <h3 className="text-2xl font-display">Saudi Heritage</h3>
                            <p className="text-slate-600 dark:text-slate-400">Respecting the profound botanical knowledge of our ancestors and local farmers.</p>
                        </div>
                        <div className="p-8 bg-neutral-soft dark:bg-primary/5 rounded-xl text-center space-y-4 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="material-icons text-primary text-3xl">public</span>
                            </div>
                            <h3 className="text-2xl font-display">Sustainable Sourcing</h3>
                            <p className="text-slate-600 dark:text-slate-400">Ethical farming practices that protect our soil and empower local rural communities.</p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Founder's Message */}
            <section className="bg-[#fdfaf5] dark:bg-background-dark/40 py-24 my-24 border-y border-primary/10">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <span className="material-icons text-primary/40 text-6xl mb-8">format_quote</span>
                    <p className="text-3xl md:text-4xl italic leading-relaxed text-slate-800 dark:text-slate-200 mb-12">
                        "ABUJAWAD was born from a desire to bring the sanctity of nature into our busy urban lives. We believe that wellness isn't a destination, but a beautiful, daily ritual of self-care rooted in the earth's wisdom."
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-primary relative">
                            <Image
                                alt="Founder portrait"
                                fill
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYJhPL8OP06bdDyce3kirh2_Omab9sp4jejYScIpzUpOeAg8braTt3VeUvsERD826B8bl5vltxfFcFF8KRFc9KJys7htJkz07c7v372qXjeC9HGlIlCTOYO8JvvXuTPSv2jxcYyv_samaK0QIYXAPDZz2RbPh4ZJ2f5X3iXUcDoLlvFJetj20RpBB13urIykwzmQV6ck_D13kubcMFm3SQ_rSK4GigWlqtxRpRDGZXxJwp206uUzaMs-LuvGbXy9I6jgWgt-I29o4"
                            />
                        </div>
                        <h4 className="text-xl font-bold uppercase tracking-widest">Ahmed Abu Jawad</h4>
                        <p className="text-primary font-medium">Founder &amp; Herbalist</p>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="max-w-5xl mx-auto px-6 mb-32">
                <div className="bg-primary/10 dark:bg-primary/5 rounded-2xl p-12 text-center border border-primary/20">
                    <h2 className="text-4xl font-display mb-4">Join Our Community</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                        Sign up for weekly wellness insights, traditional recipes, and early access to our limited-edition blends.
                    </p>
                    <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                        <input className="flex-1 px-6 py-4 rounded-lg bg-white dark:bg-background-dark border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white" placeholder="Your email address" type="email" />
                        <button className="bg-primary text-background-dark font-bold px-10 py-4 rounded-lg hover:brightness-110 transition-all uppercase tracking-widest text-sm" type="submit">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-16 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 border-b border-slate-800 pb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="text-2xl font-bold text-primary mb-6">ABUJAWAD</div>
                        <p className="text-sm leading-relaxed">
                            Premium herbal wellness inspired by Saudi heritage. Crafted with care, delivered with love.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Explore</h5>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
                            <li><Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Ethical Sourcing</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Wholesale</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h5>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Shipping Info</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Returns</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Visit Us</h5>
                        <p className="text-sm mb-4">King Fahad Branch Rd,<br />Riyadh 11564, Saudi Arabia</p>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-primary"><span className="material-icons">facebook</span></Link>
                            <Link href="#" className="hover:text-primary font-bold">X</Link>
                            <Link href="#" className="hover:text-primary"><span className="material-icons">camera_alt</span></Link>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>© 2024 ABUJAWAD. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
