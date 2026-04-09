"use client";

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  GraduationCap, 
  DollarSign, 
  Calendar,
  Clock,
  Loader2,
  RefreshCw
} from "lucide-react";
import { SkeletonCard, Skeleton } from '@/components/ui/Skeleton';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState({
    metrics: [],
    recentLeads: [],
    upcomingClasses: [],
    loading: true,
    error: null,
    lastUpdated: null
  });

  const iconMap = {
    GraduationCap: GraduationCap,
    Users: Users,
    DollarSign: DollarSign,
    Calendar: Calendar
  };

  useEffect(() => {
    setMounted(true);
    async function fetchDashboardData() {
      try {
        const res = await fetch('/api/dashboard/stats');
        const stats = await res.json();
        
        if (stats.error) throw new Error(stats.error);
        
        setData({
          metrics: stats.metrics,
          recentLeads: stats.recentLeads || [],
          upcomingClasses: stats.upcomingClasses || [],
          leadsBySource: stats.leadsBySource || [],
          lastUpdated: stats.lastUpdated,
          loading: false,
          error: null
        });
      } catch (err) {
        setData(prev => ({ ...prev, loading: false, error: err.message }));
      }
    }
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Dashboard Overview</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base">Welcome back! Here's what's happening with PlayCode Academy today.</p>
        </div>
        <div className="hidden md:block">
          <div className="px-4 py-2 bg-white border border-[#E2E8F0]/50 rounded-xl text-xs font-semibold text-[#64748B] shadow-sm flex items-center gap-2">
            <RefreshCw size={14} className={data.loading ? "animate-spin" : ""} />
            Last updated: {data.lastUpdated ? new Date(data.lastUpdated).toLocaleTimeString() : "..."}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {data.loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="h-32 md:h-40 bg-white rounded-2xl border border-[#E2E8F0]/50 animate-pulse" />
          ))
        ) : (
          data.metrics.map((metric, i) => {
            const Icon = metric.label === "Conversion Rate" ? TrendingUp : (iconMap[metric.icon] || GraduationCap);
            
            return (
              <div key={i} className="bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 hover:shadow-md hover:shadow-black/5 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-sm shadow-black/10`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <span className="flex items-center gap-1 text-xs md:text-sm font-semibold text-[#10B981]">
                    <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                    {metric.change}
                  </span>
                </div>
                <p className="text-[#64748B] text-xs md:text-sm mb-1">{metric.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl md:text-3xl font-bold text-[#1E293B]">{metric.value}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Analytics & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Live Activity Feed */}
         <div className="lg:col-span-2 bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50">
          <h3 className="text-base md:text-lg font-bold text-[#1E293B] mb-4">Recent Leads Pipeline</h3>
          <div className="space-y-3">
            {data.recentLeads.length > 0 ? (
              data.recentLeads.map((lead, i) => (
                <div key={lead._id} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-xl hover:bg-[#F1F5F9] transition-colors border border-transparent hover:border-[#E2E8F0]/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#6C35DE]/10 flex items-center justify-center text-[#6C35DE] font-bold text-xs">
                      {lead.studentName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-[#1E293B] text-xs md:text-sm">{lead.studentName}</p>
                      <p className="text-[10px] md:text-xs text-[#64748B] flex items-center gap-1">
                         <Clock size={10} /> {new Date(lead.createdAt).toLocaleDateString()} via <span className="text-[#6C35DE] font-medium">{lead.source || "Direct"}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      lead.status === "New" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                      lead.status === "Contacted" ? "bg-yellow-50 text-yellow-600 border border-yellow-100" :
                      lead.status === "Converted" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                      "bg-red-50 text-red-600 border border-red-100"
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-10 text-center text-[#64748B] text-sm italic">No recent activity recorded yet.</div>
            )}
          </div>
        </div>

        {/* Lead Source Analysis */}
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50">
          <h3 className="text-base md:text-lg font-bold text-[#1E293B] mb-4">Lead Source Analysis</h3>
          <div className="space-y-4">
            {data.leadsBySource && data.leadsBySource.length > 0 ? (
              data.leadsBySource.map((source, i) => {
                const total = data.leadsBySource.reduce((acc, curr) => acc + curr.count, 0);
                const percentage = Math.round((source.count / total) * 100);
                
                return (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#1E293B] uppercase tracking-wider">{source.source}</span>
                      <span className="text-[#64748B]">{source.count} leads</span>
                    </div>
                    <div className="h-2 w-full bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#6C35DE] to-[#00E5FF] rounded-full transition-all duration-1000"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-10 text-center text-[#64748B] text-sm italic">Analysis data pending...</div>
            )}
          </div>
          
          <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-[10px] text-[#64748B] leading-relaxed uppercase font-bold tracking-widest text-center">
              Strategy Tip: Most of your leads are coming from <span className="text-[#6C35DE]">{data.leadsBySource?.[0]?.source || "Direct"}</span> channels.
            </p>
          </div>
        </div>
      </div>

      {/* Secondary Activity */}
      <div className="grid grid-cols-1 gap-6 pb-12">
        {/* Active Batches - Task 23 Sync */}
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base md:text-lg font-bold text-[#1E293B]">Ongoing Classes (Real-Time)</h3>
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#64748B] uppercase tracking-widest bg-[#F8FAFC] px-3 py-1 rounded-lg border border-[#E2E8F0]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Sessions
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.upcomingClasses.length > 0 ? (
              data.upcomingClasses.map((cls, i) => (
                <div key={i} className="p-4 bg-[#F8FAFC] rounded-2xl hover:bg-white hover:shadow-md border border-[#E2E8F0]/50 transition-all group cursor-default">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0]/50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-sm transition-all duration-300">
                    <GraduationCap size={20} className="text-[#6C35DE]" />
                  </div>
                  <p className="font-bold text-[#1E293B] text-sm mb-1 group-hover:text-[#6C35DE] transition-colors">{cls.title}</p>
                  <p className="text-[10px] font-bold text-[#64748B] mb-3 uppercase tracking-wider">{cls.time}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#E2E8F0]/30">
                    <span className="text-[10px] font-bold text-[#6C35DE] uppercase tracking-widest">{cls.students} Enrolled</span>
                    <div className="flex -space-x-2">
                       {[...Array(Math.min(cls.students || 0, 3))].map((_, j) => (
                         <div key={j} className="w-5 h-5 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[8px] font-bold text-[#6C35DE]">
                           {String.fromCharCode(65 + j)}
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-10 text-center text-[#64748B] text-sm italic col-span-full border border-dashed border-[#E2E8F0] rounded-2xl">No active classes found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
