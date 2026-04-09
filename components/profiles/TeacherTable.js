"use client";

import React from "react";
import TeacherCard from "./TeacherCard";

export default function TeacherTable({ teachers, loading, onEdit, onDeleteSuccess }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-64 bg-[#F8FAFC] dark:bg-slate-800/40 rounded-3xl animate-pulse border border-[#E2E8F0] dark:border-slate-800" />
        ))}
      </div>
    );
  }

  if (teachers.length === 0) {
    return (
      <div className="py-24 text-center bg-[#F8FAFC] dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-[#E2E8F0] dark:border-slate-800">
        <p className="font-bold text-[#64748B] uppercase tracking-widest text-xs italic opacity-60">Staff directory is currently empty.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 animate-in slide-in-from-bottom-2 duration-500">
      {teachers.map((teacher) => (
        <TeacherCard 
          key={teacher._id} 
          teacher={teacher} 
          onEdit={onEdit}
          onDeleteSuccess={onDeleteSuccess}
        />
      ))}
    </div>
  );
}
