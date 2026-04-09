"use client";

import React, { useState, useEffect } from "react";
import { Plus, Search, Filter, Layers, Users, Calendar, Clock, BookOpen, User } from "lucide-react";
import { useSession } from "next-auth/react";
import AddBatchModal from "@/components/classes/AddBatchModal";
import toast from "react-hot-toast";

export default function BatchesPage() {
  const { data: session } = useSession();
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const fetchBatches = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/batches");
      const data = await res.json();
      setBatches(data);
    } catch (error) {
      console.error("Failed to fetch batches:", error);
      toast.error("Could not load batches.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBatches();
  }, []);

  const filteredBatches = batches.filter(batch => {
    const matchesSearch = 
      (batch.batchNumber || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (batch.courseId?.name || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "All" || batch.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const formatSchedule = (schedule) => {
    if (!schedule || schedule.length === 0) return "No slots assigned";
    return schedule.map(s => `${s.dayOfWeek.slice(0, 3)} ${s.startTime}`).join(", ");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Batch Management</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base font-medium">Provision and manage academy class groups</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#6C35DE] text-white rounded-xl font-bold hover:bg-[#5D2EBE] hover:shadow-lg hover:shadow-[#6C35DE]/20 active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          <Plus size={18} /> Create New Batch
        </button>
      </div>

      {/* Modern Filter Section */}
      <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-4 md:p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search by ID or Course..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#6C35DE]/20 transition-all font-semibold"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {["All", "Group", "1-to-1", "Demo"].map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                  typeFilter === type 
                    ? "bg-[#6C35DE] text-white border-[#6C35DE] shadow-sm shadow-[#6C35DE]/20" 
                    : "bg-[#F8FAFC] text-[#64748B] border-transparent hover:bg-[#F1F5F9]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
           <div className="w-12 h-12 border-4 border-[#6C35DE]/10 border-t-[#6C35DE] rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBatches.map((batch) => {
            const studentCount = batch.students?.length || 0;
            const utilization = Math.round((studentCount / (batch.maxCapacity || 5)) * 100);
            
            return (
              <div key={batch._id} className="group bg-white rounded-[2.5rem] border border-[#E2E8F0]/80 shadow-sm shadow-black/5 hover:shadow-xl hover:shadow-[#6C35DE]/5 transition-all duration-500 overflow-hidden flex flex-col cursor-pointer border-transparent hover:border-[#6C35DE]/20">
                {/* Header Section */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#6C35DE] group-hover:scale-110 transition-transform duration-500 shadow-inner">
                      <Layers size={24} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all ${
                        batch.type === "1-to-1" ? "bg-rose-50 text-rose-600 border-rose-100" :
                        batch.type === "Demo" ? "bg-amber-50 text-amber-600 border-amber-100" :
                        "bg-[#6C35DE]/5 text-[#6C35DE] border-[#6C35DE]/10"
                    }`}>
                        {batch.type}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                        #{batch.batchNumber || "UNREGISTERED"}
                    </h3>
                    <h2 className="text-base font-bold text-[#1E293B] group-hover:text-[#6C35DE] transition-colors line-clamp-1">
                        {batch.courseId?.name || "Academic Program"}
                    </h2>
                  </div>
                </div>

                {/* Internal Info */}
                <div className="px-6 space-y-4 flex-1">
                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-400 shadow-sm">
                            <User size={14} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Academic Staff</p>
                            <p className="text-xs font-bold text-[#1E293B] truncate">{batch.teacherId?.name || "Unassigned"}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-400 shadow-sm">
                            <Clock size={14} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Weekly Schedule</p>
                            <p className="text-xs font-bold text-[#1E293B] truncate">{formatSchedule(batch.schedule)}</p>
                        </div>
                    </div>
                </div>

                {/* Progress/Capacity Footer */}
                <div className="p-6 pt-6 mt-auto">
                    <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                            <Users size={14} className="text-[#64748B]" />
                            <span className="text-[10px] font-black text-[#1E293B] uppercase tracking-widest">{studentCount}/{batch.maxCapacity || 5} Seats</span>
                        </div>
                        <span className="text-[10px] font-bold text-[#6C35DE]">{utilization}% Capacity</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                            className={`h-full transition-all duration-1000 ${
                                utilization >= 100 ? "bg-rose-500" : 
                                utilization >= 80 ? "bg-amber-500" : 
                                "bg-[#6C35DE]"
                            }`} 
                            style={{ width: `${utilization}%` }} 
                        />
                    </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredBatches.length === 0 && (
         <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-[#E2E8F0]">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Layers className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-[#1E293B]">No Batches Found</h3>
            <p className="text-[#64748B] mt-2">Adjust your filters or provision a new academy batch.</p>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="mt-6 px-8 py-3 bg-[#6C35DE] text-white rounded-xl font-bold hover:bg-[#5D2EBE] transition-all text-xs uppercase tracking-widest"
            >
                + Initialize New Batch
            </button>
         </div>
      )}

      <AddBatchModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchBatches}
      />
    </div>
  );
}
