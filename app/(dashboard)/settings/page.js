"use client";

import React from "react";
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  ChevronRight,
  ShieldCheck,
  Zap
} from "lucide-react";

export default function SettingsPage() {
  const settingsCategories = [
    {
      icon: User,
      title: "Profile Settings",
      description: "Manage your personal information, profile photo, and public bio.",
      action: "Edit Profile",
      color: "from-[#6C35DE] to-[#8B5CF6]"
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      description: "Update your password, enable 2FA, and manage active sessions.",
      action: "Configure",
      color: "from-[#10B981] to-[#34D399]"
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Configure how and when you receive system alerts and emails.",
      action: "Manage",
      color: "from-[#F59E0B] to-[#FBBF24]"
    },
    {
      icon: Palette,
      title: "Appearance",
      description: "Customize the theme, layout density, and brand colors of your dashboard.",
      action: "Customize",
      color: "from-[#00E5FF] to-[#00B8D4]"
    },
    {
      icon: Globe,
      title: "Language & Region",
      description: "Set your preferred interface language, date format, and timezone.",
      action: "Change",
      color: "from-[#3B82F6] to-[#2563EB]"
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12 animate-in fade-in duration-700 max-w-[1200px] mx-auto px-1 md:px-4 pb-20">
      {/* Page Header - Design-3 Hubohu */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-[#1E293B] dark:text-white tracking-tight uppercase italic flex items-center gap-4">
            System Settings
          </h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base font-medium flex items-center gap-2">
            <Zap size={16} className="text-[#6C35DE]" />
            Configure your elite academy management workspace
          </p>
        </div>

        <div className="hidden md:flex items-center gap-4 px-6 py-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-2xl shadow-sm shadow-emerald-500/5">
           <ShieldCheck size={20} className="text-emerald-500" />
           <div>
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest text-center">Environment Secure</p>
              <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest mt-0.5">Verified SSL Active</p>
           </div>
        </div>
      </div>

      {/* Settings Grid - Design-3 Hubohu */}
      <div className="grid grid-cols-1 gap-4 md:gap-6">
        {settingsCategories.map((setting, i) => (
          <div 
            key={i} 
            className="group bg-white dark:bg-slate-900 rounded-[32px] p-6 md:p-8 shadow-sm shadow-black/5 border border-[#E2E8F0] dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-2xl hover:shadow-[#6C35DE]/5 hover:border-[#6C35DE]/20 transition-all duration-500 cursor-pointer"
          >
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className={`w-16 h-16 rounded-[22px] bg-gradient-to-br ${setting.color} flex items-center justify-center shadow-lg shadow-black/10 group-hover:scale-110 transition-transform duration-500`}>
                <setting.icon className="w-8 h-8 text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-[#1E293B] dark:text-white uppercase tracking-tight group-hover:text-[#6C35DE] transition-colors">{setting.title}</h3>
                <p className="text-sm md:text-base text-[#64748B] font-medium max-w-md">{setting.description}</p>
              </div>
            </div>
            
            <button className="flex items-center gap-3 px-8 py-4 bg-[#F8FAFC] dark:bg-slate-800/50 text-[#64748B] dark:text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] group-hover:bg-[#6C35DE] group-hover:text-white transition-all shadow-sm active:scale-95 whitespace-nowrap">
              {setting.action}
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Danger Zone / Admin Section */}
      <div className="mt-12 p-8 bg-rose-50/50 dark:bg-rose-500/5 rounded-[40px] border border-dashed border-rose-200 dark:border-rose-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
         <div className="flex items-center gap-6 text-center md:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-rose-100 dark:border-rose-900/40 flex items-center justify-center text-rose-500 shadow-sm shadow-rose-500/5">
               <Shield size={24} />
            </div>
            <div>
               <h4 className="text-lg font-black text-rose-600 uppercase tracking-tight">Danger Zone</h4>
               <p className="text-[11px] font-bold text-rose-400 uppercase tracking-widest mt-1">Actions in this area are irreversible.</p>
            </div>
         </div>
         <button className="px-10 py-4 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-500/20 text-rose-500 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-rose-500 hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer">
            Deactivate Academy Portal
         </button>
      </div>
    </div>
  );
}
