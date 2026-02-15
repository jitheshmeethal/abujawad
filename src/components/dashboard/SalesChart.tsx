export default function SalesChart() {
    return (
        <div className="lg:col-span-2 bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Revenue Overview
                </h3>
                <select className="text-sm border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 bg-transparent py-1 pl-3 pr-8 focus:ring-primary focus:border-primary">
                    <option>This Week</option>
                    <option>This Month</option>
                    <option>This Year</option>
                </select>
            </div>

            {/* Mock Chart Representation */}
            <div className="relative h-64 w-full flex items-end justify-between gap-2 px-2">
                {/* Background Grid */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                    <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                    <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                    <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                    <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                </div>

                {/* Bars */}
                <div className="w-full bg-primary/10 hover:bg-primary/20 transition-all rounded-t-sm h-[40%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        4k
                    </div>
                </div>
                <div className="w-full bg-primary/20 hover:bg-primary/30 transition-all rounded-t-sm h-[65%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        6.5k
                    </div>
                </div>
                <div className="w-full bg-primary/30 hover:bg-primary/40 transition-all rounded-t-sm h-[50%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        5k
                    </div>
                </div>
                <div className="w-full bg-primary/40 hover:bg-primary/50 transition-all rounded-t-sm h-[85%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        8.5k
                    </div>
                </div>
                <div className="w-full bg-primary hover:bg-primary/90 transition-all rounded-t-sm h-[70%] relative group shadow-[0_0_15px_rgba(19,236,19,0.3)]">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        7k
                    </div>
                </div>
                <div className="w-full bg-primary/40 hover:bg-primary/50 transition-all rounded-t-sm h-[55%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        5.5k
                    </div>
                </div>
                <div className="w-full bg-primary/20 hover:bg-primary/30 transition-all rounded-t-sm h-[90%] relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        9k
                    </div>
                </div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-400 px-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
            </div>
        </div>
    );
}
