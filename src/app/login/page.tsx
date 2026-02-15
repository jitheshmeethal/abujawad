"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
    const router = useRouter();
    const [isAdmin, setIsAdmin] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login logic
        if (isAdmin) {
            router.push("/admin");
        } else {
            router.push("/dashboard");
        }
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white dark:bg-[#1a2e1a] rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                {/* Header */}
                <div className="bg-primary/10 p-8 text-center">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 shadow-lg shadow-primary/20">
                        A
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Welcome Back
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                        Sign in to access your account
                    </p>
                </div>

                {/* Toggle */}
                <div className="px-8 pt-8">
                    <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex">
                        <button
                            onClick={() => setIsAdmin(false)}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${!isAdmin
                                ? "bg-white dark:bg-[#1a2e1a] text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                        >
                            Customer
                        </button>
                        <button
                            onClick={() => setIsAdmin(true)}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isAdmin
                                ? "bg-white dark:bg-[#1a2e1a] text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                        >
                            Admin
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400"
                            placeholder="name@example.com"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-slate-700 dark:text-slate-300"
                            >
                                Password
                            </label>
                            <a href="#" className="text-xs text-primary hover:underline">
                                Forgot password?
                            </a>
                        </div>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-[#0fd60f] text-white font-bold py-3.5 rounded-lg shadow-lg shadow-primary/30 transition-all hover:shadow-primary/40 active:scale-[0.98]"
                    >
                        Sign In as {isAdmin ? "Admin" : "Customer"}
                    </button>
                </form>

                <div className="p-6 border-t border-slate-100 dark:border-slate-800 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Don't have an account?{" "}
                        <a href="#" className="text-primary font-medium hover:underline">
                            Create Account
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
