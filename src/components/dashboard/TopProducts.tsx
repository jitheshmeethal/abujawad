import Image from "next/image";

export default function TopProducts() {
    return (
        <div className="bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
                Top Herbal Products
            </h3>
            <div className="space-y-4">
                {/* Product 1 */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-neutral-light dark:bg-neutral-dark overflow-hidden flex-shrink-0 relative">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYI2905LA8ovb36wSuCDJxHgNSipNw7vj3-vP_d1LjB0UI9O91JjvkF8oJu27u8F84pC1-dQfH2QPNtqLq-bC9boSCC7WF6vgqiLsv9iYhV2dV0MT4oJ7WOFVew1LW4gqOwOy74xzOQALSQPVCaTzdAxiNg7Z3LixLaYRmD81uNmeKIUn3kMEI7UXvbDBcz2wCko9nbz06wQ_R1K1N_ii8JfM3EXf6LvMNucGPdAeUueBd_K_7nSQ-uXnbxdgQeAsbptR4U2g9q-E"
                            alt="Herbal oil bottle on clean background"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            Black Seed Oil
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                            Premium Cold Pressed
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                            SAR 85
                        </p>
                        <p className="text-xs text-green-600 font-medium">124 sold</p>
                    </div>
                </div>

                {/* Product 2 */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-neutral-light dark:bg-neutral-dark overflow-hidden flex-shrink-0 relative">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK_wfazHYrLGhy_jd_EREBBdn2M1NSC7PDhpwpl_vw4duW7TcYWOWXyZRNpH4IKLALfs4SQKX3-YHMS3wnh4u9ikE5HSoP7NbOTXN8uhkCgkRcrnS9NWLDlJCV-X35irVAJO3Y-oTSq04-5xlRuJoZKa2gIYVdqhVP6OSpjN6O2FNX0ih5TZT56_bHtQvMMzgDCrm6hbkEp1zNADeuURNz9pbYgGnftp62Muc-dsngbTiKj2pyWTutZebpIuiTISY1bkdYHqQ4MyM"
                            alt="Dried organic chamomile flowers tea"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            Organic Chamomile
                        </h4>
                        <p className="text-xs text-slate-500 truncate">Loose Leaf Tea</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                            SAR 45
                        </p>
                        <p className="text-xs text-green-600 font-medium">98 sold</p>
                    </div>
                </div>

                {/* Product 3 */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-neutral-light dark:bg-neutral-dark overflow-hidden flex-shrink-0 relative">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkw0MbLnwMv4l4aU_3JhGEKHhs4wPpSXJct1ENajlfUWdCpMw0x--6PbwGRLKxFgd8o7_X-ItXoSJ9rRqsfJJSUkzDbnPq7XG8L0MxVQR-ijcvaxntF81jhUHSet5ALoRNo-jfvLzmHoEaIZmD8-Vpk2S61z_P9mtkW0oTNdeg3ljHKYsUZh-KlwNsn6ymL4zoDSu2PYGkNRp0dnlOGt9JEORT6Ut4G3VmXJCEzuIKNYFkV3cKhuwY32pbm5hRsaDtm_u-hcoS11s"
                            alt="Saffron spice threads in glass jar"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            Royal Saffron
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                            Grade A Super Negin
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                            SAR 220
                        </p>
                        <p className="text-xs text-green-600 font-medium">76 sold</p>
                    </div>
                </div>

                {/* Product 4 */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-neutral-light dark:bg-neutral-dark overflow-hidden flex-shrink-0 relative">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuACb7B6gnXnNHOkfE3OyTBwN4_3d60DZxMg1a0m5CTaTj7BRRwXqyVjHTZSLSc73_WR31YG4kAuAsnCj9C1ufW-DK2_TYu3fnddfZhr4WepIKdKbl7M-4_IUnTus6yMtcvzSKPNkDs-XvZle9Iu8kBYQldRiQEg8iRYS-ARA1sT6_-SAD6qBalNv5YWHAa6EJK9zQY5OP3Jni21rIXTbyjDKCL1DKjtpQYWKK_mw2FNosSIRtaD-rhr-oFBdJhrvCV0UK9jaR0xgy0"
                            alt="Organic honey jar with dipper"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            Sidr Honey
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                            Raw &amp; Unprocessed
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                            SAR 350
                        </p>
                        <p className="text-xs text-green-600 font-medium">65 sold</p>
                    </div>
                </div>
            </div>
            <button className="w-full mt-6 py-2 text-sm text-primary font-medium hover:bg-primary/5 rounded-lg transition-colors border border-primary/20">
                View All Products
            </button>
        </div>
    );
}
