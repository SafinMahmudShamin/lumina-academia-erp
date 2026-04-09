"use client";

import React, { useState } from "react";
import LeadCard from "./LeadCard";
import AddStudentForm from "../profiles/AddStudentForm";
import LeadViewModal from "./LeadViewModal";
import ConfirmationModal from "../ui/ConfirmationModal";
import { X, UserPlus } from "lucide-react";

export default function LeadCardGrid({ leads, loading, onUpdate }) {
  const [selectedLead, setSelectedLead] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [leadToDelete, setLeadToDelete] = useState(null);

  const handleView = (lead) => {
    setSelectedLead(lead);
    setIsViewModalOpen(true);
  };

  const handleConvert = (lead) => {
    setSelectedLead(lead);
    setIsConvertModalOpen(true);
  };

  const handleConfirmDelete = (lead) => {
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

  const handleConversionSuccess = () => {
    setIsConvertModalOpen(false);
    setSelectedLead(null);
    if (onUpdate) onUpdate();
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-[400px] bg-white rounded-[32px] border border-slate-200/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm rounded-[32px] border border-dashed border-slate-300">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300 mb-4">
           <X size={32} />
        </div>
        <h3 className="text-lg font-black text-slate-400 uppercase tracking-widest italic">No matching records found</h3>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Try adjusting your filters or adding a new lead</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {leads.map((lead) => (
          <LeadCard 
            key={lead._id}
            lead={lead}
            onView={handleView}
            onConvert={handleConvert}
            onDelete={handleConfirmDelete}
          />
        ))}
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

      {isConvertModalOpen && selectedLead && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setIsConvertModalOpen(false)} />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-[#E2E8F0]/50 px-8 py-6 flex items-center justify-between z-10">
              <div>
                <h2 className="text-2xl font-black text-[#1E293B] tracking-tight italic uppercase">Convert Lead to Student</h2>
                <p className="text-[#64748B] text-xs font-black uppercase tracking-widest mt-1">Status: Converted Enrollment Hub</p>
              </div>
              <button 
                onClick={() => setIsConvertModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all active:scale-90"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8">
              <AddStudentForm 
                onSuccess={handleConversionSuccess}
                leadId={selectedLead._id}
                initialData={{
                  name: selectedLead.studentName,
                  parentName: selectedLead.parentName,
                  phone: selectedLead.phone,
                  email: selectedLead.email,
                  dob: selectedLead.dob,
                  ageBracket: selectedLead.ageBracket
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
