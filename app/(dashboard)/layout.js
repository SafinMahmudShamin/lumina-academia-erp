"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TopNav from '@/components/dashboard/TopNav';
import { useSession } from 'next-auth/react';

export default function DashboardLayout({ children }) {
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const userRole = session?.user?.role || "Super Admin";

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-500 font-sans text-foreground">
      {/* Designer-Sync Sidebar Segment with Collapsible Logic */}
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        userRole={userRole}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden w-full lg:w-auto relative">
        {/* Designer-Sync Header Segment */}
        <TopNav toggleMobileSidebar={() => setSidebarOpen(true)} />
        
        {/* Page Content - Designer-Sync Padding (p-4 md:p-6 lg:p-8) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto w-full animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
