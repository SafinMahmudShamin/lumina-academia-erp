"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle, Clock } from "lucide-react";

export default function InvoiceTemplate({ invoice }) {
  if (!invoice) return null;

  // Design-3 Specific Structure Synchronization
  const invoiceData = {
    id: invoice.invoiceNumber || "INV-2026-001",
    date: new Date(invoice.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    dueDate: new Date(new Date(invoice.createdAt).getTime() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: invoice.status || "Pending",
    paidDate: invoice.status === "Paid" ? new Date(invoice.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "-",
    student: {
      name: invoice.studentId?.name || "Student Name",
      email: invoice.studentId?.email || "student@email.com",
      phone: invoice.studentId?.phone || "Contact Number",
      secondaryPhone: invoice.studentId?.phone2 || "",
      studentID: invoice.studentId?._id?.toString().slice(-6).toUpperCase() || "N/A",
      academicInfo: `${invoice.studentId?.assignedCourse || "Course N/A"} | Grade ${invoice.studentId?.grade || "N/A"} | ${invoice.studentId?.school || "N/A"} | Batch: ${invoice.studentId?.batchNumber || "N/A"}`,
      age: (() => {
        const age = invoice.studentId?.dob ? new Date().getFullYear() - new Date(invoice.studentId.dob).getFullYear() : 0;
        if (age < 10) return "Kid";
        if (age < 15) return "Junior";
        return "Teen";
      })(),
      fullAddress: invoice.studentId?.address || "Address N/A",
      address: `Parent: ${invoice.studentId?.parentName || "N/A"}`,
    },
    items: invoice.lineItems || [
      { description: `Monthly Tuition - ${invoice.month || 'Current Month'}`, duration: "Monthly", amount: invoice.totalAmount }
    ],
    subtotal: invoice.totalAmount || 0,
    tax: 0,
    discount: invoice.scholarshipOrDiscount || 0,
    total: invoice.totalAmount || 0,
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden print:shadow-none print:border-none">
      {/* Design-3 Same-to-Same Header with Status */}
      <div className="px-6 md:px-8 py-6 border-b border-[#E2E8F0] bg-gradient-to-r from-[#F8FAFC] to-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Invoice</h1>
          </div>
          <div className="flex items-center gap-3">
            {invoiceData.status === "Paid" ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl border border-green-200">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Paid</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-xl border border-amber-200">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">Unpaid</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Invoice Body - Hubohu Design-3 */}
      <div className="px-6 md:px-8 py-8">
        {/* Company & Student Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* From */}
          <div>
            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-3">From</p>
            <h3 className="text-xl font-bold text-[#1E293B] mb-2">PlayCode Academy</h3>
            <p className="text-sm text-[#64748B] mb-1">World-Class Tech Education</p>
            <p className="text-sm text-[#64748B] mb-1">Academy Heights, Suite 100</p>
            <p className="text-sm text-[#64748B] mb-1">playcodeacademyofficial@gmail.com</p>
            <p className="text-sm text-[#64748B]">+880 (123) 456-789</p>
          </div>

          {/* To */}
          <div>
            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-3">Bill To</p>
            <h3 className="text-xl font-bold text-[#1E293B] mb-0.5">{invoiceData.student.name} <span className="text-sm font-medium text-[#94A3B8]">({invoiceData.student.age})</span></h3>
            <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-[0.2em] mb-4">Student ID: {invoiceData.student.studentID}</p>
            
            <div className="text-sm text-[#64748B] space-y-1">
              <p className="font-medium text-[#475569]">{invoiceData.student.academicInfo}</p>
              <p><span className="text-[#94A3B8]">Address:</span> {invoiceData.student.fullAddress}</p>
              <p><span className="text-[#94A3B8]">Parent:</span> {invoiceData.student.parentName || "N/A"}</p>
              <p><span className="text-[#94A3B8]">Email:</span> {invoiceData.student.email}</p>
              <p><span className="text-[#94A3B8]">Phone:</span> {invoiceData.student.phone} {invoiceData.student.secondaryPhone && `• ${invoiceData.student.secondaryPhone}`}</p>
            </div>
          </div>
        </div>

        {/* Invoice Details Bar - Design-3 Hubohu */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 md:p-6 bg-[#F8FAFC] rounded-2xl">
          <div>
            <p className="text-xs text-[#64748B] mb-1">Invoice Date</p>
            <p className="font-semibold text-[#1E293B]">{invoiceData.date}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B] mb-1">Due Date</p>
            <p className="font-semibold text-[#1E293B]">{invoiceData.dueDate}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B] mb-1">Paid Date</p>
            <p className="font-semibold text-[#10B981]">{invoiceData.paidDate}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B] mb-1">Invoice Total</p>
            <p className="font-bold text-[#1E293B] text-lg">৳{invoiceData.total.toLocaleString()}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-8 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#E2E8F0]">
                <th className="text-left py-4 text-sm font-semibold text-[#64748B] uppercase tracking-wide">Description</th>
                <th className="text-left py-4 text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden md:table-cell">Duration</th>
                <th className="text-right py-4 text-sm font-semibold text-[#64748B] uppercase tracking-wide">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {invoiceData.items.map((item, i) => (
                <tr key={i}>
                  <td className="py-4">
                    <p className="font-semibold text-[#1E293B]">{item.description}</p>
                    <p className="text-sm text-[#64748B] md:hidden mt-1">{item.duration || "Month"}</p>
                  </td>
                  <td className="py-4 text-[#64748B] hidden md:table-cell">{item.duration || "Month"}</td>
                  <td className="py-4 text-right font-semibold text-[#1E293B]">৳{(item.amount || item.price)?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Section matching Design-3 */}
        <div className="flex justify-end">
          <div className="w-full md:w-80 space-y-3">
            <div className="flex justify-between py-2">
              <span className="text-[#64748B]">Subtotal</span>
              <span className="font-semibold text-[#1E293B]">৳{invoiceData.subtotal.toLocaleString()}</span>
            </div>
            {invoiceData.discount > 0 && (
              <div className="flex justify-between py-2">
                <span className="text-[#10B981]">Discount</span>
                <span className="font-semibold text-[#10B981]">-৳{invoiceData.discount.toLocaleString()}</span>
              </div>
            )}
            <div className="border-t-2 border-[#E2E8F0] pt-3 mt-3">
              <div className="flex justify-between">
                <span className="text-lg font-bold text-[#1E293B]">Total</span>
                <span className="text-2xl font-bold text-[#6C35DE]">৳{invoiceData.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Verification Section - High-Fidelity Sequence */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/5 p-6 rounded-2xl border border-[#6C35DE]/10">
          {/* Column 1: Payment Summary */}
          <div>
            <h4 className="font-bold text-[#1E293B] mb-4 uppercase tracking-widest text-[10px]">Payment Summary</h4>
            <div className="space-y-3 text-sm">
              {invoice.status === "Paid" ? (
                <div className="animate-in fade-in duration-500 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B]">Channel:</span>
                    <span className="font-semibold text-[#1E293B] uppercase">
                      {(invoice.paymentMethod === 'bKash' || invoice.paymentMethod === 'bKash Merchant') ? 'bKash Merchant' : 
                       (invoice.paymentMethod === 'Nagad' || invoice.paymentMethod === 'Nagad Merchant') ? 'Nagad Merchant' : 
                       invoice.paymentMethod === 'Bank' ? 'Bank Transfer' : 
                       invoice.paymentMethod === 'Cash' ? 'Cash Payment' : 
                       invoice.paymentMethod === 'Other' ? 'Other Reference' : 
                       invoice.paymentMethod || "Not Specified"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between group/status">
                    <span className="text-[#64748B]">Status:</span>
                    <span className="font-semibold text-[#10B981] uppercase tracking-widest flex items-center gap-2 whitespace-nowrap">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                      SUCCESS / PAID
                    </span>
                  </div>
                   <p className="text-[#64748B] mt-2 pt-2 border-t border-[#6C35DE]/10 flex justify-between items-center">
                    <span>Invoiced By:</span>
                    <span className="font-bold text-[#1E293B] uppercase">{invoice.createdBy?.name || "PCA Administrator"}</span>
                   </p>
                </div>
              ) : (
                <div className="animate-in slide-in-from-bottom-2 duration-500 space-y-3">
                  <p className="text-[10px] font-bold text-[#64748B] uppercase mb-1">bKash Merchant</p>
                  <p className="text-sm font-bold text-[#1E293B]">01700-000000</p>
                  <p className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mt-4">Awaiting Payment</p>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Official REF & Proof */}
          {invoice.status === "Paid" && (
            <div className="border-l border-[#6C35DE]/10 pl-6">
              <h4 className="font-bold text-[#1E293B] mb-4 uppercase tracking-widest text-[10px]">Official Proof of Payment</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest mb-1 opacity-60 italic">REF / Transaction ID</p>
                  <p className="font-mono font-bold text-[#6C35DE] text-lg tracking-wider bg-white px-3 py-1 rounded-lg border border-[#6C35DE]/10 shadow-sm inline-block">{invoice.transactionId || "PCA-TXN-INTERNAL"}</p>
                </div>
                
                {invoice.receiptUrl && (
                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest mb-2 opacity-60 italic">Verified Document Proof:</p>
                    <div className="relative w-full h-[150px] rounded-xl overflow-hidden border border-white shadow-md">
                      <Image 
                        src={invoice.receiptUrl} 
                        alt="Official Receipt" 
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Design-3 Specific Notes Section */}
        <div className="mt-6 p-6 bg-[#F8FAFC] rounded-2xl">
          <h4 className="font-bold text-[#1E293B] mb-2">Notes</h4>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Thank you for choosing PlayCode Academy! We appreciate your trust in our educational programs. 
            If you have any questions about this invoice, please contact our billing department at playcodeacademyofficial@gmail.com
          </p>
        </div>
      </div>

       {/* Design-3 Same-to-Same Footer */}
      <div className="px-6 md:px-8 py-6 bg-[#F8FAFC] border-t border-[#E2E8F0] text-center">
        <p className="text-sm text-[#64748B]">
          This is a computer-generated invoice and does not require a signature.
        </p>
        <p className="text-xs text-[#94A3B8] mt-2 uppercase tracking-[0.2em] font-medium">
          PlayCode Academy Portfolio © 2026 • Verified Record
        </p>
      </div>
    </div>
  );
}
