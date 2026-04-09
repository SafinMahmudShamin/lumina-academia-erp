"use client";

import React, { useState } from "react";
import { X, CreditCard, Upload, Loader2, CheckCircle2, FileText, ImageIcon } from "lucide-react";
import { toast } from "react-hot-toast";

export default function RecordPaymentModal({ isOpen, onClose, invoice, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    if (!invoice) return;

    setLoading(true);
    try {
      let receiptUrl = "";

      // 1. Upload File if exists
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (uploadData.url) {
          receiptUrl = uploadData.url;
        }
      }

      // 2. Update Invoice
      const res = await fetch(`/api/invoices/${invoice._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "Paid",
          transactionId,
          receiptUrl,
        }),
      });

      if (res.ok) {
        toast.success("Payment recorded successfully!");
        if (onUpdate) onUpdate();
        onClose();
      } else {
        toast.error("Failed to record payment.");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !invoice) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        {/* Header */}
        <div className="px-8 py-6 bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <CreditCard size={24} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight">Record Payment</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/70 italic">Finalizing Ledger Sync</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleRecordPayment} className="p-8 space-y-8">
          {/* Invoice Brief */}
          <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-emerald-500 shadow-sm">
                <FileText size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoicing</p>
                <p className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight italic">{invoice.invoiceNumber}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount Due</p>
              <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">৳{invoice.totalAmount.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Transaction ID */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">TRX ID / Reference</label>
              <div className="relative group">
                <input 
                  type="text"
                  required
                  className="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:border-emerald-500 outline-none text-sm font-bold text-slate-700 dark:text-white transition-all placeholder:text-slate-300"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. BKASH-12345678"
                />
                <CreditCard size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
              </div>
            </div>

            {/* Receipt Upload */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">Upload Receipt Photo</label>
              <div className="relative">
                {preview ? (
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden border-2 border-dashed border-emerald-500/30 group">
                    <img src={preview} alt="Receipt Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => {setFile(null); setPreview(null);}}
                      className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-red-500 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                    >
                      <X size={16} />
                    </button>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <p className="text-[10px] font-black text-white uppercase tracking-widest">Change Photo</p>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-40 bg-slate-50 dark:bg-slate-800/30 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:border-emerald-500/30 transition-all group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-slate-300 group-hover:text-emerald-500 transition-all group-hover:scale-110">
                        <Upload size={24} />
                      </div>
                      <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-wider group-hover:text-slate-600 transition-colors">Select Invoice Image</p>
                      <p className="mt-1 text-[8px] text-slate-300 uppercase tracking-[0.2em]">MAX 5MB (JPG, PNG)</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-4">
            <button 
              type="submit"
              disabled={loading || !transactionId}
              className="w-full h-16 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-500/20 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  Confirm Ledger Update
                  <CheckCircle2 size={20} />
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-slate-400 italic uppercase tracking-wider font-bold">
              This will update the invoice status to PAID globally.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
