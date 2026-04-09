"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  Award, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  Star,
  Activity,
  Edit3,
  Users,
  MessageCircle
} from "lucide-react";
import AddStudentModal from "@/components/profiles/AddStudentModal";
import { toast } from "react-hot-toast";

export default function StudentProfilePage() {
  const params = useParams();
  const router = useRouter();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Fetch Student data
  const fetchStudent = async () => {
    try {
      const res = await fetch(`/api/students/${params.id}`);
      const data = await res.json();
      setStudent(data);
    } catch (error) {
      console.error("Failed to fetch student:", error);
      toast.error("Could not load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) fetchStudent();
  }, [params.id]);

  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-[#6C35DE]/20 border-t-[#6C35DE] rounded-full animate-spin" />
        <p className="text-sm font-semibold text-[#64748B]">Loading Profile...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-[#E2E8F0] shadow-sm mx-4">
        <Activity size={48} className="mx-auto text-[#64748B] mb-4" />
        <h2 className="text-xl font-bold text-[#1E293B]">Student Not Found</h2>
        <button onClick={() => router.push("/students")} className="mt-4 px-6 py-2.5 bg-[#6C35DE] text-white rounded-xl font-semibold transition-all">Back to Students</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => router.push("/students")}
        className="flex items-center gap-2 text-[#64748B] hover:text-[#1E293B] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold">Back to Students</span>
      </button>

      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 overflow-hidden">
        {/* Cover */}
        <div className="h-32 bg-slate-100/80"></div>
        
        {/* Profile Info */}
        <div className="px-6 md:px-8 pb-6 md:pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 md:gap-6 -mt-12 md:-mt-10">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-white border-4 border-white shadow-lg shadow-black/10 flex items-center justify-center">
              <span className="text-4xl md:text-5xl font-bold text-[#6C35DE]">
                {student?.name?.split(' ').map(n => n[0]).join('') || "?"}
              </span>
            </div>
            
            <div className="flex-1 pt-4 md:pt-0 pb-0 md:pb-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">{student?.name || "Unknown Student"}</h1>
                  <p className="text-[#64748B] mt-1">Age: {calculateAge(student?.dob)} years • Student ID: #ST{student?._id?.slice(-6).toUpperCase() || "XXXXXX"}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-xl text-sm font-semibold border ${
                    student.status === "Active" 
                      ? "bg-green-100 text-green-700 border-green-200" 
                      : "bg-amber-100 text-amber-700 border-amber-200"
                  }`}>
                    {student.status}
                  </span>
                  <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-2.5 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#6C35DE]/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#6C35DE]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Email</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">{student.email || "No email"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#00E5FF]" />
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Phone</p>
                <p className="text-sm font-semibold text-[#1E293B]">{student.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Joined</p>
                <p className="text-sm font-semibold text-[#1E293B]">{new Date(student.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Residence</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">{student.address || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards - Phase 22 Real Analytics Sync */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Attendance", value: `${student.analytics?.attendanceRate || 0}%`, icon: Activity, color: "from-[#6C35DE] to-[#8B5CF6]" },
              { label: "Total Hours", value: `${student.analytics?.totalHours || 0}h`, icon: Clock, color: "from-[#3B82F6] to-[#60A5FA]" },
              { label: "Sessions", value: `${student.analytics?.completedSessions || 0}`, icon: BookOpen, color: "from-[#10B981] to-[#34D399]" },
              { 
                label: "Avg Score", 
                value: student.academicResults?.length > 0 
                  ? `${Math.round(student.academicResults.reduce((acc, curr) => acc + (curr.score || 0), 0) / student.academicResults.length)}%`
                  : "N/A", 
                icon: Star, 
                color: "from-[#F59E0B] to-[#FBBF24]" 
              },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 transition-all hover:translate-y-[-2px]">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-sm shadow-black/10`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs text-[#64748B] mb-1">{stat.label}</p>
                <p className="text-xl md:text-2xl font-bold text-[#1E293B]">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Enrolled Courses */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#1E293B] mb-4">Enrolled Courses</h3>
            <div className="space-y-4">
              <div className="p-4 bg-[#F8FAFC] rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                  <div>
                    <h4 className="font-semibold text-[#1E293B]">{student.assignedCourse || "Not Enrolled"}</h4>
                    <p className="text-sm text-[#64748B] mt-1">Status: {student.status}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 self-start">
                    In Progress
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#6C35DE]" style={{ width: `${student.analytics?.attendanceRate || 0}%` }} />
                  </div>
                  <span className="text-sm font-semibold text-[#1E293B]">{student.analytics?.attendanceRate || 0}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#1E293B] mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {student.academicResults?.length > 0 ? (
                student.academicResults.map((res, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-xl">
                    <div className="flex-1">
                      <p className="font-semibold text-[#1E293B] text-sm md:text-base">{res.level || "Enrollment Milestone"}</p>
                      <p className="text-xs md:text-sm text-[#64748B] mt-1">{new Date(res.date).toLocaleDateString()} {res.grade ? `• Grade: ${res.grade}` : ""}</p>
                    </div>
                    {res.score && (
                      <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                        <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                        <span className="font-bold text-[#1E293B]">{res.score}</span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-[#64748B] italic text-sm">No recent activity recorded.</div>
              )}
            </div>
          </div>
          {/* Portfolios & Internal Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
              <h3 className="text-lg font-bold text-[#1E293B] mb-4">Portfolio Links</h3>
              <div className="space-y-3">
                {student.portfolioLinks?.length > 0 ? (
                  student.portfolioLinks.map((link, i) => (
                    <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-[#F8FAFC] rounded-xl hover:bg-[#F1F5F9] transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-[#E2E8F0] text-[#6C35DE]">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-[#1E293B] truncate flex-1">{link}</span>
                    </a>
                  ))
                ) : (
                  <div className="py-6 text-center text-[#64748B] italic text-sm border border-dashed border-[#E2E8F0] rounded-xl">No portfolio links added.</div>
                )}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6 text-amber-900 bg-amber-50/30">
              <h3 className="text-lg font-bold text-[#1E293B] mb-4">Internal Notes</h3>
              <div className="p-4 bg-white/50 rounded-xl border border-amber-100 min-h-[100px]">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{student.notes || "No internal notes for this student."}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Parent/Guardian - Contact Center */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#6C35DE]" /> Parent/Guardian
            </h3>
            <div className="space-y-5">
              <div className="pb-4 border-b border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Full Name</p>
                <p className="font-bold text-[#1E293B]">{student.parentName || "N/A"}</p>
              </div>

              {/* Email Contact */}
              <div className="pb-4 border-b border-slate-50 relative group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Address</p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#64748B] truncate">{student.email || "No email provided"}</p>
                  {student.email && (
                    <a href={`mailto:${student.email}`} className="p-2 bg-indigo-50 text-[#6C35DE] rounded-lg hover:bg-[#6C35DE] hover:text-white transition-all shadow-sm">
                      <Mail size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Phone Contacts */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Contact Lines</p>
                {[student.phone, student.phone2].filter(p => p).map((num, i) => (
                  <div key={i} className="p-3 bg-[#F8FAFC] rounded-xl border border-slate-100 flex items-center justify-between group hover:border-[#6C35DE]/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#64748B] border border-slate-100 shadow-sm">
                        <Phone size={14} />
                      </div>
                      <span className="text-sm font-bold text-[#1E293B]">{num}</span>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={`tel:${num}`} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm" title="Call">
                        <Phone size={14} />
                      </a>
                      <a href={`https://wa.me/${num.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all shadow-sm" title="WhatsApp">
                        <MessageCircle size={14} className="fill-current" />
                      </a>
                    </div>
                  </div>
                ))}
                {!student.phone && !student.phone2 && <p className="text-xs text-slate-400 italic">No contact numbers recorded.</p>}
              </div>

              <button className="w-full mt-2 px-4 py-3 bg-[#6C35DE] text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-[#5D2EBE] transition-all shadow-lg shadow-[#6C35DE]/20">
                Send Direct Message
              </button>
            </div>
          </div>

          {/* Academic Context */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#1E293B] mb-4">Academic Registry</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">Batch Number</span>
                <span className="text-sm font-bold text-[#6C35DE] bg-[#6C35DE]/5 px-2 py-1 rounded-lg">#{student.batchNumber}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">Age Bracket</span>
                <span className="text-sm font-semibold text-[#1E293B]">{student.ageBracket || "N/A"}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">School</span>
                <span className="text-sm font-semibold text-[#1E293B] truncate max-w-[150px]">{student.school || "Not Specified"}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#F8FAFC]">
                <span className="text-xs text-[#64748B]">Current Grade</span>
                <span className="text-sm font-semibold text-[#1E293B]">{student.grade || "N/A"}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-[#64748B]">Monthly Fee</span>
                <span className="text-sm font-bold text-[#10B981]">৳{student.baseMonthlyFee?.toLocaleString() || "0"}</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Achievements</h3>
              <Award className="w-5 h-5 text-[#FFD700]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {student.achievements && student.achievements.length > 0 ? (
                student.achievements.map((badge, i) => (
                  <div key={i} className="p-3 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/5 rounded-xl border border-[#6C35DE]/10 text-center hover:scale-105 transition-all cursor-pointer group">
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{badge.icon || "🏆"}</div>
                    <p className="text-[10px] font-bold text-[#1E293B] uppercase mb-1">{badge.title}</p>
                    <p className="text-[8px] text-[#64748B] font-bold uppercase">{new Date(badge.date).toLocaleDateString()}</p>
                  </div>
                ))
              ) : (
                <div className="col-span-2 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center">
                  <div className="text-3xl mb-2">🎓</div>
                  <p className="text-[10px] font-bold text-[#1E293B] uppercase mb-1">Academy Scholar</p>
                  <p className="text-[8px] text-[#64748B] font-bold uppercase">Enrolled {new Date(student.createdAt || Date.now()).getFullYear()}</p>
                </div>
              )}
            </div>
          </div>

          {/* Academy Journey - Timeline */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#1E293B] flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#6C35DE]" /> Academy Journey
              </h3>
              <div className="px-2 py-0.5 bg-indigo-50 text-[#6C35DE] text-[8px] font-black uppercase rounded border border-indigo-100">Verified History</div>
            </div>
            
            <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
              {/* Enrollment Milestone */}
              <div className="relative">
                <div className="absolute -left-[21px] top-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-white shadow-sm ring-1 ring-emerald-500/20" />
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">
                    {new Date(student.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <p className="font-bold text-[#1E293B] text-xs">Official Academy Enrollment</p>
                  {student.assignedCourse && (
                    <p className="text-[10px] text-[#64748B]">Enrolled in <span className="font-bold text-[#6C35DE]">{student.assignedCourse}</span>.</p>
                  )}
                </div>
              </div>

              {/* Registry Milestone */}
              {student.batchNumber && (
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-3.5 h-3.5 rounded-full bg-[#6C35DE] border-4 border-white shadow-sm ring-1 ring-[#6C35DE]/20" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Record Initialization</span>
                    <p className="font-bold text-[#1E293B] text-xs">Batch Assignment: {student.batchNumber}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddStudentModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        onSuccess={fetchStudent}
        initialData={student}
      />
    </div>
  );
}
