"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  UserCheck, 
  Receipt, 
  Settings,
  Sparkles,
  HelpCircle,
  BookOpen,
  X,
  ShieldCheck,
  User,
  LogOut,
  Calendar,
  Layers
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";

const menuItems = [
  { path: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["Super Admin", "Admin"] },
  { path: "/leads", label: "Leads", icon: Users, roles: ["Super Admin", "Admin"] },
  { path: "/students", label: "Students", icon: GraduationCap, roles: ["Super Admin", "Admin", "Teacher"] },
  { path: "/batches", label: "Batches", icon: Layers, roles: ["Super Admin", "Admin"] },
  { path: "/student-dashboard", label: "Dashboard", icon: Sparkles, roles: ["Student"] },
  { path: "/teachers", label: "Teachers", icon: UserCheck, roles: ["Super Admin", "Admin"] },
  { path: "/teacher-dashboard", label: "Dashboard", icon: ShieldCheck, roles: ["Teacher"] },
  { path: "/schedule", label: "Schedule", icon: Calendar, roles: ["Super Admin", "Admin", "Teacher"] },
  { path: "/billing", label: "Billing", icon: Receipt, roles: ["Super Admin", "Admin"] },
  { path: "/dashboard/courses", label: "Courses", icon: BookOpen, roles: ["Super Admin", "Admin", "Teacher", "Student"] },
  { path: "/settings", label: "Settings", icon: Settings, roles: ["Super Admin", "Admin", "Teacher", "Student"] },
];

export default function Sidebar({ isOpen, toggleSidebar, isCollapsed, onToggle, userRole = "Super Admin" }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  // Dynamic Profile Link for non-admins
  const profileId = session?.user?.profile?._id || session?.user?.id;
  const profilePath = userRole === "Student" ? `/students/${profileId}` : userRole === "Teacher" ? `/teachers/${profileId}` : null;

  const filteredMenu = menuItems.filter(item => item.roles.includes(userRole));
  
  // Add My Profile at the top for Students/Teachers
  const displayMenu = [...filteredMenu];
  if (profilePath) {
    displayMenu.unshift({ path: profilePath, label: "My Profile", icon: User, roles: [userRole] });
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-[70]
        ${isCollapsed ? 'w-24' : 'w-[260px]'} bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-[#F1F5F9]/50 flex flex-col
        transform transition-all duration-500 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo Section - Centered */}
        <div className="h-24 flex items-center justify-center px-4 border-b border-sidebar-border relative transition-all duration-500">
          <div className="flex items-center justify-center group cursor-pointer lg:w-full">
            <div className="relative flex items-center justify-center">
              <div className={`relative transition-all duration-500 ${isCollapsed ? 'w-14 h-14' : 'w-52 h-16'}`}>
                <Image 
                  src="/logo.webp" 
                  alt="PlayCode Academy" 
                  fill 
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              {!isCollapsed && (
                <div className="absolute -inset-10 bg-gradient-to-r from-[#6C35DE]/10 to-[#00E5FF]/10 rounded-full opacity-0 group-hover:opacity-100 blur-[80px] transition-all duration-1000 -z-10" />
              )}
            </div>
          </div>
          
          {/* Desktop Collapse Toggle */}
          <button 
            onClick={onToggle}
            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-border rounded-full items-center justify-center shadow-md text-muted-foreground hover:text-primary transition-all z-10"
          >
            <div className={`transition-transform duration-500 ${isCollapsed ? 'rotate-180' : ''}`}>
              <X size={12} className="rotate-45" />
            </div>
          </button>

          {/* Close button for mobile */}
          <button 
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar">
          {displayMenu.map((item) => {
            const isActive = pathname === item.path;
            return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 relative group overflow-hidden cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#6C35DE]/10 to-[#00E5FF]/5 text-[#6C35DE] font-bold shadow-sm shadow-[#6C35DE]/5"
                      : "text-slate-500 dark:text-slate-400 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/60 hover:text-[#1E293B] dark:hover:text-white hover:translate-x-1"
                  } ${isCollapsed ? 'justify-center px-0' : ''}`}
                  title={isCollapsed ? item.label : ''}
                >
                  {/* Icon with animated background */}
                  <div className="relative">
                    <item.icon className={`w-5 h-5 relative z-10 transition-all duration-300 ${
                      isActive ? "stroke-[2.5]" : "group-hover:scale-110"
                    }`} />
                    {isActive && (
                      <div className="absolute inset-0 bg-[#6C35DE]/20 rounded-lg blur-sm animate-pulse" />
                    )}
                  </div>
                  
                  {!isCollapsed && <span className="relative z-10 text-[13px] font-bold tracking-tight">{item.label}</span>}
                  
                  {/* Hover effect background */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>
  
          {/* Footer Section */}
          <div className="p-4 space-y-4">
            {/* Conditional Help Card - Only for non-Super Admins */}
            {userRole !== "Super Admin" && !isCollapsed && (
              <div className="relative bg-gradient-to-br from-[#6C35DE]/10 via-[#00E5FF]/5 to-transparent rounded-2xl p-5 border border-[#6C35DE]/10 backdrop-blur-sm shadow-sm hover:shadow-[#6C35DE]/10 transition-all duration-300 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-[#6C35DE]/20 to-[#00E5FF]/20 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle className="w-5 h-5 text-[#6C35DE]" />
                    <p className="font-bold text-slate-800 dark:text-white text-sm">Need Help?</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                    Get instant support from our team
                  </p>
                  <button className="w-full bg-gradient-to-r from-[#6C35DE] to-[#5D2EBE] text-white py-2.5 rounded-xl text-sm font-semibold hover:shadow-sm hover:shadow-[#6C35DE]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group/btn uppercase tracking-widest shadow-lg shadow-[#6C35DE]/10">
                    <Sparkles className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                    Get Support
                  </button>
                </div>
              </div>
            )}
  
            {/* Logout Button */}
            <button 
              onClick={() => signOut({ callbackUrl: "/login" })}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all duration-300 group cursor-pointer active:scale-95 ${isCollapsed ? 'justify-center px-0' : ''}`}
            >
              <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              {!isCollapsed && <span className="text-xs font-black uppercase tracking-widest pl-1">Logout</span>}
            </button>
          </div>
      </aside>
    </>
  );
}
