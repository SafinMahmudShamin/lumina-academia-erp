"use client";

import React, { useState, useEffect, useMemo } from "react";
import { 
  Plus, 
  Receipt, 
  DollarSign, 
  TrendingUp, 
  AlertCircle, 
  Eye, 
  Download,
  X,
  Printer,
  Pencil,
  Trash2,
  CheckCircle2,
  Search,
  Filter
} from "lucide-react";
import { useRouter } from "next/navigation";
import AddInvoiceModal from "@/components/billing/AddInvoiceModal";
import InvoiceTemplate from "@/components/billing/InvoiceTemplate";
import { toast } from "react-hot-toast";
import DeleteConfirmationModal from "@/components/common/DeleteConfirmationModal";

export default function BillingPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddInvoiceModalOpen, setIsAddInvoiceModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch Invoices
  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/invoices");
      const data = await res.json();
      const invoices = Array.isArray(data) ? data : [];
      setInvoices(invoices);
    } catch (error) {
      console.error("Failed to fetch invoices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleDeleteClick = (id) => {
    setInvoiceToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!invoiceToDelete) return;
    
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/invoices/${invoiceToDelete}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Invoice removed from registry.");
        fetchInvoices();
        setIsDeleteModalOpen(false);
      } else {
        toast.error("Failed to delete invoice.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setIsDeleting(false);
      setInvoiceToDelete(null);
    }
  };

  // Memoized Search & Filter Logic
  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const searchStr = searchQuery.toLowerCase();
      const matchesSearch = 
        invoice.invoiceNumber?.toLowerCase().includes(searchStr) ||
        invoice.studentId?.name?.toLowerCase().includes(searchStr) ||
        invoice.studentId?._id?.toString()?.toLowerCase()?.includes(searchStr) ||
        invoice.month?.toLowerCase().includes(searchStr) ||
        invoice.studentId?.batchNumber?.toString().includes(searchStr);

      const matchesStatus = statusFilter === "All" || 
        (statusFilter === "Paid" && invoice.status === "Paid") ||
        (statusFilter === "Unpaid" && invoice.status !== "Paid");

      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchQuery, statusFilter]);

  // Calculate Real-Time Stats
  const stats = useMemo(() => {
    const invoicesArray = Array.isArray(invoices) ? invoices : [];
    
    const totalRevenue = invoicesArray
      .filter(inv => inv.status === "Paid")
      .reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
    
    const pendingAmount = invoicesArray
      .filter(inv => inv.status === "Pending")
      .reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
    
    const pendingCount = invoicesArray.filter(inv => inv.status === "Pending").length;

    return [
      { label: "Total Revenue", value: `৳${totalRevenue.toLocaleString()}`, change: "+12.5%", icon: DollarSign, color: "from-[#10B981] to-[#34D399]" },
      { label: "Pending Payments", value: `৳${pendingAmount.toLocaleString()}`, count: `${pendingCount} invoices`, icon: AlertCircle, color: "from-[#F59E0B] to-[#FBBF24]" },
      { label: "Monthly Growth", value: "+18%", subtext: "vs last month", icon: TrendingUp, color: "from-[#6C35DE] to-[#8B5CF6]" },
    ];
  }, [invoices]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto px-4 md:px-6 pb-20">
      
      {/* Page Header - Design-3 Hubohu */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Billing & Payments</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base">Track revenue and manage academy invoices</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => setIsAddInvoiceModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] shadow-sm shadow-[#6C35DE]/20 transition-all active:scale-95"
          >
            <Plus size={18} />
            New Invoice
          </button>
        </div>
      </div>

      {/* Stats Grid - Design-3 Hubohu */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 transition-all hover:shadow-md">
            <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 md:mb-4 shadow-sm shadow-black/10`}>
              <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <p className="text-[#64748B] text-xs md:text-sm mb-1">{stat.label}</p>
            <p className="text-2xl md:text-3xl font-bold text-[#1E293B] mb-1">{stat.value}</p>
            {"change" in stat && (
              <p className="text-sm font-semibold text-[#10B981]">{stat.change}</p>
            )}
            {"count" in stat && (
              <p className="text-sm text-[#64748B]">{stat.count}</p>
            )}
            {"subtext" in stat && (
              <p className="text-sm text-[#64748B]">{stat.subtext}</p>
            )}
          </div>
        ))}
      </div>

      {/* Main Table View - Design-3 Hubohu */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 overflow-hidden">
          <div className="p-5 md:p-6 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-base md:text-lg font-bold text-[#1E293B]">Recent Invoices</h3>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              {/* Search Bar */}
              <div className="relative w-full sm:w-64 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search Name, ID, or Batch..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] transition-all"
                />
              </div>

              {/* Status Filter */}
              <div className="relative w-full sm:w-40">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] w-4 h-4" />
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-10 pr-8 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] transition-all appearance-none cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="Paid">Paid Only</option>
                  <option value="Unpaid">Unpaid Only</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748B]">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
              
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="text-xs font-bold text-rose-500 hover:text-rose-600 uppercase tracking-widest whitespace-nowrap"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8FAFC]">
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Invoice ID</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Student</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden md:table-cell">Date</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Amount</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={6} className="px-8 py-6 h-20 bg-slate-50/50" />
                    </tr>
                  ))
                ) : filteredInvoices.map((invoice) => (
                  <tr key={invoice._id} className="hover:bg-[#F8FAFC] transition-colors group">
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#1E293B] text-sm md:text-base">{invoice.invoiceNumber}</span>
                        <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider opacity-60">By: {invoice.createdBy?.name || "Admin"}</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <span className="text-[#64748B] text-sm md:text-base">{invoice.studentId?.name || "Unknown"}</span>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 hidden md:table-cell">
                      <span className="text-[#64748B] text-sm">{new Date(invoice.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <span className="font-semibold text-[#1E293B] text-sm md:text-base">৳{invoice.totalAmount?.toLocaleString()}</span>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-semibold border ${
                        invoice.status === "Paid" ? "bg-green-100 text-green-700 border-green-200" :
                        "bg-amber-100 text-amber-700 border-amber-200"
                      }`}>
                        {invoice.status === "Paid" ? "Paid" : "Unpaid"}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4">
                      <div className="flex items-center justify-end gap-3">
                        {invoice.status !== "Paid" && (
                          <button 
                            onClick={() => {
                              setEditingInvoice({ ...invoice, status: "Paid" });
                              setIsAddInvoiceModalOpen(true);
                            }}
                            className="flex items-center gap-2 text-sm font-semibold text-emerald-500 hover:text-emerald-600 transition-colors"
                            title="Mark as Paid"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="hidden md:inline">Mark Paid</span>
                          </button>
                        )}

                        <button 
                          onClick={() => {
                            setEditingInvoice(invoice);
                            setIsAddInvoiceModalOpen(true);
                          }}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#6C35DE] transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                          <span className="hidden md:inline">Edit</span>
                        </button>

                        <button 
                          onClick={() => router.push(`/billing/invoice/${invoice._id}`)}
                          className="flex items-center gap-2 text-sm font-semibold text-[#6C35DE] hover:text-[#5D2EBE] transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span className="hidden md:inline">View</span>
                        </button>

                        <button 
                          onClick={() => handleDeleteClick(invoice._id)}
                          className="flex items-center gap-2 text-sm font-semibold text-rose-400 hover:text-rose-600 transition-colors"
                          title="Delete Invoice"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!loading && filteredInvoices.length === 0 && (
            <div className="py-20 text-center flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                <Receipt size={32} />
              </div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">No invoices found.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Invoice Modal - Unified Popup Experience */}
      <AddInvoiceModal 
        isOpen={isAddInvoiceModalOpen} 
        invoice={editingInvoice}
        onClose={() => {
          setIsAddInvoiceModalOpen(false);
          setEditingInvoice(null);
        }}
        onSuccess={() => {
          fetchInvoices();
        }}
      />

      {/* Full-screen Invoice Modal - High Fidelity View */}
      {isModalOpen && selectedInvoice && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300 overflow-hidden">
          <div className="flex-1 flex flex-col bg-white w-full max-w-5xl mx-auto shadow-2xl overflow-hidden mt-10 rounded-t-[40px] border-t border-white/20">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-white print:hidden sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-all active:scale-90 shadow-sm"
                >
                  <X size={20} />
                </button>
                <div>
                  <h4 className="font-bold text-slate-800 tracking-tight leading-none text-base">{selectedInvoice.invoiceNumber}</h4>
                  <p className="text-[10px] font-semibold text-[#6C35DE] uppercase tracking-[0.2em] mt-2 leading-none">{selectedInvoice.studentId?.name || "Student"}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-3 px-6 h-12 bg-[#6C35DE] text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all active:scale-95 shadow-md shadow-[#6C35DE]/10 cursor-pointer"
                >
                  <Printer size={18} className="text-white/70" />
                  Print Invoice
                </button>
              </div>
            </div>

            {/* Template Content */}
            <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-6 md:p-12 print:bg-white print:p-0">
              <div className="max-w-[210mm] mx-auto shadow-2xl shadow-black/5 print:shadow-none animate-in zoom-in-95 duration-500 rounded-3xl overflow-hidden bg-white">
                <InvoiceTemplate invoice={selectedInvoice} />
              </div>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        loading={isDeleting}
        title="Delete Invoice"
        message="Are you sure you want to permanently delete this invoice from the registry? This action cannot be undone."
      />
    </div>
  );
}
