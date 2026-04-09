"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  Rocket, 
  ArrowRight, 
  BookOpen, 
  Layers, 
  DollarSign, 
  GraduationCap,
  Loader2,
  CheckCircle2
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

export default function PromoteStudentModal({ isOpen, onClose, student, onPromotionSuccess }) {
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const [promotionData, setPromotionData] = useState({
    newCourse: "",
    newBatch: "",
    newFee: ""
  });

  // Fetch Courses and Batches
  useEffect(() => {
    if (!isOpen || !student) return;

    const fetchData = async () => {
      setLoadingData(true);
      try {
        const [courseRes, batchRes] = await [
          await fetch('/api/courses'),
          await fetch('/api/batches')
        ];
        const allCourses = await courseRes.json();
        const allBatches = await batchRes.json();
        
        setCourses(allCourses.filter(c => c.status === 'Active'));
        setBatches(allBatches.filter(b => b.status === 'Active'));
      } catch (err) {
        console.error("Failed to fetch promotion data", err);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, [isOpen, student]);

  // Filter courses that are in same or adjacent bracket
  const availableCourses = useMemo(() => {
    return courses; // Let them pick any active course for now
  }, [courses]);

  const handlePromote = async (e) => {
    e.preventDefault();
    if (!promotionData.newCourse || !promotionData.newBatch) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/students/${student._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignedCourse: promotionData.newCourse,
          batchNumber: promotionData.newBatch,
          baseMonthlyFee: Number(promotionData.newFee)
        })
      });

      if (res.ok) {
        onPromotionSuccess();
        onClose();
      }
    } catch (err) {
      console.error("Promotion failed", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 bg-gradient-to-r from-playcode-purple to-indigo-600 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Rocket size={24} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight">Promote Student</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Academic Progression</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handlePromote} className="p-8 space-y-8">
          {/* Transition Visualizer */}
          <div className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <div className="text-center flex-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current</p>
              <p className="text-sm font-bold text-slate-700">{student.assignedCourse}</p>
              <p className="text-[10px] font-bold text-slate-400 italic">Batch: {student.batchNumber}</p>
            </div>
            <div className="flex-none px-4">
              <div className="w-10 h-10 rounded-full bg-playcode-purple/10 flex items-center justify-center text-playcode-purple">
                <ArrowRight size={20} strokeWidth={3} />
              </div>
            </div>
            <div className="text-center flex-1">
              <p className="text-[10px] font-black text-playcode-purple uppercase tracking-widest mb-1">Target</p>
              <p className="text-sm font-black text-playcode-purple">{promotionData.newCourse || "Select Course"}</p>
              <p className="text-[10px] font-bold text-playcode-purple/60 italic">Batch: {promotionData.newBatch || "---"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* New Course Selection */}
            <div className="col-span-2 space-y-2">
              <div className="flex items-center gap-2 px-1">
                <BookOpen size={12} className="text-indigo-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Next Course</label>
              </div>
              <CustomSelect 
                options={availableCourses.map(c => c.name)}
                value={promotionData.newCourse}
                onChange={(val) => {
                  const course = availableCourses.find(c => c.name === val);
                  setPromotionData({ 
                    ...promotionData, 
                    newCourse: val,
                    newFee: course?.defaultFee || promotionData.newFee
                  });
                }}
                placeholder={loadingData ? "Loading courses..." : "Pick Level-Up Course"}
              />
            </div>

            {/* Batch Selection */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Layers size={12} className="text-teal-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Assignment Batch</label>
              </div>
              <CustomSelect 
                options={batches.map(b => b.batchNumber)}
                value={promotionData.newBatch}
                onChange={(val) => setPromotionData({ ...promotionData, newBatch: val })}
                placeholder={loadingData ? "Loading batches..." : "Select Batch ID"}
              />
            </div>

            {/* New Fee Adjustment */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <DollarSign size={12} className="text-emerald-400" />
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Adjust Monthly Fee (৳)</label>
              </div>
              <input 
                type="number"
                className="w-full h-12 px-5 bg-white border border-slate-200 rounded-2xl focus:border-playcode-purple outline-none text-sm font-bold text-slate-700 transition-all placeholder:text-slate-300"
                value={promotionData.newFee}
                onChange={(e) => setPromotionData({ ...promotionData, newFee: e.target.value })}
                placeholder="New course fee"
              />
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-4">
            <button 
              type="submit"
              disabled={loading || !promotionData.newCourse || !promotionData.newBatch}
              className="w-full h-14 bg-gradient-to-r from-playcode-purple to-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-playcode-purple/20 hover:shadow-2xl hover:shadow-playcode-purple/30 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  Complete Academic Promotion
                  <CheckCircle2 size={18} />
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-slate-400 italic uppercase tracking-wider font-bold">
              This will update the student profile globally.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
