export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Stat Card 1 */}
            <div className="bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="material-icons text-6xl text-primary">payments</span>
                </div>
                <div className="relative z-10">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Total Revenue
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        SAR 124,500
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-primary text-sm font-medium">
                        <span className="material-icons text-[16px]">trending_up</span>
                        <span>+12.5%</span>
                        <span className="text-slate-400 dark:text-slate-500 font-normal ml-1">
                            vs last month
                        </span>
                    </div>
                </div>
            </div>

            {/* Stat Card 2 */}
            <div className="bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="material-icons text-6xl text-blue-500">
                        shopping_bag
                    </span>
                </div>
                <div className="relative z-10">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Total Orders
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        1,482
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-primary text-sm font-medium">
                        <span className="material-icons text-[16px]">trending_up</span>
                        <span>+8.2%</span>
                        <span className="text-slate-400 dark:text-slate-500 font-normal ml-1">
                            vs last month
                        </span>
                    </div>
                </div>
            </div>

            {/* Stat Card 3 */}
            <div className="bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="material-icons text-6xl text-orange-500">
                        people
                    </span>
                </div>
                <div className="relative z-10">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Active Customers
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        892
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-red-500 text-sm font-medium">
                        <span className="material-icons text-[16px]">trending_down</span>
                        <span>-2.1%</span>
                        <span className="text-slate-400 dark:text-slate-500 font-normal ml-1">
                            vs last month
                        </span>
                    </div>
                </div>
            </div>

            {/* Stat Card 4 */}
            <div className="bg-white dark:bg-[#1a2e1a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="material-icons text-6xl text-purple-500">
                        inventory
                    </span>
                </div>
                <div className="relative z-10">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Low Stock Items
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        14
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                        <span className="material-icons text-[16px] text-orange-400">
                            warning
                        </span>
                        <span>Needs attention</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
