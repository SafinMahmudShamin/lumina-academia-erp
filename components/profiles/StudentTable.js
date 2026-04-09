"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Rocket, Eye, Edit3 } from "lucide-react";
import PromoteStudentModal from "./PromoteStudentModal";
import { toast } from "react-hot-toast";

export default function StudentTable({ students, loading, onUpdate, onEdit }) {
  const router = useRouter();
  const [promoteModal, setPromoteModal] = useState({ isOpen: false, student: null });

  const calculateMastery = (results) => {
    if (!results || results.length === 0) return 0;
    const total = results.reduce((acc, curr) => acc + (curr.score || 0), 0);
    return Math.round(total / results.length);
  };

  return (
    <>
      <div className="grid gap-3 md:gap-4">
        {loading ? (
          [...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-[#F8FAFC] rounded-xl animate-pulse border border-[#E2E8F0]/50" />
          ))
        ) : students.length > 0 ? (
          students.map((student) => (
            <div 
              key={student._id} 
              onClick={() => router.push(`/students/${student._id}`)}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 p-4 bg-[#F8FAFC] rounded-xl hover:bg-[#F1F5F9] transition-all cursor-pointer group relative shadow-sm shadow-black/5"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6C35DE] to-[#00E5FF] flex items-center justify-center text-white font-semibold shadow-sm shadow-black/10 group-hover:scale-105 transition-transform">
                  {student?.name?.split(' ').map(n => n[0]).join('') || "?"}
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B] group-hover:text-[#6C35DE] transition-colors">{student?.name || "Unknown Student"}</p>
                  <p className="text-sm text-[#64748B]">Batch: {student.batchNumber} • {student.assignedCourse || "General Course"}</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-8">
                {/* Progress Bar */}
                <div className="flex-1 md:w-48 text-left md:text-right">
                  <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-1">Mastery</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#6C35DE] to-[#00E5FF] transition-all duration-1000" 
                        style={{ width: `${calculateMastery(student.academicResults)}%` }} 
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#1E293B] min-w-[2.5rem]">{calculateMastery(student.academicResults)}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3">
                  {/* Status Badge */}
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    student.status === "Active" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-rose-100 text-rose-700"
                  }`}>
                    {student.status}
                  </span>

                  {/* Actions Group */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(student);
                      }}
                      className="p-2 bg-white border border-[#E2E8F0] rounded-lg text-[#64748B] hover:text-[#6C35DE] hover:border-[#6C35DE]/20 transition-all shadow-sm"
                      title="Edit Profile"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setPromoteModal({ isOpen: true, student });
                      }}
                      className="p-2 bg-white border border-[#E2E8F0] rounded-lg text-[#6C35DE] hover:text-[#6C35DE] hover:border-[#6C35DE]/20 transition-all shadow-sm"
                      title="Promote Level"
                    >
                      <Rocket size={16} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/students/${student._id}`);
                      }}
                      className="p-2 bg-white border border-[#E2E8F0] rounded-lg text-[#64748B] hover:text-[#00E5FF] hover:border-[#00E5FF]/20 transition-all shadow-sm"
                      title="View Profile"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center bg-[#F8FAFC] rounded-2xl border-2 border-dashed border-[#E2E8F0]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-slate-300">
                <User size={32} />
              </div>
              <p className="font-bold text-[#64748B] uppercase tracking-widest text-xs">Registry is currently empty.</p>
            </div>
          </div>
        )}
      </div>

      <PromoteStudentModal 
        isOpen={promoteModal.isOpen}
        onClose={() => setPromoteModal({ isOpen: false, student: null })}
        student={promoteModal.student}
        onPromotionSuccess={() => {
          toast.success("Student successfully promoted to next level!");
          if (onUpdate) onUpdate();
        }}
      />
    </>
  );
}

