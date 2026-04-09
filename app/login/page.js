import React from "react";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";
import { ShieldCheck, ChevronRight } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 bg-[#F9FAFB] dark:bg-[#030712] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-playcode-purple/10 rounded-full blur-[150px] animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-playcode-cyan/10 rounded-full blur-[150px] animate-pulse duration-[10000ms]" />
      <div className="absolute top-[30%] right-[-5%] w-[30%] h-[30%] bg-playcode-yellow/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 w-full max-w-md animate-in fade-in zoom-in-95 duration-700">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-playcode-purple/10 text-playcode-purple rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
            <ShieldCheck size={12} />
            Secure Enterprise Gateway
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
            Welcome Back
          </h1>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Sign in to manage your PlayCode Academy workspace
          </p>
        </div>

        <div className="glass p-8 md:p-10 rounded-[40px] border border-white/40 dark:border-white/10 shadow-2xl relative overflow-hidden group">
          {/* Subtle top glow */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-playcode-purple/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <LoginForm />
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <Link 
            href="/" 
            className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-playcode-purple transition-all"
          >
            Back to Home
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex items-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500">
            <div className="w-6 h-6 rounded bg-playcode-purple shadow-sm shadow-playcode-purple/50" />
            <div className="w-6 h-6 rounded bg-playcode-cyan shadow-sm shadow-playcode-cyan/50" />
            <div className="w-6 h-6 rounded bg-playcode-yellow shadow-sm shadow-playcode-yellow/50" />
          </div>
        </div>
      </div>

      <footer className="absolute bottom-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
        &copy; {new Date().getFullYear()} PlayCode CRM Engine &bull; Vers. 1.0.4-β
      </footer>
    </main>
  );
}
