"use client";

import React from 'react';
import { 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  Eye, 
  Trash2,
  UserPlus,
  X,
  Edit3,
  MessageCircle,
  PhoneCall
} from "lucide-react";
import AddStudentForm from "../profiles/AddStudentForm";
import LeadViewModal from "./LeadViewModal";
import ConfirmationModal from "../ui/ConfirmationModal";

const statusColors = {
  New: "bg-blue-100 text-blue-700 border-blue-200",
  Contacted: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Demo Booked": "bg-purple-100 text-purple-700 border-purple-200",
  Converted: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Lost: "bg-red-100 text-red-700 border-red-200",
};

export default function LeadTable({ leads, loading, onUpdate }) {
  const [isConvertModalOpen, setIsConvertModalOpen] = React.useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [selectedLead, setSelectedLead] = React.useState(null);
  const [leadToDelete, setLeadToDelete] = React.useState(null);

  const handleConvertClick = (lead) => {
    setSelectedLead(lead);
    setIsConvertModalOpen(true);
  };

  const handleViewClick = (lead) => {
    setSelectedLead(lead);
    setIsViewModalOpen(true);
  };

  const handleConversionSuccess = () => {
    setIsConvertModalOpen(false);
    setSelectedLead(null);
    if (onUpdate) onUpdate();
  };

  const confirmDelete = (lead) => {
    setLeadToDelete(lead);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!leadToDelete) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/leads/${leadToDelete._id}`, { method: 'DELETE' });
      if (res.ok) {
        setIsDeleteModalOpen(false);
        setLeadToDelete(null);
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      console.error("Deletion failed", error);
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className="relative group/container">
      <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar relative">
          <table className="w-full text-left min-w-[1100px]">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Date</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Student Name</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden lg:table-cell">Parent Name</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden xl:table-cell">Contact Info</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden md:table-cell">Age Bracket</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden lg:table-cell">Origin</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide hidden xl:table-cell">Next Contact</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold text-[#64748B] uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <tr key={i}>
                  <td className="px-6 py-4"><div className="h-4 w-20 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4"><div className="h-4 w-32 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-4 w-24 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden xl:table-cell"><div className="h-4 w-40 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden md:table-cell"><div className="h-4 w-20 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-4 w-24 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden xl:table-cell"><div className="h-4 w-20 bg-slate-100 animate-pulse rounded" /></td>
                  <td className="px-6 py-4 hidden md:table-cell"><div className="h-6 w-20 bg-slate-100 animate-pulse rounded-full" /></td>
                  <td className="px-6 py-4 hidden lg:table-cell"><div className="h-6 w-16 bg-slate-100 animate-pulse rounded-lg" /></td>
                  <td className="px-6 py-4"><div className="h-8 w-24 bg-slate-100 animate-pulse rounded-full" /></td>
                  <td className="px-6 py-4"><div className="h-8 w-16 bg-slate-100 animate-pulse rounded-lg" /></td>
                </tr>
              ))
            ) : leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead._id} className="hover:bg-[#F8FAFC] transition-all group">
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <span className="text-[#64748B] text-xs md:text-sm font-medium whitespace-nowrap">{new Date(lead.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <button 
                      onClick={() => handleViewClick(lead)}
                      className="text-[#1E293B] font-bold text-sm md:text-base hover:text-[#6C35DE] transition-colors text-left whitespace-nowrap"
                    >
                      {lead.studentName}
                    </button>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 hidden lg:table-cell">
                    <span className="text-[#64748B] text-sm font-medium whitespace-nowrap">{lead.parentName}</span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 hidden xl:table-cell text-xs md:text-sm">
                    <div className="space-y-1.5">
                      {lead.email && (
                        <a 
                          href={`mailto:${lead.email}`}
                          className="flex items-center gap-2 text-[#64748B] hover:text-[#6C35DE] transition-colors group/link"
                          title="Send Email"
                        >
                          <Mail className="w-3.5 h-3.5 group-hover/link:scale-110 transition-transform" />
                          <span className="truncate max-w-[140px] border-b border-transparent group-hover/link:border-[#6C35DE]/30">{lead.email}</span>
                        </a>
                      )}
                      <div className="flex items-center gap-3">
                        <a 
                          href={`tel:${lead.phone}`}
                          className="flex items-center gap-2 text-[#64748B] hover:text-blue-600 transition-colors group/link"
                          title="Call Student"
                        >
                          <Phone className="w-3.5 h-3.5 group-hover/link:scale-110 transition-transform" />
                          <span className="font-medium whitespace-nowrap border-b border-transparent group-hover/link:border-blue-600/30">{lead.phone}</span>
                        </a>
                        <a 
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all active:scale-95"
                          title="WhatsApp Message"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                        </a>
                        <a 
                          href={`tel:${lead.phone}`}
                          className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all active:scale-95"
                          title="Voice Call"
                        >
                          <PhoneCall className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </td>
                   <td className="px-4 md:px-6 py-3 md:py-4 hidden md:table-cell">
                    <span className="text-[#64748B] text-sm">{lead.ageBracket}</span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 hidden lg:table-cell">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                      {lead.source || "Direct"}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 hidden xl:table-cell">
                    <span className={`text-xs font-medium ${lead.nextContactDate ? 'text-[#6C35DE]' : 'text-slate-400 italic'}`}>
                      {lead.nextContactDate ? new Date(lead.nextContactDate).toLocaleDateString() : "No follow-up"}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border whitespace-nowrap shadow-sm ${statusColors[lead.status]}`}>
                      {lead.status === "Converted" ? "Enrolled Student" : lead.status}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4">
                    <div className="flex items-center gap-1 md:gap-2">
                      <button 
                        onClick={() => handleConvertClick(lead)}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors group ${
                          lead.status === "Converted" 
                            ? "opacity-30 cursor-not-allowed" 
                            : "hover:bg-emerald-50"
                        }`}
                        disabled={lead.status === "Converted"}
                        title="Convert to Student"
                      >
                        <UserPlus className={`w-3.5 h-3.5 ${lead.status === "Converted" ? "text-slate-300" : "text-emerald-600 group-hover:text-emerald-700"}`} />
                      </button>
                      <button 
                        onClick={() => handleViewClick(lead)}
                        className="w-7 h-7 rounded-lg hover:bg-indigo-50 flex items-center justify-center transition-colors group"
                        title="View/Edit Profile"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#6C35DE]" />
                      </button>
                      <button 
                        onClick={() => confirmDelete(lead)}
                        className="w-7 h-7 rounded-lg hover:bg-rose-50 flex items-center justify-center transition-colors group"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-[#64748B] group-hover:text-rose-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="py-20 text-center text-[#64748B] text-sm italic">
                  No records found in the pipeline.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Lead Profile"
        message={`This will permanently remove "${leadToDelete?.studentName}" from the pipeline. This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Yes, Delete Lead"}
        type="danger"
      />

      {/* CRM Details Modal */}
      <LeadViewModal 
        lead={selectedLead}
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedLead(null);
        }}
        onUpdate={() => {
          onUpdate();
          setIsViewModalOpen(false);
          setSelectedLead(null);
        }}
      />

      {/* Conversion Modal */}
      {isConvertModalOpen && selectedLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-md" 
            onClick={() => setIsConvertModalOpen(false)}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl md:rounded-3xl shadow-lg ring-1 ring-black/5 animate-in zoom-in-95 duration-300">
            {/* Sticky Header matching reference */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-[#E2E8F0]/50 px-4 md:px-8 py-4 md:py-6 flex items-center justify-between z-10">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-[#1E293B]">Convert Lead to Student</h2>
                <p className="text-[#64748B] text-xs md:text-sm mt-1">Transforming <span className="text-[#6C35DE] font-semibold">"{selectedLead.studentName}"</span> into an active student.</p>
              </div>
              <button 
                onClick={() => setIsConvertModalOpen(false)}
                className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-[#F1F5F9] text-[#64748B] transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 md:p-8">
              <AddStudentForm 
                onSuccess={handleConversionSuccess}
                leadId={selectedLead._id}
                flat={true}
                initialData={{
                  name: selectedLead.studentName,
                  parentName: selectedLead.parentName,
                  phone: selectedLead.phone,
                  phone2: selectedLead.phone2,
                  email: selectedLead.email,
                  dob: selectedLead.dob,
                  ageBracket: selectedLead.ageBracket,
                  grade: selectedLead.grade,
                  school: selectedLead.school,
                  address: selectedLead.address,
                  notes: selectedLead.notes
                }}
              />
            </div>
          </div>
        </div>
      )}
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white/80 to-transparent pointer-events-none opacity-0 group-hover/container:opacity-100 transition-opacity duration-300 lg:block hidden z-20" />
    </div>
  );
}
