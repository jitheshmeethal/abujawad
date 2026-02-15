import Image from "next/image";

export default function RecentOrders() {
    return (
        <div className="bg-white dark:bg-[#1a2e1a] rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Recent Orders
                </h3>
                <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                        Filter
                    </button>
                    <button className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                        Export
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Order ID
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Customer
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Product
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Date
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Total
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-4 px-6 text-sm font-medium text-primary">
                                #ORD-5324
                            </td>
                            <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                                        FA
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                                            Fahad Al-Qahtani
                                        </p>
                                        <p className="text-xs text-slate-500">Riyadh, SA</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-300">
                                Black Seed Oil (x2)
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-500">
                                Oct 24, 2023
                            </td>
                            <td className="py-4 px-6 text-sm font-medium text-slate-900 dark:text-white">
                                SAR 170.00
                            </td>
                            <td className="py-4 px-6">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    Completed
                                </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors">
                                    <span className="material-icons text-[20px]">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-4 px-6 text-sm font-medium text-primary">
                                #ORD-5323
                            </td>
                            <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-neutral-light dark:bg-neutral-dark overflow-hidden relative">
                                        <Image
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR_v6jJ_RHdijr2y7PZC9dywYNth7iS9GUVaAHYDBSShZrbniWCtfsINqN8rd7TAXY5FTzGYCn6PMVJv4sslRXcpecAIUY7aEm4LjFNzRdRBlENF5obQiVBIw_B5_eKzOSqcwmaEJ0a8_KWrM83Kz3YZCS7JIy_jAPo1OUCLW3pbRpeT-wBkmxyi9a_FCxoXw_4LtqhHQRcObxQxZiCWlsxY38dWkhDVNc0M47Y9u9foMhmdvDmZzTfSy_f-f6bc2dSQ7AxZUevEw"
                                            alt="Female customer avatar"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                                            Sara Ahmed
                                        </p>
                                        <p className="text-xs text-slate-500">Jeddah, SA</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-300">
                                Sidr Honey, Chamomile
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-500">
                                Oct 24, 2023
                            </td>
                            <td className="py-4 px-6 text-sm font-medium text-slate-900 dark:text-white">
                                SAR 395.00
                            </td>
                            <td className="py-4 px-6">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                                    Processing
                                </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors">
                                    <span className="material-icons text-[20px]">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-4 px-6 text-sm font-medium text-primary">
                                #ORD-5322
                            </td>
                            <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                                        MO
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                                            Mohammed Omar
                                        </p>
                                        <p className="text-xs text-slate-500">Dammam, SA</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-300">
                                Royal Saffron Gift Box
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-500">
                                Oct 23, 2023
                            </td>
                            <td className="py-4 px-6 text-sm font-medium text-slate-900 dark:text-white">
                                SAR 550.00
                            </td>
                            <td className="py-4 px-6">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                    Shipped
                                </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors">
                                    <span className="material-icons text-[20px]">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-4 px-6 text-sm font-medium text-primary">
                                #ORD-5321
                            </td>
                            <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-neutral-light dark:bg-neutral-dark overflow-hidden relative">
                                        <Image
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOSxwtAQY0GaRFbFQAO7izcDOK-W9ljdIhTET-ePHgG3QymJTXlTBvtxikme8bSd--ysKScQj1IIIHxkm8_pM8AwzHojLkWFSpe_vuIDB-wguTV5He90LBfqcZiAAFm9e15R8GXB7POl_UUnYBLLjA6d9e9qX7mNbhqdp-y4mjwfpp-fjCvaY1wCiD3LQHgR8Obmo7iu9uiu5hinAxgUbkojdf6FxXSElzlV3jBZn_9-wMkWhhAKdOD5GRzswteBDpw8J6_Soq8bA"
                                            alt="Male customer avatar"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                                            Youssef Kamal
                                        </p>
                                        <p className="text-xs text-slate-500">Medina, SA</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-300">
                                Organic Lavender Oil
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-500">
                                Oct 23, 2023
                            </td>
                            <td className="py-4 px-6 text-sm font-medium text-slate-900 dark:text-white">
                                SAR 120.00
                            </td>
                            <td className="py-4 px-6">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                    Cancelled
                                </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                                <button className="text-slate-400 hover:text-primary transition-colors">
                                    <span className="material-icons text-[20px]">more_vert</span>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
