export default function Header() {
    return (
        <header className="bg-white/80 dark:bg-[#1a2e1a]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20 px-6 py-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Dashboard Overview
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Welcome back, here&apos;s what&apos;s happening with your store today.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative hidden sm:block">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons text-[20px]">
                            search
                        </span>
                        <input
                            className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50 w-64 placeholder-slate-400 text-slate-700 dark:text-slate-200"
                            placeholder="Search..."
                            type="text"
                        />
                    </div>
                    <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative">
                        <span className="material-icons">notifications</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <button className="bg-primary hover:bg-[#0fd60f] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/30 flex items-center gap-2">
                        <span className="material-icons text-[18px]">add</span>
                        New Product
                    </button>
                </div>
            </div>
        </header>
    );
}
