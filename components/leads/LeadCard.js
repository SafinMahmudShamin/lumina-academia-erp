"use client";

import React from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  School, 
  GraduationCap, 
  Calendar, 
  MessageCircle, 
  Edit3, 
  Trash2, 
  UserPlus,
  Clock,
  ExternalLink
} from "lucide-react";

const statusColors = {
  New: "bg-blue-50 text-blue-700 border-blue-100",
  Contacted: "bg-yellow-50 text-yellow-700 border-yellow-100",
  "Demo Booked": "bg-purple-50 text-purple-700 border-purple-100",
  Converted: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Lost: "bg-rose-50 text-rose-700 border-rose-100",
};

export default function LeadCard({ lead, onView, onConvert, onDelete }) {
  if (!lead) return null;

  return (
    <div className="group bg-white rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-500 overflow-hidden flex flex-col h-full">
      {/* Card Header */}
      <div className="p-6 pb-4 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C35DE] to-[#8B5CF6] flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-500 cursor-pointer"
            onClick={() => onView(lead)}
          >
            {lead.studentName?.charAt(0)}
          </div>
          <div>
            <h3 
              className="text-lg font-black text-[#1E293B] tracking-tight hover:text-[#6C35DE] transition-colors line-clamp-1 cursor-pointer"
              onClick={() => onView(lead)}
            >
              {lead.studentName}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider border ${statusColors[lead.status]}`}>
                {lead.status === "Converted" ? "Enrolled Student" : lead.status}
              </span>
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">• {lead.source || "Direct"}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onView(lead)}
          className="p-2 hover:bg-indigo-50 rounded-xl text-slate-400 hover:text-[#6C35DE] transition-all active:scale-90"
        >
          <ExternalLink size={18} />
        </button>
      </div>

      {/* Card Content */}
      <div className="flex-1 px-6 space-y-4">
        {/* Parent & Contact */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-slate-600">
            <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
              <Clock size={14} />
            </div>
            <p className="text-xs font-bold text-slate-500 truncate">Parent: <span className="text-slate-700">{lead.parentName}</span></p>
          </div>
          
          <div className="flex items-center gap-2">
            <a 
              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[11px] font-black uppercase tracking-wider hover:bg-emerald-500 hover:text-white transition-all duration-300"
            >
              <MessageCircle size={14} className="fill-current" /> WhatsApp
            </a>
            <a 
              href={`tel:${lead.phone}`}
              className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              <Phone size={16} />
            </a>
            {lead.email && (
              <a 
                href={`mailto:${lead.email}`}
                className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-[#6C35DE] hover:text-white transition-all duration-300"
              >
                <Mail size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Academic Details */}
        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400">
              <School size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest italic">Education Info</span>
            </div>
            <span className="text-[10px] font-black text-[#6C35DE] uppercase bg-white px-2 py-0.5 rounded-md border border-indigo-100 shadow-sm">
              {lead.ageBracket}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">School</p>
              <p className="text-xs font-bold text-slate-700 truncate">{lead.school || "N/A"}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Grade</p>
              <p className="text-xs font-bold text-slate-700 truncate">{lead.grade || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Follow-up Note */}
        {lead.notes && (
          <div className="space-y-1.5">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Latest Note</p>
            <div className="p-3 bg-amber-50/30 border border-amber-100/50 rounded-2xl text-[11px] font-medium text-slate-600 leading-relaxed italic">
              "{lead.notes.length > 80 ? `${lead.notes.substring(0, 80)}...` : lead.notes}"
            </div>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="p-6 pt-4 mt-auto border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full ${lead.nextContactDate ? 'bg-amber-400 animate-pulse' : 'bg-slate-300'}`} />
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
             {lead.nextContactDate ? `Follow up: ${new Date(lead.nextContactDate).toLocaleDateString()}` : "No follow-up"}
           </p>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => onConvert(lead)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
              lead.status === "Converted" ? "opacity-30 cursor-not-allowed" : "hover:bg-emerald-50 text-emerald-600 active:scale-90"
            }`}
            disabled={lead.status === "Converted"}
            title="Convert to Student"
          >
            <UserPlus size={16} />
          </button>
          <button 
            onClick={() => onView(lead)}
            className="w-8 h-8 rounded-lg hover:bg-indigo-50 text-[#6C35DE] flex items-center justify-center transition-all active:scale-90"
            title="Edit Profile"
          >
            <Edit3 size={16} />
          </button>
          <button 
            onClick={() => onDelete(lead)}
            className="w-8 h-8 rounded-lg hover:bg-rose-50 text-rose-500 flex items-center justify-center transition-all active:scale-90"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
