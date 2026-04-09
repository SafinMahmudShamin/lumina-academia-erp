"use client";

import React from "react";
import { X, GraduationCap } from "lucide-react";
import AddStudentForm from "./AddStudentForm";

export default function AddStudentModal({ isOpen, onClose, onSuccess, initialData = null }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-[32px] shadow-2xl border border-white/20 animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 p-6 md:p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6C35DE]/10 flex items-center justify-center text-[#6C35DE] shadow-inner">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-[#1E293B] dark:text-white uppercase tracking-tight">
                {initialData ? "Edit Profile" : "Student Enrollment"}
              </h2>
              <p className="text-[10px] font-black text-[#64748B] uppercase tracking-widest mt-1">
                {initialData ? "Update the academy database record" : "Ready to onboard a new academy student"}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-10">
          <AddStudentForm 
            flat={true} 
            initialData={initialData}
            onSuccess={() => {
              if (onSuccess) onSuccess();
              onClose();
            }} 
          />
        </div>
      </div>
    </div>
  );
}
