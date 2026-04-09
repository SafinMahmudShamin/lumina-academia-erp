"use client";

import React, { useState } from "react";
import { 
  X, 
  User, 
  GraduationCap, 
  Phone, 
  Calendar, 
  Layers, 
  BookOpen, 
  CreditCard,
  Link as LinkIcon,
  ExternalLink,
  ShieldCheck,
  Zap,
  Edit3,
  MapPin,
  School,
  Milestone,
  FileText,
  Activity
} from "lucide-react";
import AddStudentModal from "./AddStudentModal";

export default function StudentDetailsModal({ isOpen, onClose, student }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  if (!isOpen || !student) return null;

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-500"
          onClick={onClose}
        />

        {/* Modal Container - High Density Overhaul */}
        <div className="relative bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[95vh] overflow-hidden rounded-[2rem] shadow-2xl border border-white/20 animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 flex flex-col">
          
          {/* Compact Header - 30% Smaller */}
          <div className="relative p-6 md:p-8 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/5 border-b border-slate-100 dark:border-slate-800">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all cursor-pointer z-10"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6C35DE] to-[#00E5FF] flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-[#6C35DE]/20 flex-shrink-0">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl md:text-3xl font-black text-[#1E293B] dark:text-white uppercase tracking-tight truncate">{student.name}</h2>
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                    student.status === "Active" 
                      ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                      : "bg-amber-50 text-amber-700 border-amber-100"
                  }`}>
                    {student.status}
                  </span>
                </div>
                <p className="text-[#64748B] font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                  <ShieldCheck size={12} className="text-[#6C35DE]" /> ID: {student._id?.slice(-6).toUpperCase()} • Joined {new Date(student.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Scrollable Content - Multi-Section Grid */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left Column: Academic & Portfolios (7 Cols) */}
              <div className="md:col-span-12 lg:col-span-7 space-y-8">
                
                {/* Academic Results Hub */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} className="text-[#6C35DE]" /> Academic Performance & Result History
                  </h3>
                  <div className="bg-[#F8FAFC] dark:bg-slate-800/40 rounded-3xl p-5 border border-[#E2E8F0] dark:border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-black text-[#1E293B] dark:text-white uppercase">Progress Level</p>
                        <p className="text-[10px] font-bold text-[#64748B]">{student.assignedCourse || "General Course"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-[#6C35DE]">75%</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Global Rank</p>
                      </div>
                    </div>
                    <div className="h-2 bg-[#E2E8F0] dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#6C35DE] to-[#00E5FF] rounded-full" style={{ width: '75%' }} />
                    </div>

                    {/* Result History List - High Density */}
                    <div className="pt-2">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Academic Milestones</p>
                      <div className="space-y-2">
                        {student.academicResults?.length > 0 ? (
                          student.academicResults.map((res, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                              <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[#6C35DE]/5 text-[#6C35DE] flex items-center justify-center text-[10px] font-black uppercase">{res.grade || "A"}</span>
                                <div>
                                  <p className="text-xs font-bold text-slate-800 dark:text-white uppercase">{res.level || "Module 1"}</p>
                                  <p className="text-[9px] text-slate-400 font-medium">{new Date(res.date).toLocaleDateString()}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-xs font-black text-slate-700">{res.score || 90}%</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Base evaluation pending</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Digital Portfolios */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <LinkIcon size={14} className="text-[#6C35DE]" /> Digital Portfolio History
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {student.portfolioLinks?.map((link, idx) => (
                      <a key={idx} href={link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:border-[#6C35DE]/30 hover:shadow-sm transition-all group">
                        <div className="flex items-center gap-3 min-w-0">
                          <BookOpen size={16} className="text-slate-400 group-hover:text-[#6C35DE] flex-shrink-0" />
                          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 truncate">{link.replace('https://', '')}</span>
                        </div>
                        <ExternalLink size={12} className="text-slate-300 group-hover:text-[#6C35DE]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Administrative & Info (5 Cols) */}
              <div className="md:col-span-12 lg:col-span-5 space-y-8">
                
                {/* Leads Stage Synchronization Info */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Zap size={14} className="text-[#0ea5e9]" /> Academy Context & Bio
                  </h3>
                  <div className="bg-slate-50/50 dark:bg-slate-800/20 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-5">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-cyan-500 shadow-sm"><School size={16} /></div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Institution</p>
                          <p className="text-sm font-bold text-slate-800 dark:text-white uppercase truncate">{student.school || "Unspecified School"}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-indigo-500 shadow-sm"><Milestone size={16} /></div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Academic Grade</p>
                          <p className="text-sm font-bold text-slate-800 dark:text-white">{student.grade || "Base Level"}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-500 shadow-sm"><MapPin size={16} /></div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Address</p>
                          <p className="text-sm font-bold text-slate-800 dark:text-white line-clamp-1">{student.address || "No Address on File"}</p>
                        </div>
                      </div>
                    </div>

                    {/* Admin Notes from Leads Stage */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                       <p className="text-[9px] font-black text-[#6C35DE] uppercase tracking-widest flex items-center gap-2"><FileText size={12} /> Confidential Notes</p>
                       <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-[#6C35DE]/5">
                          <p className="text-[11px] font-medium text-[#64748B] italic leading-relaxed">
                            {student.notes || "No administrative notes provided during lead conversion stage."}
                          </p>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Contact Hub */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Phone size={14} className="text-[#6C35DE]" /> Contact Infrastructure
                  </h3>
                  <div className="grid gap-3">
                    <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                      <div className="flex gap-3 items-center">
                        <Phone size={14} className="text-[#6C35DE]" />
                        <span className="text-xs font-bold text-slate-800 dark:text-white">{student.phone}</span>
                      </div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Primary</span>
                    </div>
                    {student.phone2 && (
                      <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                        <div className="flex gap-3 items-center">
                          <Phone size={14} className="text-[#6C35DE]" />
                          <span className="text-xs font-bold text-slate-800 dark:text-white">{student.phone2}</span>
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Alt Phone</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions - Shrunk & Fixed */}
          <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Billing Rate</p>
                  <p className="text-sm font-black text-[#1E293B] dark:text-white">৳{student.baseMonthlyFee}</p>
                </div>
             </div>
             
             <div className="flex items-center gap-3 w-full md:w-auto">
                <button 
                  onClick={onClose}
                  className="flex-1 md:flex-none px-6 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#64748B] hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Close Profile
                </button>
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="flex-1 md:flex-none px-10 py-3.5 bg-[#6C35DE] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#6C35DE]/20 hover:bg-[#5D2EBE] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Edit3 size={16} /> Edit Student Details
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Synchronized Edit Modal */}
      <AddStudentModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={() => {
           onClose(); // Close details modal after edit
           // Ideally we trigger a refresh here but onClose from parent StudentsPage will handle it
        }}
        initialData={student}
      />
    </>
  );
}
