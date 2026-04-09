"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { UserCheck, Phone, Mail, Zap, Star, DollarSign, Clock, Plus, Calendar } from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

export default function AddTeacherForm({ onSuccess, initialData = null, flat = false, teacherId: propTeacherId = null }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    phone: initialData?.phone || "",
    email: initialData?.email || "",
    skills: initialData?.skills ? initialData.skills.join(", ") : "",
    baseSalaryOrRate: initialData?.baseSalaryOrRate || "",
    availableSlots: (initialData?.availableSlots && initialData.availableSlots.length > 0) 
      ? initialData.availableSlots 
      : [{ day: "Monday", startTime: "10:00", endTime: "12:00" }],
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "baseSalaryOrRate" 
        ? Number(value) 
        : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isEdit = !!initialData;
    let finalTeacherId = propTeacherId || initialData?._id || initialData?.id;
    
    // Ultimate Fallback: Try to extract ID from URL if on a profile page
    if (isEdit && !finalTeacherId) {
        const pathParts = window.location.pathname.split('/');
        // Assuming URL structure /teachers/[id] or similar
        const potentialId = pathParts[pathParts.length - 1];
        if (potentialId && potentialId.length > 20) { // Typical MongoDB ObjectId length
            finalTeacherId = potentialId;
        }
    }

    // Safety check against "undefined" as a string or falsy value
    if (isEdit && (!finalTeacherId || finalTeacherId === "undefined")) {
      console.error("Teacher ID detection failed:", { propTeacherId, initialData });
      toast.error("Critical Error: Teacher ID could not be identified.");
      setLoading(false);
      return;
    }

    const skillsArray = formData.skills
      ? formData.skills.split(",").map((skill) => skill.trim()).filter((skill) => skill !== "")
      : [];

    try {
      const url = isEdit ? `/api/teachers/${finalTeacherId}` : "/api/teachers";
      const method = isEdit ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          skills: skillsArray,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(isEdit ? "Teacher profile updated successfully!" : "Teacher profile created successfully!");
        if (!isEdit) {
          setFormData({
            name: "",
            phone: "",
            email: "",
            skills: "",
            baseSalaryOrRate: "",
            availableSlots: [{ day: "Monday", startTime: "10:00", endTime: "12:00" }],
          });
        }
        if (onSuccess) onSuccess();
      } else {
        toast.error(data.error || `Failed to ${isEdit ? "update" : "create"} teacher profile.`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSlot = () => {
    setFormData(prev => ({
      ...prev,
      availableSlots: [
        ...prev.availableSlots,
        { day: "Monday", startTime: "10:00", endTime: "12:00" }
      ]
    }));
  };

  const handleRemoveSlot = (index) => {
    setFormData(prev => ({
      ...prev,
      availableSlots: prev.availableSlots.filter((_, i) => i !== index)
    }));
  };

  const handleSlotChange = (index, field, value) => {
    const newSlots = [...formData.availableSlots];
    newSlots[index] = { ...newSlots[index], [field]: value };
    setFormData(prev => ({
      ...prev,
      availableSlots: newSlots
    }));
  };

  return (
    <div className={`${flat ? 'w-full bg-transparent p-0' : 'bg-white/80 backdrop-blur-md shadow-2xl rounded-[32px] p-8 md:p-10 border border-white/20 max-w-5xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500'} overflow-hidden relative`}>
      {!flat && (
        <div className="relative mb-10 text-center">
          <h2 className="text-3xl font-black text-[#1E293B] tracking-tight mb-2 uppercase italic">
            {initialData ? "Modify Staff Record" : "Academic Staff Registration"}
          </h2>
          <p className="text-[#64748B] text-sm font-medium">
            {initialData ? "Synchronize the updated educator profile below." : "Create a new digital profile for an educator below."}
          </p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="relative space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <UserCheck size={12} className="text-[#6C35DE]" /> Full Name
            </label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Dr. Emily Smith"
              className="h-14 px-6 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B] placeholder:text-slate-300"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Phone size={12} className="text-[#6C35DE]" /> Phone Number
            </label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="01712345678"
              className="h-14 px-6 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B] placeholder:text-slate-300"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Mail size={12} className="text-[#6C35DE]" /> Email Address
            </label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="emily@example.com"
              className="h-14 px-6 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B] placeholder:text-slate-300"
            />
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Zap size={12} className="text-[#6C35DE]" /> Skills (Comma-separated)
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Python, Robotics, Arduino"
              className="h-14 px-6 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B] placeholder:text-slate-300"
            />
          </div>



          {/* Base Salary / Rate */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <DollarSign size={12} className="text-[#6C35DE]" /> Base Salary (৳)
            </label>
            <input
              required
              type="number"
              name="baseSalaryOrRate"
              value={formData.baseSalaryOrRate}
              onChange={handleChange}
              placeholder="15000"
              className="h-14 px-6 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B] placeholder:text-slate-300"
            />
          </div>



          {/* Availability Schedule Builder - New Section */}
          <div className="md:col-span-2 pt-8 border-t border-slate-100">
            <div className="flex items-center justify-between mb-6 px-1">
              <h4 className="text-[10px] font-black text-[#6C35DE] uppercase tracking-[0.2em] flex items-center gap-2">
                <Clock size={14} /> Weekly Availability Schedule (Timing)
              </h4>
              <button 
                type="button" 
                onClick={handleAddSlot}
                className="px-4 py-2 bg-indigo-50 text-[#6C35DE] rounded-xl text-[10px] font-black uppercase hover:bg-indigo-100 transition-all"
              >
                + Add Timing Slot
              </button>
            </div>
            
            <div className="space-y-4">
              {formData.availableSlots?.map((slot, idx) => (
                <div key={idx} className="flex flex-col md:flex-row items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 animate-in slide-in-from-top-2 duration-300">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-end">
                    <div className="flex-1">
                      <CustomSelect
                        label="Day of Week"
                        icon={Calendar}
                        options={[
                          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                        ]}
                        value={slot.day}
                        onChange={(val) => handleSlotChange(idx, "day", val)}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Start Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                        <input 
                          type="time" 
                          value={slot.startTime} 
                          onChange={(e) => handleSlotChange(idx, "startTime", e.target.value)}
                          className="w-full h-14 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-xs font-bold focus:ring-4 focus:ring-indigo-50 focus:border-[#6C35DE] outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">End Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                        <input 
                          type="time" 
                          value={slot.endTime} 
                          onChange={(e) => handleSlotChange(idx, "endTime", e.target.value)}
                          className="w-full h-14 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-xs font-bold focus:ring-4 focus:ring-indigo-50 focus:border-[#6C35DE] outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                  {formData.availableSlots.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => handleRemoveSlot(idx)}
                      className="w-10 h-10 flex items-center justify-center text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0"
                    >
                      <Plus size={18} className="rotate-45" />
                    </button>
                  )}
                </div>
              ))}
              {formData.availableSlots?.length === 0 && (
                <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">No availability slots added yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-center md:justify-end">
          <button
            disabled={loading}
            type="submit"
            className="group relative bg-[#6C35DE] text-white w-full md:w-auto px-12 h-16 rounded-[24px] hover:bg-[#5D2EBE] overflow-hidden transition-all active:scale-95 shadow-2xl shadow-[#6C35DE]/30 disabled:opacity-70 flex items-center justify-center gap-4"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            
            {loading ? (
              <Clock className="animate-spin w-5 h-5" />
            ) : (
              <>
                <span className="text-sm font-black uppercase tracking-[0.2em]">
                  {initialData ? "Synchronize Profile" : "Register Teacher"}
                </span>
                {initialData ? <Zap size={20} className="group-hover:scale-110 transition-transform" /> : <Plus size={20} className="group-hover:rotate-90 transition-transform" />}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
