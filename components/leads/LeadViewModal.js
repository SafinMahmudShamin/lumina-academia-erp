"use client";

import React, { useState, useEffect } from "react";
import { X, User, Phone, Mail, MapPin, School, GraduationCap, Calendar, MessageSquare, Save, Trash2, Clock, Search } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import CustomComboBox from "@/components/ui/CustomComboBox";
import ConfirmationModal from "@/components/ui/ConfirmationModal";

export default function LeadViewModal({ lead, isOpen, onClose, onUpdate }) {
  const [formData, setFormData] = useState({
    parentName: lead?.parentName || "",
    studentName: lead?.studentName || "",
    email: lead?.email || "",
    phone: lead?.phone || "",
    phone2: lead?.phone2 || "",
    dob: lead?.dob ? new Date(lead.dob).toISOString().split('T')[0] : "",
    school: lead?.school || "",
    grade: lead?.grade || "",
    address: lead?.address || "",
    source: lead?.source || "Facebook",
    status: lead?.status || "New",
    nextContactDate: lead?.nextContactDate ? new Date(lead.nextContactDate).toISOString().split('T')[0] : "",
    notes: lead?.notes || "",
    assignedCourse: lead?.assignedCourse || "",
  });

  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch('/api/courses');
        const data = await res.json();
        setCourses(data.filter(c => c.status === 'Active'));
      } catch (err) {
        console.error("Failed to fetch courses", err);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  const getAgeBracket = (dob) => {
    if (!dob) return "Junior";
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    
    if (age >= 19) return "Adults";
    if (age >= 13) return "Teens";
    if (age >= 8) return "Kids";
    return "Junior";
  };

  const currentBracket = getAgeBracket(formData.dob);
  const availableCourses = courses.filter(c => c.ageBracket === currentBracket);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (lead) setFormData({
      parentName: lead.parentName || "",
      studentName: lead.studentName || "",
      email: lead.email || "",
      phone: lead.phone || "",
      phone2: lead.phone2 || "",
      dob: lead.dob ? new Date(lead.dob).toISOString().split('T')[0] : "",
      school: lead.school || "",
      grade: lead.grade || "",
      address: lead.address || "",
      source: lead.source || "Facebook",
      status: lead.status || "New",
      nextContactDate: lead.nextContactDate ? new Date(lead.nextContactDate).toISOString().split('T')[0] : "",
      notes: lead.notes || "",
      assignedCourse: lead.assignedCourse || "",
    });
  }, [lead]);

  if (!isOpen || !lead) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch(`/api/leads/${lead._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        onUpdate();
        onClose();
      }
    } catch (error) {
      console.error("Update failed", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/leads/${lead._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setIsDeleteModalOpen(false);
        onUpdate();
        onClose();
      }
    } catch (error) {
      console.error("Delete failed", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Slide-over Content */}
      <div className="relative w-full max-w-2xl bg-[#F8FAFC] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 border-l border-white/20">
        
        {/* Premium Header */}
        <div className="p-5 bg-white border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#6C35DE] flex items-center justify-center text-white text-xl font-black">
              {formData.studentName?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1E293B]">{formData.studentName}</h2>
              <p className="text-[#64748B] text-xs font-semibold">Lead Information</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Improved Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          
          {/* Top Row: Quick Configuration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</label>
              <CustomSelect 
                options={["New", "Contacted", "Demo Booked", "Enrolled Student", "Lost"]}
                value={formData.status === "Converted" ? "Enrolled Student" : formData.status}
                onChange={(val) => setFormData({ ...formData, status: val === "Enrolled Student" ? "Converted" : val })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Source</label>
              <CustomComboBox 
                options={["Facebook", "Instagram", "Website", "Referral", "LinkedIn", "Google Ads", "Walk-in"]}
                value={formData.source}
                onChange={(val) => setFormData({ ...formData, source: val })}
              />
            </div>
          </div>

          {/* Unified Data Grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-5">
            <div className="col-span-2 border-b border-slate-100 pb-1.5">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Primary Details</h3>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">Parent Name</label>
              <input 
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl focus:border-[#6C35DE] outline-none text-sm font-semibold text-slate-700 transition-all"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">Student Name</label>
              <input 
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl focus:border-[#6C35DE] outline-none text-sm font-semibold text-slate-700 transition-all"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              />
            </div>

            <div className="col-span-2 mt-2 border-b border-slate-100 pb-1.5">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact Hub</h3>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Primary Phone</label>
                <div className="flex gap-2">
                  <a href={`tel:${formData.phone}`} className="px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-black uppercase hover:bg-blue-600 hover:text-white transition-all">Call</a>
                  <a href={`https://wa.me/${formData.phone.replace(/\D/g, '')}`} target="_blank" className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black uppercase hover:bg-emerald-600 hover:text-white transition-all">WhatsApp</a>
                </div>
              </div>
              <input 
                className="w-full h-10 px-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-sm font-bold text-slate-800 transition-all"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Secondary Phone</label>
                <div className="flex gap-2">
                  <a href={`tel:${formData.phone2}`} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[9px] font-black uppercase hover:bg-slate-600 hover:text-white transition-all">Call</a>
                  <a href={`https://wa.me/${formData.phone2?.replace(/\D/g, '')}`} target="_blank" className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[9px] font-black uppercase hover:bg-emerald-600 hover:text-white transition-all">WA</a>
                </div>
              </div>
              <input 
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl focus:border-slate-400 outline-none text-sm font-semibold text-slate-700 transition-all"
                value={formData.phone2 || ""}
                onChange={(e) => setFormData({ ...formData, phone2: e.target.value })}
              />
            </div>

            <div className="col-span-2 space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Email</label>
                <a href={`mailto:${formData.email}`} className="px-1.5 py-0.5 bg-indigo-50 text-[#6C35DE] rounded text-[9px] font-black uppercase hover:bg-[#6C35DE] hover:text-white transition-all">Send Email</a>
              </div>
              <input 
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl focus:border-[#6C35DE] outline-none text-sm font-semibold text-slate-700 transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="col-span-2 mt-2 border-b border-slate-100 pb-1.5">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Academic & Notes</h3>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">School</label>
              <input 
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl focus:border-cyan-500 outline-none text-sm font-semibold text-slate-700 transition-all"
                value={formData.school}
                onChange={(e) => setFormData({ ...formData, school: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">Grade</label>
              <CustomComboBox 
                options={["Not Enrolled Yet", "Pre-School", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "O/A Level", "SSC/HSC"]}
                value={formData.grade}
                onChange={(val) => setFormData({ ...formData, grade: val })}
              />
            </div>

            <div className="col-span-2 space-y-1.5">
              <label className="text-[10px] font-bold text-[#0ea5e9] uppercase tracking-tight ml-1">Target Course</label>
              <CustomSelect 
                options={availableCourses.map(c => c.name)}
                value={formData.assignedCourse}
                onChange={(val) => setFormData({ ...formData, assignedCourse: val })}
                placeholder={loadingCourses ? "Loading..." : "Interest Course"}
              />
            </div>

            <div className="col-span-2 space-y-1.5 pt-2">
              <label className="text-[10px] font-bold text-[#6C35DE] uppercase tracking-tight ml-1">Next Follow-up</label>
              <CustomDatePicker 
                value={formData.nextContactDate}
                onChange={(val) => setFormData({ ...formData, nextContactDate: val })}
              />
            </div>

            <div className="col-span-2 space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-tight ml-1">Notes</label>
              <textarea 
                className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:border-[#6C35DE] outline-none text-sm font-medium min-h-[60px] resize-none transition-all overflow-x-hidden"
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <button 
            className="flex items-center gap-2 p-2 text-rose-500 hover:bg-rose-100 rounded-xl transition-all"
            onClick={() => setIsDeleteModalOpen(true)}
            title="Delete Profile"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="px-6 py-2 text-slate-500 font-bold text-sm bg-white border border-slate-200 rounded-xl hover:bg-slate-50"
            >
              Discard
            </button>
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="px-8 py-2 bg-[#6C35DE] text-white rounded-xl font-bold text-sm hover:bg-[#5D2EBE] disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      <ConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Lead Profile"
        message={`This will permanently remove "${formData.studentName}" from the pipeline. This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Yes, Delete Lead"}
        type="danger"
      />
    </div>
  );
}
