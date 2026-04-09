"use client";

import React from 'react';
import { 
  BookOpen, 
  Edit3, 
  Trash2, 
  CheckCircle2,
  XCircle,
  MoreVertical
} from "lucide-react";

export default function CourseTable({ courses, loading, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <th className="px-6 py-4 text-xs font-bold text-[#64748B] uppercase tracking-wider">Course Name</th>
              <th className="px-6 py-4 text-xs font-bold text-[#64748B] uppercase tracking-wider">Age Bracket</th>
              <th className="px-6 py-4 text-xs font-bold text-[#64748B] uppercase tracking-wider">Default Fee</th>
              <th className="px-6 py-4 text-xs font-bold text-[#64748B] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-[#64748B] uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4"><div className="h-4 w-40 bg-slate-100 rounded" /></td>
                  <td className="px-6 py-4"><div className="h-4 w-20 bg-slate-100 rounded" /></td>
                  <td className="px-6 py-4"><div className="h-4 w-16 bg-slate-100 rounded" /></td>
                  <td className="px-6 py-4"><div className="h-6 w-20 bg-slate-100 rounded-full" /></td>
                  <td className="px-6 py-4 text-right"><div className="h-8 w-16 bg-slate-100 rounded-lg ml-auto" /></td>
                </tr>
              ))
            ) : courses.length > 0 ? (
              courses.map((course) => (
                <tr key={course._id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-[#6C35DE]">
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E293B] line-clamp-1">{course.name}</p>
                        <p className="text-[10px] text-slate-400 font-medium line-clamp-1">{course.description || "No description"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider border border-slate-200">
                      {course.ageBracket}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-700 font-mono">৳{course.defaultFee || 0}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      course.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                        : 'bg-slate-50 text-slate-500 border-slate-100'
                    }`}>
                      {course.status === 'Active' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                      {course.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => onEdit(course)}
                        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-[#6C35DE] transition-all"
                        title="Edit Course"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(course)}
                        className="w-8 h-8 rounded-lg hover:bg-rose-50 flex items-center justify-center text-slate-400 hover:text-rose-600 transition-all"
                        title="Delete Course"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                      <BookOpen size={32} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-400 italic font-mono">Your Course Library is empty.</p>
                      <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-black">Add your first fixed course to get started.</p>
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
