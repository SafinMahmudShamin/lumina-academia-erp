"use client";

import React, { useState, useEffect } from "react";
import Script from "next/script";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Download, Printer, Send, CheckCircle, AlertCircle, Clock, FileText } from "lucide-react";
import { toast } from "react-hot-toast";
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch target invoice data
  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        if (!id) return;
        const res = await fetch(`/api/invoices/${id}`);
        if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
        const data = await res.json();
        setInvoice(data);
      } catch (error) {
        console.error("Failed to fetch invoice:", error);
        toast.error("Could not load invoice details.");
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [id]);

  // Helper to convert any image to Base64 safely (handles CORS fallbacks)
  const imageToBase64 = async (url) => {
    try {
      const resp = await fetch(url);
      const blob = await resp.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.warn("Retrying direct draw for image:", url);
      return new Promise((resolve) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          canvas.getContext("2d").drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/png"));
        };
        img.onerror = () => resolve(url);
        img.src = url;
      });
    }
  };

  const handleDownload = async () => {
    const element = document.getElementById('invoice-content');
    if (!element) {
      toast.error("Invoice content not found.");
      return;
    }

    const { toPng } = await import('html-to-image');
    const { jsPDF } = await import('jspdf');
    const loadingToast = toast.loading("Processing Direct PDF Download...", { duration: 0 });

    // --- SAFARI-OPTIMIZED SANDBOX ---
    const sandbox = document.createElement('div');
    sandbox.id = 'invoice-pdf-sandbox';
    // Use opacity:0 and fixed position with MORE padding for side margins
    sandbox.setAttribute('style', 'position: fixed; top: 0; left: 0; width: 1300px; z-index: -1; opacity: 0; pointer-events: none; background: white; padding: 60px;');
    document.body.appendChild(sandbox);

    const clone = element.cloneNode(true);
    sandbox.appendChild(clone);

    try {
      // --- DEEP SANITIZE (No artifacts) ---
      const styleTag = document.createElement('style');
      styleTag.innerHTML = `
        #invoice-pdf-sandbox * { 
          box-shadow: none !important; 
          filter: none !important; 
          overflow: visible !important; 
          scrollbar-width: none !important;
          transition: none !important;
          animation: none !important;
        }
        #invoice-pdf-sandbox img { background: transparent !important; }
      `;
      sandbox.appendChild(styleTag);

      // Force clone dimensions
      clone.style.width = '1200px'; 
      clone.style.margin = '0';
      clone.style.boxShadow = 'none';

      // Parallelize image conversion for much faster processing
      const clonedImages = Array.from(clone.querySelectorAll('img'));
      await Promise.all(clonedImages.map(async (img) => {
        const base64 = await imageToBase64(img.src);
        img.src = base64;
        img.srcset = '';
      }));

      await new Promise(r => setTimeout(r, 800)); // Optimized render wait

      const dataUrl = await toPng(clone, {
        backgroundColor: '#FFFFFF',
        quality: 1,
        pixelRatio: 2,
        cacheBust: true,
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [clone.offsetWidth, clone.offsetHeight]
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, clone.offsetWidth, clone.offsetHeight, undefined, 'FAST');
      pdf.save(`Invoice-${invoice.invoiceNumber}.pdf`);
      
      toast.dismiss(loadingToast);
      toast.success("Ready! Direct PDF generated.");
    } catch (err) {
      console.error("Safari PDF Error:", err);
      toast.dismiss(loadingToast);
      toast.error("Format error. Please refresh the page manually.");
    } finally {
      document.body.removeChild(sandbox);
    }
  };

  const handleWhatsAppShare = () => {
    const phone = invoice.studentId?.phone || "";
    // Use the actual current URL to ensure the link is 100% correct regardless of the domain
    const shareUrl = window.location.origin + window.location.pathname;
    const message = `*PAYMENT CONFIRMATION - PLAYCODE ACADEMY*\n\nHello! This is an official payment confirmation for *${invoice.studentId?.name}*.\n\n*Invoice:* ${invoice.invoiceNumber}\n*Status:* ✅ SUCCESS / PAID\n*Amount:* ৳${invoice.totalAmount.toLocaleString()}\n\n📄 *View/Download Receipt:* ${shareUrl}\n\nThank you for choosing PlayCode Academy!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`, '_blank');
  };

  const handleSend = () => {
    const message = `Hello ${invoice.studentId?.name}, here is your Invoice (${invoice.invoiceNumber}) for ${invoice.month}. Total: ৳${invoice.totalAmount.toLocaleString()}. Thank you!`;
    const mailtoUrl = `mailto:?subject=Invoice ${invoice.invoiceNumber}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
    toast.success("Opening Email Client...");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="w-12 h-12 border-4 border-t-[#6C35DE] rounded-full animate-spin" style={{ borderColor: 'rgba(108, 53, 222, 0.2)' }} />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#64748B]">Loading Invoice Ledger...</p>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <div className="text-center py-20 px-4">
          <AlertCircle size={48} className="mx-auto text-rose-500 mb-4" />
          <h2 className="text-xl font-bold text-[#1E293B] uppercase">Invoice Not Found</h2>
          <button onClick={() => router.push("/billing")} className="mt-6 text-[#6C35DE] font-semibold underline">Back to Billing</button>
        </div>
      </div>
    );
  }

  // Database Sync for real items - DEFINED AFTER INVOICE CHECK
  const invoiceItems = (invoice.lineItems && invoice.lineItems.length > 0) 
    ? invoice.lineItems 
    : [{ description: `Monthly Tuition - ${invoice.month || 'Current Month'}`, duration: "Monthly", amount: invoice.totalAmount }];

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-[1000px] mx-auto px-4 pb-20 print:p-0 print:m-0 print:max-w-full print:bg-white">
      <style jsx global>{`
        @media print {
          /* Final override to prevent any print dialogs from working normally on this page if triggered */
          body { visibility: hidden !important; }
        }
      `}</style>
      
      {/* Design-3 Actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:hidden">
        <button
          onClick={() => router.push("/billing")}
          className="flex items-center gap-2 text-[#64748B] hover:text-[#1E293B] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Billing</span>
        </button>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button 
            onClick={handleDownload}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#64748B] hover:bg-[#F8FAFC] transition-all shadow-sm shadow-black/5"
          >
            <FileText className="w-4 h-4 text-[#6C35DE]" />
            <span className="font-semibold text-[#1E293B]">Save as PDF (A4)</span>
          </button>
          {/* REMOVED PRINT BUTTON TO PREVENT ACCIDENTAL CLICKS */}
          <button 
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#128C7E] transition-all shadow-sm shadow-[#25D366]/20"
            onClick={handleWhatsAppShare}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>WhatsApp</span>
          </button>
          <button 
            onClick={handleSend}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </div>

      {/* Design-3 Invoice Card */}
      <div id="invoice-content" className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: 'rgba(226, 232, 240, 0.5)', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        {/* Header with Status - More Compact & Enlarged Logo */}
        <div className="px-10 md:px-20 py-4 border-b" style={{ borderBottomColor: '#E2E8F0', backgroundColor: '#F8FAFC' }}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div style={{ flex: '0 0 auto', marginLeft: '-15px' }}>
              {/* Executive Logo - Enlarged and Shifted 10px Left */}
              <div className="relative w-80 h-24" style={{ backgroundColor: 'transparent' }}>
                <img 
                  src="/logo.webp" 
                  alt="PlayCode Academy" 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'contain', 
                    objectPosition: 'left',
                    backgroundColor: 'transparent' 
                  }}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 md:ml-auto">
              {/* Payment Type Badge - Only show if PAID */}
              {invoice.status === "Paid" && (
                <div 
                  className="px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest border flex items-center justify-center shrink-0" 
                  style={{ backgroundColor: '#EEF2FF', color: '#6366F1', borderColor: '#E0E7FF', minWidth: '100px' }}
                >
                  {invoice.paymentMethod || "CASH"}
                </div>
              )}
              
              {/* Status Badge - Dynamic PAID/UNPAID with Correct Styling */}
              <div 
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest shrink-0 border" 
                style={{ 
                  backgroundColor: invoice.status === "Paid" ? '#DCFCE7' : '#FEE2E2', 
                  color: invoice.status === "Paid" ? '#16A34A' : '#EF4444', 
                  borderColor: invoice.status === "Paid" ? '#BBF7D0' : '#FECACA', 
                  minWidth: '100px' 
                }}
              >
                {invoice.status === "Paid" ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    PAID
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    UNPAID
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Body - Finetuned Spacing Reductions */}
        <div className="px-10 md:px-20 pt-12 pb-10 md:pt-16 md:pb-16">
          
          {/* Invoice Title & ID - Moved to Body */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: '#1E293B' }}>Invoice</h1>
            <p className="text-sm font-bold mt-1" style={{ color: '#6C35DE' }}>
              #{invoice.invoiceNumber || "N/A"}
            </p>
          </div>

          {/* Company & Student Info - Flexbox for 100% Width */}
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-12" style={{ width: '100%', display: 'flex' }}>
            {/* From Section */}
            <div style={{ flex: 1, minWidth: '300px' }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: '#64748B' }}>From</p>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold" style={{ color: '#1E293B' }}>Lumina Academia</h3>
                <p className="text-sm font-semibold" style={{ color: '#6C35DE' }}>Advanced AI-Driven Education Management</p>
                <div className="pt-2 text-sm leading-[1.8] font-medium" style={{ color: '#64748B' }}>
                  <p><span style={{ color: '#94A3B8' }}>Address:</span> Academy Heights, Suite 100</p>
                  <p><span style={{ color: '#94A3B8' }}>Email:</span> playcodeacademyofficial@gmail.com</p>
                  <p><span style={{ color: '#94A3B8' }}>Phone/WhatsApp:</span> +880 19 1554 8705</p>
                </div>
              </div>
            </div>

            {/* Bill To Section - Aligned Far Right via marginLeft: 'auto' while keeping text left-aligned */}
            <div style={{ marginLeft: 'auto', textAlign: 'left' }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: '#64748B' }}>Bill To</p>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold" style={{ color: '#1E293B' }}>
                  {invoice.studentId?.name || "Student Name"} 
                  <span className="text-sm font-medium ml-2" style={{ color: '#94A3B8' }}>
                    ({(() => {
                      const age = invoice.studentId?.dob ? new Date().getFullYear() - new Date(invoice.studentId.dob).getFullYear() : 0;
                      if (age < 10) return "Kid";
                      if (age < 15) return "Junior";
                      return "Teen";
                    })()})
                  </span>
                </h3>
                <p className="text-xs font-medium mt-1 uppercase tracking-widest leading-none" style={{ color: '#64748B' }}>
                  Student ID: {invoice.studentId?.studentId || "N/A"}
                </p>
                <div className="pt-4 text-sm leading-[1.8] font-medium" style={{ color: '#64748B' }}>
                  <p className="mb-1">{invoice.studentId?.assignedCourse || "Course N/A"} | Grade {invoice.studentId?.grade || "N/A"} | {invoice.studentId?.school || "N/A"} | Batch: {invoice.studentId?.batchNumber || "N/A"}</p>
                  <p><span style={{ color: '#94A3B8' }}>Address:</span> {invoice.studentId?.address || "Address N/A"}</p>
                  <p><span style={{ color: '#94A3B8' }}>Parent:</span> {invoice.studentId?.parentName || "N/A"}</p>
                  <p>Email: {invoice.studentId?.email || "N/A"}</p>
                  <p>Phone: {invoice.studentId?.phone || "N/A"} {invoice.studentId?.phone2 && ` • ${invoice.studentId.phone2}`}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details Bar - Optimized 3-Column Layout (Left, Middle, Right) */}
          <div className="flex flex-row justify-between items-center mb-8 p-4 md:p-6 rounded-2xl" style={{ backgroundColor: '#F8FAFC', width: '100%', display: 'flex' }}>
            {/* Left: Invoice Date */}
            <div style={{ textAlign: 'left' }}>
              <p className="text-xs mb-1" style={{ color: '#64748B' }}>Invoice Date</p>
              <p className="font-semibold" style={{ color: '#1E293B' }}>{new Date(invoice.createdAt).toLocaleDateString()}</p>
            </div>

            {/* Middle: Due Date (Created Date + 5 Days) - Aligned Left */}
            <div style={{ textAlign: 'left' }}>
              <p className="text-xs mb-1" style={{ color: '#64748B' }}>Due Date</p>
              <p className="font-semibold" style={{ color: '#1E293B' }}>
                {new Date(new Date(invoice.createdAt).getTime() + (5 * 24 * 60 * 60 * 1000)).toLocaleDateString()}
              </p>
            </div>

            {/* Right: Billing Month - Aligned Left */}
            <div style={{ textAlign: 'left' }}>
              <p className="text-xs mb-1" style={{ color: '#64748B' }}>Billing Month</p>
              <p className="font-semibold" style={{ color: '#6C35DE' }}>{invoice.month || "Current"}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid #E2E8F0' }}>
                  <th className="text-left py-4 text-sm font-semibold uppercase tracking-wide" style={{ color: '#64748B' }}>Description</th>
                  <th className="text-left py-4 text-sm font-semibold uppercase tracking-wide hidden md:table-cell" style={{ color: '#64748B' }}>Duration</th>
                  <th className="text-right py-4 text-sm font-semibold uppercase tracking-wide" style={{ color: '#64748B' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceItems.map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td className="py-4">
                      <p className="font-semibold" style={{ color: '#1E293B' }}>{item.description}</p>
                      <p className="text-sm md:hidden mt-1" style={{ color: '#64748B' }}>{item.duration || "Month"}</p>
                    </td>
                    <td className="py-4 hidden md:table-cell" style={{ color: '#64748B' }}>{item.duration || "Month"}</td>
                    <td className="py-4 text-right font-semibold" style={{ color: '#1E293B' }}>৳{(item.amount || item.price)?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Section - Added 90px space below for clear separation */}
          <div className="flex justify-end mb-[90px]">
            <div className="w-full md:w-80 space-y-3">
              <div className="flex justify-between py-2">
                <span style={{ color: '#64748B' }}>Subtotal</span>
                <span className="font-semibold" style={{ color: '#1E293B' }}>৳{invoice.totalAmount?.toLocaleString()}</span>
              </div>
              {invoice.scholarshipOrDiscount > 0 && (
                <div className="flex justify-between py-2">
                  <span style={{ color: '#10B981' }}>Discount</span>
                  <span className="font-semibold" style={{ color: '#10B981' }}>-৳{invoice.scholarshipOrDiscount.toLocaleString()}</span>
                </div>
              )}
              <div style={{ borderTop: '2px solid #E2E8F0', paddingTop: '12px', marginTop: '12px' }}>
                <div className="flex justify-between">
                  <span className="text-lg font-bold" style={{ color: '#1E293B' }}>Total</span>
                  <span className="text-2xl font-bold" style={{ color: '#6C35DE' }}>৳{invoice.totalAmount?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl h-full border" style={{ backgroundColor: '#F8FAFC', borderColor: '#E2E8F0' }}>
              <h4 className="font-bold mb-4 uppercase tracking-widest text-[10px]" style={{ color: '#1E293B' }}>Payment Summary</h4>
              {invoice.status === "Paid" ? (
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span style={{ color: '#64748B' }}>Channel:</span>
                    <span className="font-semibold uppercase" style={{ color: '#1E293B' }}>
                      {(invoice.paymentMethod === 'bKash' || invoice.paymentMethod === 'bKash Merchant') ? 'bKash' : 
                       (invoice.paymentMethod === 'Nagad' || invoice.paymentMethod === 'Nagad Merchant') ? 'Nagad' : 
                       invoice.paymentMethod || "Not Specified"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: '#64748B' }}>Status:</span>
                    <span className="font-semibold uppercase tracking-widest flex items-center gap-2" style={{ color: '#10B981' }}>
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#10B981' }}></span>
                      SUCCESS / PAID
                    </span>
                  </div>
                  <p className="mt-2 pt-2 flex justify-between items-center border-t" style={{ color: '#64748B', borderTopColor: '#E2E8F0' }}>
                    <span>Invoiced By:</span>
                    <span className="font-bold uppercase" style={{ color: '#1E293B' }}>PCA Admin</span>
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="font-bold text-[10px] uppercase tracking-widest text-[#6C35DE] mb-2">How to Pay (bKash):</p>
                  
                  {/* bKash App Mode */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold" style={{ color: '#1E293B' }}>Option 1: bKash App (Recommended)</p>
                    <ul className="text-[10px] list-disc list-inside space-y-0.5" style={{ color: '#64748B' }}>
                      <li>Open bKash App & select <span className="font-bold">Send Money</span></li>
                      <li>Enter: <span className="font-bold text-[#6C35DE]">+880 19 1554 8705</span></li>
                      <li>Enter Amount & use <span className="font-bold underline">Student ID: {invoice.studentId?.studentId || "N/A"}</span> as Reference</li>
                    </ul>
                  </div>

                  {/* bKash Manual Mode */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold" style={{ color: '#1E293B' }}>Option 2: Dial *247# (Manual)</p>
                    <ul className="text-[10px] list-disc list-inside space-y-0.5" style={{ color: '#64748B' }}>
                      <li>Dial <span className="font-bold">*247#</span> and select <span className="font-bold">Send Money</span></li>
                      <li>Enter Receiver: <span className="font-bold">+880 19 1554 8705</span></li>
                      <li>Enter Amount & <span className="font-bold underline">Student ID: {invoice.studentId?.studentId || "N/A"}</span> as Reference</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {invoice.status === "Paid" && (
              <div className="p-6 bg-white rounded-2xl border h-full" style={{ borderColor: '#E2E8F0' }}>
                <h4 className="font-bold mb-4 uppercase tracking-widest text-[10px]" style={{ color: '#1E293B' }}>Official Proof</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-50" style={{ color: '#64748B' }}>Transaction ID</p>
                    <p className="font-mono font-bold text-lg tracking-wider" style={{ color: '#6C35DE' }}>{invoice.transactionId || "PCA-TXN-INTERNAL"}</p>
                  </div>
                  {invoice.receiptUrl && (
                    <div className="pt-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest mb-2 opacity-50" style={{ color: '#64748B' }}>Receipt Image</p>
                      <div className="relative w-full h-[180px] rounded-xl overflow-hidden border" style={{ backgroundColor: 'rgba(248, 250, 252, 0.5)', borderColor: '#F1F5F9' }}>
                        <Image src={invoice.receiptUrl} alt="Receipt" fill className="object-contain" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="mt-6 p-6 rounded-2xl" style={{ backgroundColor: '#F8FAFC' }}>
            <h4 className="font-bold mb-2" style={{ color: '#1E293B' }}>Notes</h4>
            <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>
              Thank you for choosing Lumina Academia! Contact us at playcodeacademyofficial@gmail.com
            </p>
          </div>
        </div>

        {/* Footer - Standardized Alignment Padding */}
        <div className="px-10 md:px-20 py-8 text-center border-t" style={{ backgroundColor: '#F8FAFC', borderTopColor: '#E2E8F0' }}>
          <p className="text-sm" style={{ color: '#64748B' }}>Computer-generated invoice. No signature required.</p>
          <p className="text-sm mt-2" style={{ color: '#94A3B8' }}>Lumina Academia © 2026</p>
        </div>
      </div>
    </div>
  );
}
