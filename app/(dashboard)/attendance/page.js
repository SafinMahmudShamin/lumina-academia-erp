"use client";

import React, { useState, useEffect } from "react";
import { 
  UserCheck, 
  Search, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Save,
  Loader2
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";
import CustomSelect from "../../../components/ui/CustomSelect";

export default function HajiraPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState({}); // { studentId: status }
  const { data: session } = useSession();

  const isTeacher = session?.user?.role === "Teacher";
  const isSuperAdmin = session?.user?.role === "Super Admin";
  const canTakeAttendance = isTeacher; // Specifically restricting to Teachers as per user request

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/students');
      const data = await res.json();
      setStudents(data);
      
      // Initialize attendance data with 'Present'
      const initial = {};
      data.forEach(s => initial[s._id] = 'Present');
      setAttendanceData(initial);
    } catch (err) {
      toast.error("Failed to load students.");
    } finally {
      setLoading(false);
    }
  };

  const batches = ["All", ...new Set(students.map(s => s.batchNumber))];

  const filteredStudents = students.filter(s => {
    const matchesBatch = selectedBatch === "All" || s.batchNumber === selectedBatch;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.phone.includes(searchQuery);
    return matchesBatch && matchesSearch;
  });

  const toggleStatus = (studentId, status) => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    if (filteredStudents.length === 0) return;
    setSaving(true);
    
    const formattedData = filteredStudents.map(s => ({
      studentId: s._id,
      status: attendanceData[s._id] || 'Present'
    }));

    try {
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchNumber: selectedBatch,
          date: attendanceDate,
          attendanceData: formattedData
        })
      });

      if (res.ok) {
        toast.success(`Attendance saved for ${filteredStudents.length} students!`);
      } else {
        toast.error("Failed to save attendance.");
      }
    } catch (err) {
      toast.error("Network error.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-[#6C35DE] animate-spin" />
        <p className="text-sm font-semibold text-[#64748B]">Loading Academy Registry...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-[#E2E8F0]/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/5 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#6C35DE]/10 flex items-center justify-center shadow-inner">
              <UserCheck className="w-7 h-7 text-[#6C35DE]" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-[#1E293B] italic uppercase tracking-tight">Attendance Registry</h1>
              <p className="text-[#64748B] text-sm font-medium">Daily Attendance Log • {new Date().toDateString()}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="pl-10 pr-4 h-12 rounded-xl border border-slate-200 bg-slate-50 font-semibold text-sm outline-none focus:ring-4 focus:ring-[#6C35DE]/5 focus:border-[#6C35DE] transition-all"
              />
            </div>
            <button 
              onClick={handleSave}
              disabled={saving || filteredStudents.length === 0 || !canTakeAttendance}
              className={`flex items-center gap-2 px-8 h-12 bg-[#6C35DE] text-white rounded-xl font-bold hover:bg-[#5D2EBE] disabled:opacity-50 transition-all shadow-lg shadow-[#6C35DE]/20 active:scale-95 ${!canTakeAttendance ? 'cursor-not-allowed opacity-50 grayscale' : ''}`}
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {canTakeAttendance ? "SAVE ATTENDANCE" : "ACCESS DENIED (TEACHERS ONLY)"}
            </button>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by student name or phone..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 h-14 rounded-2xl border border-white bg-white shadow-sm font-medium text-sm outline-none focus:ring-4 focus:ring-[#6C35DE]/5"
          />
        </div>
        <div className="relative">
          <CustomSelect
            icon={Filter}
            options={batches.map(b => ({ label: `Batch: ${b}`, value: b }))}
            value={selectedBatch}
            onChange={(val) => setSelectedBatch(val)}
          />
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-[32px] overflow-hidden border border-[#E2E8F0]/50 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-[#F1F5F9]">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Course & Batch</th>
                <th className="px-6 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Mark Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredStudents.map((student) => (
                <tr key={student._id} className="group hover:bg-[#F8FAFC]/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center font-bold text-[#6C35DE] border border-indigo-50 shadow-sm">
                        {student.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-[#1E293B] group-hover:text-[#6C35DE] transition-colors">{student.name}</p>
                        <p className="text-xs text-slate-400 font-medium">#{student._id.slice(-6).toUpperCase()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#1E293B]">{student.assignedCourse}</p>
                      <span className="px-2.5 py-0.5 bg-indigo-50 text-[#6C35DE] rounded-lg text-[10px] font-black uppercase">Batch {student.batchNumber}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className={`flex items-center justify-center gap-2 ${!canTakeAttendance ? 'pointer-events-none opacity-80' : ''}`}>
                      <button 
                        onClick={() => canTakeAttendance && toggleStatus(student._id, 'Present')}
                        disabled={!canTakeAttendance}
                        className={`group/btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase transition-all ${
                          attendanceData[student._id] === 'Present' 
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-105' 
                          : 'bg-slate-50 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'
                        } ${!canTakeAttendance ? 'cursor-not-allowed' : ''}`}
                      >
                        <CheckCircle2 size={14} className={attendanceData[student._id] === 'Present' ? 'scale-110' : ''} />
                        Present
                      </button>
                      <button 
                        onClick={() => canTakeAttendance && toggleStatus(student._id, 'Absent')}
                        disabled={!canTakeAttendance}
                        className={`group/btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase transition-all ${
                          attendanceData[student._id] === 'Absent' 
                          ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20 scale-105' 
                          : 'bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500'
                        } ${!canTakeAttendance ? 'cursor-not-allowed' : ''}`}
                      >
                        <XCircle size={14} className={attendanceData[student._id] === 'Absent' ? 'scale-110' : ''} />
                        Absent
                      </button>
                      <button 
                        onClick={() => canTakeAttendance && toggleStatus(student._id, 'Late')}
                        disabled={!canTakeAttendance}
                        className={`group/btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase transition-all ${
                          attendanceData[student._id] === 'Late' 
                          ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20 scale-105' 
                          : 'bg-slate-50 text-slate-400 hover:bg-amber-50 hover:text-amber-500'
                        } ${!canTakeAttendance ? 'cursor-not-allowed' : ''}`}
                      >
                        <Clock size={14} className={attendanceData[student._id] === 'Late' ? 'scale-110' : ''} />
                        Late
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="py-20 text-center flex flex-col items-center gap-4">
              <Search size={48} className="text-slate-200" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs italic">No students found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
