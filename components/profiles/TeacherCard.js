"use client";

import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Edit2, Trash2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function TeacherCard({ teacher, onEdit, onDeleteSuccess }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [isDeleting, setIsDeleting] = useState(false);
  
  const isStudent = session?.user?.role === "Student";
  
  const initials = (teacher?.name || 'Teacher')
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase() || 'T';

  const whatsappLink = `https://wa.me/${teacher?.phone?.replace(/\D/g, '')}`;

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to remove ${teacher.name}? This action cannot be undone.`)) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(`/api/teachers/${teacher._id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Teacher removed successfully");
        if (onDeleteSuccess) onDeleteSuccess();
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to remove teacher");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("An unexpected error occurred");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div 
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 transition-all group relative overflow-hidden"
    >
      {/* Action Buttons */}
      <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button 
          onClick={() => onEdit(teacher)}
          className="w-8 h-8 rounded-lg bg-indigo-50 text-[#6C35DE] border border-indigo-100 flex items-center justify-center hover:bg-[#6C35DE] hover:text-white transition-all cursor-pointer"
          title="Edit Profile"
        >
          <Edit2 size={14} />
        </button>
        <button 
          onClick={handleDelete}
          disabled={isDeleting}
          className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all cursor-pointer disabled:opacity-50"
          title="Remove Teacher"
        >
          {isDeleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
        </button>
      </div>

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-[#6C35DE] to-[#00E5FF] flex items-center justify-center text-white text-lg md:text-xl font-bold shadow-sm shadow-black/10 group-hover:scale-105 transition-transform">
            {initials}
          </div>
          <div>
            <h3 
              onClick={() => router.push(`/teachers/${teacher._id}`)}
              className="font-bold text-[#1E293B] text-base md:text-lg hover:text-[#6C35DE] cursor-pointer transition-colors"
            >
              {teacher.name}
            </h3>
            {!isStudent && (
              <div className="flex items-center gap-1 mt-1">
                <span className="text-[#FFD700] text-base md:text-lg">★</span>
                <span className="text-sm font-semibold text-[#1E293B]">{teacher?.rating || 0}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <a 
          href={`mailto:${teacher.email}`}
          className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#6C35DE] transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span className="truncate">{teacher.email}</span>
        </a>
        <div className="flex items-center justify-between">
          <a 
            href={`tel:${teacher.phone}`}
            className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#1E293B] transition-colors font-medium"
          >
            <Phone className="w-4 h-4" />
            <span>{teacher.phone || "N/A"}</span>
          </a>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 bg-[#25D366]/10 text-[#25D366] rounded-lg text-xs font-bold hover:bg-[#25D366] hover:text-white transition-all shadow-sm shadow-[#25D366]/10"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            WA
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]">
        <div>
          <p className="text-xs text-[#64748B] mb-1">Courses</p>
          <p className="text-xl font-bold text-[#1E293B]">{teacher.skills?.length || 0}</p>
        </div>
        <div>
          <p className="text-xs text-[#64748B] mb-1">Students</p>
          <p className="text-xl font-bold text-[#1E293B]">45</p>
        </div>
      </div>
    </div>
  );
}
