"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { 
  Calendar, 
  Clock, 
  Users, 
  BookOpen, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle, 
  Star, 
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Activity
} from "lucide-react";

export default function TeacherDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile/me");
        const json = await res.json();
        if (json.error) {
          toast.error(json.error);
        } else {
          setData(json.profile);
        }
      } catch (err) {
        console.error("Failed to fetch teacher dashboard:", err);
        toast.error("Connection error");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-[#6C35DE]/20 border-t-[#6C35DE] rounded-full animate-spin" />
        <p className="text-sm font-semibold text-[#64748B]">Initializing Faculty Portal...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-[#E2E8F0] shadow-sm">
        <Activity size={48} className="mx-auto text-[#64748B] mb-4" />
        <h2 className="text-xl font-bold text-[#1E293B]">Faculty Profile Not Found</h2>
        <p className="text-[#64748B] mt-2">Please contact administration to verify your teaching credentials.</p>
      </div>
    );
  }

  const quickStats = [
    { label: "Sessions Today", value: "4", icon: Calendar, color: "from-[#6C35DE] to-[#8B5CF6]" },
    { label: "Skills Logged", value: data.skills?.length || "0", icon: Users, color: "from-[#3B82F6] to-[#60A5FA]" },
    { label: "Pending Reviews", value: "8", icon: AlertCircle, color: "from-[#F59E0B] to-[#FBBF24]" },
    { label: "Faculty Rating", value: data.rating?.toString() || "5.0", icon: Star, color: "from-[#10B981] to-[#34D399]" },
  ];

  const todayClasses = [
    { time: "9:00 AM - 10:30 AM", title: data.skills?.[0] || "Advanced Session", students: 12, room: "Studio A", status: "upcoming" },
  ];

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-700 max-w-[1400px] mx-auto px-1 md:px-4 pb-20">
      
      {/* Welcome Header - Design-3 Hubohu */}
      <div className="bg-gradient-to-r from-[#1E293B] to-black rounded-[40px] p-8 md:p-12 text-white shadow-2xl shadow-black/20 relative overflow-hidden group">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6C35DE] blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative">
          <div>
            <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg group-hover:rotate-12 transition-all">
                  <ShieldCheck size={20} className="text-cyan-400" />
               </div>
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 leading-none">Verified Faculty Portal</p>
            </div>
            <h1 className="text-3xl md:text-5xl font-black mb-3 italic tracking-tight uppercase leading-tight">Welcome back, {data.name.split(' ')[0]}! 👋</h1>
            <p className="text-white/60 font-bold uppercase text-[11px] tracking-widest max-w-md italic">Ready to inspire the next generation of engineers? 4 sessions are locked in today.</p>
          </div>
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-2xl border border-white/10 px-8 py-6 rounded-[32px] shadow-2xl group-hover:-translate-y-2 transition-all">
            <div className="text-right">
              <p className="text-white/40 text-[10px] font-black uppercase tracking-widest leading-none mb-1">Station Date</p>
              <p className="font-black text-2xl uppercase italic leading-none text-cyan-400">Monday, Apr 6</p>
            </div>
          </div>
        </div>
      </div>

      {/* High-Performance Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-[32px] p-6 md:p-8 shadow-sm border border-[#E2E8F0]/50 dark:border-slate-800 transition-all hover:shadow-2xl hover:shadow-[#6C35DE]/5 group">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">{stat.label}</p>
            <p className="text-3xl md:text-4xl font-black text-[#1E293B] dark:text-white uppercase leading-none">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Heavy Column */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Today's Schedule - Live Session Tracking */}
          <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-[#E2E8F0]/50 p-8 md:p-10">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50 dark:border-slate-800">
               <h3 className="text-xl font-black text-[#1E293B] dark:text-white uppercase italic tracking-tight">Daily Deployment</h3>
               <button className="text-[10px] font-black text-[#6C35DE] uppercase tracking-widest hover:translate-x-2 transition-transform">Full Calendar <ArrowRight size={14} className="inline ml-1" /></button>
            </div>
            <div className="space-y-6">
              {todayClasses.map((cls, i) => (
                <div 
                  key={i} 
                  className={`p-8 rounded-[32px] border-l-[8px] transition-all group ${
                    cls.status === "in-progress" 
                      ? "bg-gradient-to-r from-[#6C35DE]/5 to-transparent border-[#6C35DE] shadow-xl shadow-[#6C35DE]/5" 
                      : "bg-[#F8FAFC] dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-[#6C35DE]/30"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Clock className="w-4 h-4 text-[#64748B]" />
                        <span className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em]">{cls.time}</span>
                        {cls.status === "in-progress" && (
                          <span className="px-4 py-1 rounded-xl text-[9px] font-black uppercase bg-[#6C35DE] text-white animate-pulse shadow-sm shadow-[#6C35DE]/30">
                            Session Live
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-black text-[#1E293B] dark:text-white uppercase mb-2 group-hover:text-[#6C35DE] transition-colors">{cls.title}</h4>
                      <div className="flex flex-wrap items-center gap-6">
                        <span className="text-[10px] font-black text-[#64748B] uppercase tracking-widest"><Users className="w-3.5 h-3.5 inline mr-1.5 text-cyan-500" />{cls.students} Active Cohorts</span>
                        <span className="text-[10px] font-black text-[#64748B] uppercase tracking-widest italic">📍 Station {cls.room}</span>
                      </div>
                    </div>
                    <button className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                      cls.status === "in-progress"
                        ? "bg-[#6C35DE] text-white hover:bg-[#5D2EBE] shadow-lg shadow-[#6C35DE]/30 active:scale-95"
                        : "bg-white dark:bg-slate-900 text-[#6C35DE] border border-slate-200 dark:border-slate-800 hover:bg-[#6C35DE] hover:text-white"
                    }`}>
                      {cls.status === "in-progress" ? "Enter Session" : "Launch Session"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Progress Overview - Hubohu Fidelity */}
          <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-[#E2E8F0]/50 p-8 md:p-10">
            <h3 className="text-xl font-black text-[#1E293B] dark:text-white uppercase italic tracking-tight mb-8 leading-none">Cohort Progress Matrix</h3>
            <div className="space-y-8">
              {[
                { name: "Emma Wilson", course: "JavaScript Fund.", progress: 85, status: "excellent" },
                { name: "Oliver Chen", course: "React Beginners", progress: 92, status: "excellent" },
                { name: "Noah Brown", course: "HTML & CSS", progress: 45, status: "needs-help" },
              ].map((student, i) => (
                <div key={i} className="p-6 bg-[#F8FAFC] dark:bg-slate-800/40 rounded-[32px] border border-slate-100 dark:border-slate-800 group">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-base font-black text-[#1E293B] dark:text-white uppercase">{student.name}</p>
                      <p className="text-[9px] font-black text-[#64748B] uppercase tracking-widest mt-0.5 italic">{student.course}</p>
                    </div>
                    <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase italic tracking-widest border ${
                      student.status === "excellent" ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                      "bg-amber-50 text-amber-700 border-amber-100"
                    }`}>
                      {student.status === "excellent" ? "🌟 Elite Rank" : "⚠️ Monitor Status"}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-white dark:bg-slate-900 rounded-full overflow-hidden shadow-inner flex p-0.5 border border-slate-100 dark:border-slate-800">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 group-hover:shadow-[0_0_15px_rgba(108,53,222,0.3)] ${
                          student.status === "excellent" ? "bg-gradient-to-r from-emerald-400 to-cyan-400" : "bg-gradient-to-r from-amber-400 to-rose-400"
                        }`}
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-black text-[#1E293B] dark:text-white italic">{student.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Sidebar Column */}
        <div className="space-y-10">
          {/* Executive Quick Actions */}
          <div className="bg-gradient-to-br from-[#6C35DE] to-[#8B5CF6] rounded-[40px] p-8 md:p-10 text-white shadow-2xl shadow-[#6C35DE]/30 relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:scale-125 transition-transform duration-1000" />
            <h3 className="text-xl font-black mb-8 italic tracking-tight uppercase leading-none relative">Deployment Zone</h3>
            <div className="space-y-4 relative">
              <button className="w-full flex items-center justify-between p-5 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/20 backdrop-blur-md group/btn">
                <div className="flex items-center gap-3">
                   <BookOpen className="w-5 h-5" />
                   <span className="text-[11px] font-black uppercase tracking-widest">Create Syllabus</span>
                </div>
                <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
              <button className="w-full flex items-center justify-between p-5 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/20 backdrop-blur-md group/btn">
                <div className="flex items-center gap-3">
                   <MessageSquare className="w-5 h-5" />
                   <span className="text-[11px] font-black uppercase tracking-widest">Broadcast Alert</span>
                </div>
                <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
              <button className="w-full flex items-center justify-between p-5 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/20 backdrop-blur-md group/btn">
                <div className="flex items-center gap-3">
                   <CheckCircle className="w-5 h-5" />
                   <span className="text-[11px] font-black uppercase tracking-widest">Grade Ledger</span>
                </div>
                <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          {/* Pending Academic Record Submissions */}
          <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-[#E2E8F0]/50 p-8 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-[#1E293B] dark:text-white uppercase italic tracking-tight leading-none">Payloads</h3>
              <AlertCircle size={20} className="text-amber-500 animate-pulse" />
            </div>
            <div className="space-y-6">
              {[
                { name: "Emma Wilson", task: "Variables Lab", time: "2h ago" },
                { name: "Oliver Chen", task: "React Component", time: "5h ago" },
              ].map((sub, i) => (
                <div key={i} className="p-5 bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-100 dark:border-slate-800 group hover:border-[#6C35DE]/20 transition-all">
                  <div className="flex justify-between items-start mb-2">
                     <p className="text-[11px] font-black text-[#1E293B] dark:text-white uppercase leading-none">{sub.name}</p>
                     <p className="text-[9px] font-black text-rose-500 uppercase italic leading-none">PENDING</p>
                  </div>
                  <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest mb-4 leading-none">{sub.task}</p>
                  <div className="flex justify-between items-center">
                     <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">{sub.time} RECORDED</span>
                     <button className="text-[9px] font-black text-[#6C35DE] uppercase tracking-widest hover:underline">Review Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Faculty KIPs */}
          <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-[#E2E8F0]/50 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-50 dark:border-slate-800">
               <TrendingUp className="w-5 h-5 text-emerald-500" />
               <h3 className="text-lg font-black text-[#1E293B] dark:text-white uppercase italic tracking-tight">KIP Matrix</h3>
            </div>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-widest mb-3">
                  <span className="text-slate-400">Sessions Cleared</span>
                  <span className="text-slate-800 dark:text-white italic">24/30</span>
                </div>
                <div className="h-2 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800">
                  <div className="h-full bg-gradient-to-r from-[#6C35DE] to-cyan-400 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-widest mb-3">
                  <span className="text-slate-400">Ledger Compliance</span>
                  <span className="text-slate-800 dark:text-white italic">42/50</span>
                </div>
                <div className="h-2 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" style={{ width: '84%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
