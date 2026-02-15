import Link from "next/link";
import Image from "next/image";

export default function Sidebar() {
    return (
        <aside className="w-full md:w-64 bg-white dark:bg-[#1a2e1a] border-r border-slate-200 dark:border-slate-800 flex-shrink-0 flex flex-col h-screen sticky top-0">
            {/* Logo Area */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">
                    A
                </div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    ABUJAWAD
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto w-full">
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 bg-primary/10 text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">dashboard</span>
                    Dashboard
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">inventory_2</span>
                    Products
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">shopping_bag</span>
                    Orders
                    <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        12
                    </span>
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">people</span>
                    Customers
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">bar_chart</span>
                    Analytics
                </Link>

                <div className="pt-6 pb-2">
                    <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Management
                    </p>
                </div>

                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">local_shipping</span>
                    Logistics
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-primary/5 hover:text-slate-900 dark:hover:text-primary rounded-lg font-medium transition-colors"
                >
                    <span className="material-icons text-[20px]">settings</span>
                    Settings
                </Link>
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                    <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDxyvyHIaQ43EklatLTa_tB7GXKXBe1-rSoIb7iZr_mkvQGu60tz-thFr_rNPSdFFBVCvENfjjz1wT-G6P5U0s2eASeIKo5IIXlkPKC9Vb5b7LWRB34neV3XpJVeFjukmKCNTiUTvYpaJw_7uU1eYmUbnGoRvzTC_9yxoR0D00Gecd2p3CMl682Xn_Dj7LVyZyg52Z-5s-MvDPt2OUbw5tkKASzSDB2W_Xq0dTogpbcuqM6SNXd8kgncdhvCqzEh4LcULfT8WhyhU"
                        alt="Admin user profile picture"
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
                    />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                            Ahmed Al-Farsi
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            Store Manager
                        </p>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <span className="material-icons">logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
