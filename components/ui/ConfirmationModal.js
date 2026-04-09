"use client";

import React from "react";
import { X, AlertTriangle, Trash2, LogOut, Info } from "lucide-react";

export default function ConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Confirm Action", 
  message = "Are you sure you want to proceed?", 
  confirmLabel = "Confirm", 
  cancelLabel = "Cancel", 
  type = "danger" // danger, warning, info
}) {
  if (!isOpen) return null;

  const typeConfig = {
    danger: {
      icon: <Trash2 className="w-6 h-6 text-rose-500" />,
      bg: "bg-rose-50",
      btn: "bg-rose-500 hover:bg-rose-600 shadow-rose-200",
      accent: "border-rose-100"
    },
    warning: {
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
      bg: "bg-amber-50",
      btn: "bg-amber-500 hover:bg-amber-600 shadow-amber-200",
      accent: "border-amber-100"
    },
    info: {
      icon: <Info className="w-6 h-6 text-[#6C35DE]" />,
      bg: "bg-indigo-50",
      btn: "bg-[#6C35DE] hover:bg-[#5D2EBE] shadow-indigo-200",
      accent: "border-indigo-100"
    }
  };

  const config = typeConfig[type] || typeConfig.info;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-sm bg-white rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className={`w-16 h-16 rounded-3xl ${config.bg} flex items-center justify-center border-4 border-white shadow-xl`}>
              {config.icon}
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <h3 className="text-xl font-black text-[#1E293B] tracking-tight">{title}</h3>
            <p className="text-sm text-[#64748B] font-medium leading-relaxed px-2">
              {message}
            </p>
          </div>
        </div>
        
        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex flex-col gap-3">
          <button 
            onClick={onConfirm}
            className={`w-full py-4 rounded-2xl text-white font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg ${config.btn}`}
          >
            {confirmLabel}
          </button>
          <button 
            onClick={onClose}
            className="w-full py-4 rounded-2xl bg-white border border-slate-200 text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
