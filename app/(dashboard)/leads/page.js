"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plus, Search, Filter, X, SlidersHorizontal } from "lucide-react";
import LeadTable from "@/components/leads/LeadTable";
import LeadCardGrid from "@/components/leads/LeadCardGrid";
import AddLeadForm from "@/components/leads/AddLeadForm";
import CustomSelect from "@/components/ui/CustomSelect";
import { useCallback } from "react";

export default function LeadsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'cards'
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sourceFilter, setSourceFilter] = useState("All Sources");

  // Fetch leads
  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error("Failed to fetch leads", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // Filter Logic
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      if (!lead) return false; // Safety check
      
      const matchesSearch = 
        (lead.studentName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (lead.parentName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (lead.phone || "").includes(searchTerm);
      
      const matchesStatus = statusFilter === "All Status" || lead.status === statusFilter;
      const matchesSource = sourceFilter === "All Sources" || lead.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [leads, searchTerm, statusFilter, sourceFilter]);

  const stats = [
    { label: "Total Leads", value: leads.length, color: "from-[#6C35DE] to-[#8B5CF6]" },
    { label: "New", value: leads.filter(l => l.status === "New").length, color: "from-[#3B82F6] to-[#60A5FA]" },
    { label: "Converted", value: leads.filter(l => l.status === "Converted").length, color: "from-[#10B981] to-[#34D399]" },
    { label: "Contacted", value: leads.filter(l => l.status === "Contacted").length, color: "from-[#F59E0B] to-[#FBBF24]" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-[#1E293B] tracking-tight">Lead Management</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base font-medium">Track and manage all student leads in one place</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-[#6C35DE] text-white rounded-2xl font-bold hover:bg-[#5D2EBE] transition-all shadow-xl shadow-[#6C35DE]/20 hover:shadow-2xl hover:shadow-[#6C35DE]/30 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add New Lead
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 hover:shadow-md transition-all duration-300">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg shadow-black/10`}>
              <div className="text-white text-xl font-bold">
                {loading ? "..." : stat.value}
              </div>
            </div>
            <p className="text-[#64748B] text-xs md:text-sm font-bold uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white/50 backdrop-blur-sm p-4 rounded-3xl border border-[#E2E8F0]/50 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8] group-focus-within:text-[#6C35DE] transition-colors" />
            <input 
              type="text"
              placeholder="Search by student, parent or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white border border-[#E2E8F0] rounded-2xl text-[#1E293B] focus:outline-none focus:ring-4 focus:ring-[#6C35DE]/5 focus:border-[#6C35DE] transition-all placeholder:text-[#94A3B8] font-medium"
            />
          </div>
          <div className="flex flex-wrap md:flex-nowrap gap-3 lg:w-fit">
             <div className="flex-1 min-w-[140px]">
               <CustomSelect 
                options={["All Status", "New", "Contacted", "Demo Booked", "Converted", "Lost"]}
                value={statusFilter}
                onChange={setStatusFilter}
                placeholder="Status"
               />
             </div>
             <div className="flex-1 min-w-[140px]">
               <CustomSelect 
                options={["All Sources", "Facebook", "Instagram", "WhatsApp", "Website", "Referral", "LinkedIn", "Google Ads", "Walk-in"]}
                value={sourceFilter}
                onChange={setSourceFilter}
                placeholder="Source"
               />
             </div>
             
             {/* View Mode Toggle */}
             <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
               <button 
                onClick={() => setViewMode("table")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-[#6C35DE] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 Table
               </button>
               <button 
                onClick={() => setViewMode("cards")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'cards' ? 'bg-white text-[#6C35DE] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 Cards
               </button>
             </div>

             {(searchTerm || statusFilter !== "All Status" || sourceFilter !== "All Sources") && (
               <button 
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All Status");
                  setSourceFilter("All Sources");
                }}
                className="h-12 px-4 flex items-center justify-center bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-colors tooltip"
                title="Clear Filters"
               >
                 <X size={20} />
               </button>
             )}
          </div>
        </div>
      </div>

      {/* Main Database Table Container */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-[#64748B]" />
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-[#64748B]">
              {searchTerm || statusFilter !== "All Status" || sourceFilter !== "All Sources" 
                ? `Filtered Leads (${filteredLeads.length})` 
                : "All Enquiry Pipeline Database"}
            </h3>
          </div>
        </div>
        {viewMode === "table" ? (
          <LeadTable 
            leads={filteredLeads} 
            loading={loading} 
            onUpdate={fetchLeads} 
          />
        ) : (
          <LeadCardGrid 
            leads={filteredLeads} 
            loading={loading} 
            onUpdate={fetchLeads} 
          />
        )}
      </div>

      {/* Add Lead Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar bg-white rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300">
            <AddLeadForm onSuccess={() => {
              setIsModalOpen(false);
              fetchLeads();
            }} onCancel={() => setIsModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
