"use client";

import React, { useState, useEffect } from 'react';
import { 
  X, 
  BookOpen, 
  DollarSign, 
  Tag, 
  AlignLeft,
  Loader2,
  CheckCircle2
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

const ageBrackets = ["Junior", "Kids", "Teens", "Adults"];

export default function AddCourseModal({ isOpen, onClose, onSuccess, editCourse = null }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    ageBracket: "Junior",
    description: "",
    defaultFee: "",
    status: "Active"
  });

  useEffect(() => {
    if (editCourse) {
      setFormData({
        name: editCourse.name || "",
        ageBracket: editCourse.ageBracket || "Junior",
        description: editCourse.description || "",
        defaultFee: editCourse.defaultFee || "",
        status: editCourse.status || "Active"
      });
    } else {
      setFormData({
        name: "",
        ageBracket: "Junior",
        description: "",
        defaultFee: "",
        status: "Active"
      });
    }
  }, [editCourse, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editCourse ? `/api/courses/${editCourse._id}` : "/api/courses";
      const method = editCourse ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error("Course action failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#6C35DE] flex items-center justify-center text-white shadow-lg shadow-[#6C35DE]/20">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#1E293B] tracking-tight">
                {editCourse ? "Edit Academy Course" : "Add New Course"}
              </h2>
              <p className="text-[#64748B] text-[10px] font-bold uppercase tracking-widest mt-0.5 italic">Curriculum Library</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white text-slate-400 transition-colors bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Course Name */}
            <div className="col-span-2 space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Tag size={12} className="text-indigo-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Course Name</label>
              </div>
              <input 
                required
                className="w-full h-12 px-5 bg-white border border-slate-200 rounded-2xl focus:border-[#6C35DE] outline-none text-sm font-bold text-slate-700 transition-all placeholder:text-slate-300 placeholder:font-medium"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Robotics Foundation Level 1"
              />
            </div>

            {/* Age Bracket */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <CheckCircle2 size={12} className="text-emerald-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Age Bracket</label>
              </div>
              <CustomSelect 
                options={ageBrackets}
                value={formData.ageBracket}
                onChange={(val) => setFormData({ ...formData, ageBracket: val })}
              />
            </div>

            {/* Default Fee */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <DollarSign size={12} className="text-blue-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Default Fee (৳)</label>
              </div>
              <input 
                type="number"
                className="w-full h-12 px-5 bg-white border border-slate-200 rounded-2xl focus:border-[#6C35DE] outline-none text-sm font-bold text-slate-700 transition-all placeholder:text-slate-300"
                value={formData.defaultFee}
                onChange={(e) => setFormData({ ...formData, defaultFee: e.target.value })}
                placeholder="2500"
              />
            </div>

            {/* Description */}
            <div className="col-span-2 space-y-2">
              <div className="flex items-center gap-2 px-1">
                <AlignLeft size={12} className="text-amber-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">About this Course</label>
              </div>
              <textarea 
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:border-[#6C35DE] outline-none text-xs font-medium min-h-[80px] resize-none transition-all placeholder:text-slate-300 overflow-x-hidden"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Quick summary of what students will learn..."
              />
            </div>

            {/* Status Toggle */}
            <div className="col-span-2 flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-700 tracking-tight">Active Curriculum</p>
                <p className="text-[10px] text-slate-400 font-medium">Inactive courses won't appear in enrollment dropdowns.</p>
              </div>
              <div className="flex items-center bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                <button 
                  type="button"
                  onClick={() => setFormData({ ...formData, status: "Active" })}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    formData.status === "Active" ? "bg-emerald-500 text-white shadow-md shadow-emerald-200" : "text-slate-400 hover:bg-slate-50"
                  }`}
                >Active</button>
                <button 
                  type="button"
                  onClick={() => setFormData({ ...formData, status: "Inactive" })}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    formData.status === "Inactive" ? "bg-slate-500 text-white shadow-md shadow-slate-200" : "text-slate-400 hover:bg-slate-50"
                  }`}
                >Inactive</button>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-gradient-to-r from-[#6C35DE] to-[#5D2EBE] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-[#6C35DE]/20 hover:shadow-2xl hover:shadow-[#6C35DE]/30 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {editCourse ? "Apply Update" : "Create Official Course"}
                <CheckCircle2 size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
