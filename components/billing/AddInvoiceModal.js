"use client";

import React from "react";
import { X, ShieldCheck, Receipt } from "lucide-react";
import CreateInvoiceForm from "./CreateInvoiceForm";

export default function AddInvoiceModal({ isOpen, onClose, onSuccess, invoice = null }) {
  if (!isOpen) return null;
  const editMode = !!invoice;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 font-['Plus_Jakarta_Sans']">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white/95 backdrop-blur-xl w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[2.5rem] shadow-2xl border border-white/40 animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-8 py-8 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-playcode-purple/10 flex items-center justify-center text-playcode-purple shadow-sm shadow-playcode-purple/5">
              <Receipt size={28} />
            </div>
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-[#1E293B] tracking-tight uppercase">
                {editMode ? 'Update Invoice Registry' : 'Generate New Invoice'}
              </h2>
              <p className="text-[11px] font-medium text-[#64748B] uppercase tracking-[0.2em] mt-0.5">
                {editMode ? 'Financial Modification System' : 'Dynamic Billing Infrastructure'}
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-all active:scale-90 shadow-sm"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <CreateInvoiceForm 
            flat={true} 
            editMode={editMode}
            initialData={invoice}
            onSuccess={() => {
              onSuccess();
              onClose();
            }} 
          />
        </div>
      </div>
    </div>
  );
}
