"use client";

import React from "react";
import { X, AlertTriangle, Trash2 } from "lucide-react";

export default function DeleteConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Delete Record", 
  message = "Are you sure you want to permanently delete this record? This action cannot be undone.",
  loading = false 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 font-['Plus_Jakarta_Sans']">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white/95 backdrop-blur-xl w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl border border-white/40 animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
        
        {/* Header Decor */}
        <div className="h-2 bg-rose-500/20" />
        
        <div className="p-8">
          <div className="flex flex-col items-center text-center gap-4">
            {/* Warning Icon */}
            <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 shadow-sm shadow-rose-500/10">
              <AlertTriangle size={32} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight uppercase">{title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[280px] mx-auto">
                {message}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={onConfirm}
              disabled={loading}
              className="h-14 bg-rose-500 text-white rounded-2xl font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-rose-500/20 hover:bg-rose-600 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Trash2 size={16} />
                  Confirm Delete
                </>
              )}
            </button>
            <button
              onClick={onClose}
              disabled={loading}
              className="h-14 bg-slate-50 text-slate-600 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-100 transition-all active:scale-95 disabled:opacity-50"
            >
              Cancel Operation
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-800 transition-all active:scale-90"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
