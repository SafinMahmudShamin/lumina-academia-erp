import React from "react";
import Link from "next/link";
import { GraduationCap, LogOut } from "lucide-react";

export default function TeacherPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <div className="glass p-12 rounded-[40px] max-w-lg w-full text-center border border-white/20 shadow-2xl transition-all hover:shadow-cyan-glow duration-700">
        <div className="w-20 h-20 bg-playcode-cyan/10 text-playcode-cyan rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
          <GraduationCap size={40} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
          Teacher Console
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-10 font-medium">
          Access your courses, students, and curriculum management. Redirection confirmed.
        </p>
        
        <div className="flex flex-col gap-4">
          <Link href="/dashboard" className="py-4 bg-playcode-cyan text-gray-900 font-bold rounded-2xl shadow-lg hover:scale-[1.02] transition-all">
            Enter My Dashboard
          </Link>
          <button className="py-4 bg-white dark:bg-gray-800 text-red-500 font-bold rounded-2xl border border-red-100 dark:border-red-900/30 hover:bg-red-50 transition-all flex items-center justify-center gap-2">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
