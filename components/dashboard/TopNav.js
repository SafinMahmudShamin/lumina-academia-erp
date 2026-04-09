"use client";

import React from 'react';
import Image from 'next/image';
import { Search, Bell, ChevronDown, Menu } from "lucide-react";

export default function TopNav({ toggleMobileSidebar }) {
  return (
    <header className="h-20 sticky top-0 z-10 bg-white/70 backdrop-blur-2xl border-b border-[#E2E8F0]/50 px-4 md:px-6 lg:px-8 shadow-sm shadow-black/5">
      <div className="h-full flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMobileSidebar}
          className="lg:hidden p-2 hover:bg-[#F8FAFC] rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6 text-[#64748B]" />
        </button>

        {/* Search Bar - Ported EXACTLY */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search anything... (⌘K)"
              className="w-full h-10 md:h-12 pl-10 md:pl-12 pr-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full text-sm md:text-base text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00E5FF] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] flex items-center justify-center transition-colors">
            <Bell className="w-4 md:w-5 h-4 md:h-5 text-[#64748B]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#00E5FF] rounded-full ring-2 ring-white"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-[#E2E8F0]">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-[#1E293B]">Sarah Johnson</p>
              <p className="text-xs text-[#64748B]">Admin</p>
            </div>
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#6C35DE] to-[#00E5FF] flex items-center justify-center">
              <span className="text-white font-semibold text-sm">SJ</span>
            </div>
            <ChevronDown className="w-4 h-4 text-[#64748B] hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
