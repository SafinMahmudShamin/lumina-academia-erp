"use client";

import React from "react";
import { X, Layers } from "lucide-react";
import CreateBatchForm from "./CreateBatchForm";

export default function AddBatchModal({ isOpen, onClose, onSuccess }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-500"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-[#F8FAFC] dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-[40px] shadow-2xl border border-white/20 animate-in zoom-in-95 slide-in-from-bottom-10 duration-700">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800 p-6 md:p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6C35DE]/10 flex items-center justify-center text-[#6C35DE] shadow-sm transform rotate-3 hover:rotate-0 transition-transform">
              <Layers size={24} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1E293B] dark:text-white uppercase tracking-tight">
                Academy Batch Registry
              </h2>
              <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest mt-1">
                Provisioning and Infrastructure Control
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center cursor-pointer shadow-sm hover:shadow-md active:scale-90"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Form Body */}
        <div className="p-4 md:p-8">
           <CreateBatchForm 
             flat={true}
             onSuccess={() => {
               if (onSuccess) onSuccess();
               onClose();
             }} 
           />
        </div>

        {/* Decorative Footer Accent */}
        <div className="p-8 pt-0 flex justify-center text-[8px] font-black text-slate-300 uppercase tracking-[0.5em] pointer-events-none">
           PlayCode Academy • Infrastructure Management
        </div>
      </div>
    </div>
  );
}
