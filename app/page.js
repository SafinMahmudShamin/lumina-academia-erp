import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#F9FAFB] dark:bg-[#030712] overflow-hidden">
      {/* Decorative background elements for premium feel */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
      
      <main className="relative z-10 text-center px-6">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl p-12 md:p-20 rounded-3xl max-w-2xl mx-auto border border-white/20 shadow-2xl animate-in zoom-in-95 duration-700">
          <div className="mb-8 flex justify-center">
            <Image 
              src="/logo.webp" 
              alt="PlayCode Academy" 
              width={240} 
              height={60} 
              className="object-contain"
              priority
            />
          </div>
          
          <div className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] uppercase bg-primary/10 text-primary rounded-full">
            Edu-Tech CRM & ERP
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1E293B] dark:text-white mb-6">
            Welcome to <span className="text-primary italic">PlayCode</span> Academy ERP
          </h1>
          
          <p className="text-lg text-[#64748B] dark:text-gray-400 mb-10 max-w-md mx-auto font-medium">
            A high-performance system designed for modern learning institutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="px-10 py-4 bg-gradient-to-r from-primary to-purple-700 text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all active:scale-95">
              Launch Dashboard
            </Link>
            <Link href="/leads" className="px-10 py-4 bg-white dark:bg-slate-800 text-[#1E293B] dark:text-white font-bold rounded-2xl border border-border hover:bg-secondary transition-all active:scale-95 shadow-sm">
              Manage Leads
            </Link>
          </div>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-opacity duration-700">
          <div className="w-10 h-2 bg-primary rounded-full" />
          <div className="w-10 h-2 bg-accent rounded-full" />
          <div className="w-10 h-2 bg-[#F59E0B] rounded-full" />
        </div>
      </main>
      
      <footer className="absolute bottom-8 left-0 right-0 text-center text-sm text-gray-400 font-medium">
        &copy; {new Date().getFullYear()} PlayCode Academy. All rights reserved.
      </footer>
    </div>
  );
}
