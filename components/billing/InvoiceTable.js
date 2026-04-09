"use client";

import React, { useState } from "react";
import { FileText, User, CreditCard, Eye, Calendar, CheckCircle } from "lucide-react";
import RecordPaymentModal from "./RecordPaymentModal";

export default function InvoiceTable({ invoices, loading, onView, onUpdate }) {
  const [payModal, setPayModal] = useState({ isOpen: false, invoice: null });

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/60 dark:border-slate-800 overflow-hidden relative">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left min-w-[1000px]">
          <thead>
            <tr className="bg-[#F8FAFC]/50 dark:bg-slate-800/30 border-b border-[#E2E8F0] dark:border-slate-800">
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500">Billing Date</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500">Invoice #</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500">Student Info</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500 text-right">Amount Due</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500 text-center">Status</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-5"><div className="h-5 w-24 bg-slate-100 dark:bg-slate-800 rounded-lg" /></td>
                  <td className="px-6 py-5"><div className="h-5 w-32 bg-slate-100 dark:bg-slate-800 rounded-lg" /></td>
                  <td className="px-6 py-5"><div className="h-5 w-40 bg-slate-100 dark:bg-slate-800 rounded-lg" /></td>
                  <td className="px-6 py-5"><div className="h-5 w-20 bg-slate-100 dark:bg-slate-800 rounded-lg ml-auto" /></td>
                  <td className="px-6 py-5"><div className="h-8 w-24 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto" /></td>
                  <td className="px-6 py-5"><div className="h-9 w-24 bg-slate-100 dark:bg-slate-800 rounded-xl ml-auto" /></td>
                </tr>
              ))
            ) : invoices.length > 0 ? (
              invoices.map((invoice) => (
                <tr key={invoice._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-all group border-l-2 border-l-transparent hover:border-l-playcode-purple">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-sm">
                      <Calendar size={14} className="opacity-40" />
                      {new Date(invoice.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-white font-black text-sm uppercase tracking-tighter">
                      <FileText size={14} className="text-playcode-purple" />
                      {invoice.invoiceNumber}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-playcode-purple transition-colors">
                        <User size={16} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white uppercase tracking-tight text-sm">
                          {invoice.studentId?.name || "Deleted Student"}
                        </p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                          {invoice.studentId?.batchNumber || "N/A"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-1 font-black text-slate-800 dark:text-white">
                      <CreditCard size={14} className="text-playcode-purple opacity-40" />
                      ৳{invoice.totalAmount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                      invoice.status === "Paid" 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : "bg-rose-50 text-rose-700 border-rose-100"
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 text-slate-600 dark:text-slate-400 font-bold lowercase tracking-widest">
                      {invoice.status === "Unpaid" && (
                        <button 
                          onClick={() => setPayModal({ isOpen: true, invoice })}
                          className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all active:scale-95 shadow-sm shadow-emerald-500/5 group/paid cursor-pointer"
                          title="Record Payment"
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}
                      <button 
                        onClick={() => onView(invoice)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-playcode-purple hover:border-playcode-purple/20 hover:shadow-lg hover:shadow-playcode-purple/10 active:scale-95 transition-all cursor-pointer"
                      >
                        <Eye size={14} />
                        View / Print
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-24 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300">
                      <FileText size={32} />
                    </div>
                    <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">No invoices found for this period.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <RecordPaymentModal 
        isOpen={payModal.isOpen}
        onClose={() => setPayModal({ isOpen: false, invoice: null })}
        invoice={payModal.invoice}
        onUpdate={onUpdate}
      />
    </div>
  );
}
