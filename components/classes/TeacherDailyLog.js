"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";
import { 
  ClipboardCheck, 
  Calendar, 
  BookOpen, 
  Youtube, 
  UserCheck, 
  UserX, 
  PlusCircle, 
  X, 
  Send,
  Zap,
  ShieldCheck
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

export default function TeacherDailyLog({ onSuccess }) {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showExtraModal, setShowExtraModal] = useState(false);
  const { data: session } = useSession();

  const isTeacher = session?.user?.role === "Teacher";
  const canLog = isTeacher;

  // Form State
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    batchId: "",
    topicTaught: "",
    youtubeLink: "",
  });

  // Attendance State: { studentId: boolean }
  const [attendance, setAttendance] = useState({});

  // Extra Class Form State
  const [extraClassData, setExtraClassData] = useState({
    requestedDate: new Date().toISOString().split("T")[0],
    reason: "",
  });

  // Fetch all batches (For demo, we filter by selecting a teacher later or showing all)
  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await fetch("/api/batches");
        const data = await res.json();
        setBatches(data);
      } catch (error) {
        console.error("Failed to fetch batches:", error);
      }
    };
    fetchBatches();
  }, []);

  // Update attendance list when batch changes
  useEffect(() => {
    if (formData.batchId) {
      const batch = batches.find((b) => b._id === formData.batchId);
      setSelectedBatch(batch);
      
      const initialAttendance = {};
      batch?.students?.forEach((s) => {
        initialAttendance[s._id] = true; // Default to Present
      });
      setAttendance(initialAttendance);
    } else {
      setSelectedBatch(null);
      setAttendance({});
    }
  }, [formData.batchId, batches]);

  const handleToggleAttendance = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId]
    }));
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    if (!formData.batchId) return toast.error("Please select a batch.");

    setLoading(true);
    try {
      const attendanceArray = Object.keys(attendance).map((id) => ({
        studentId: id,
        isPresent: attendance[id]
      }));

      const res = await fetch("/api/class-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          teacherId: selectedBatch.teacherId._id, // Using the teacher assigned to the batch
          attendance: attendanceArray
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Class log submitted successfully!");
        setFormData({
          date: new Date().toISOString().split("T")[0],
          batchId: "",
          topicTaught: "",
          youtubeLink: "",
        });
        if (onSuccess) onSuccess();
      } else {
        toast.error(data.error || "Failed to submit log.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleExtraClassSubmit = async (e) => {
    e.preventDefault();
    if (!formData.batchId) return toast.error("Select a batch first.");

    try {
      const res = await fetch("/api/extra-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          batchId: formData.batchId,
          teacherId: selectedBatch.teacherId._id,
          ...extraClassData
        }),
      });

      if (res.ok) {
        toast.success("Extra class request sent!");
        setShowExtraModal(false);
        setExtraClassData({
          requestedDate: new Date().toISOString().split("T")[0],
          reason: "",
        });
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to send request.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full space-y-8">
      {/* Main Log Panel */}
      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-[2.5rem] p-8 border border-white/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-slate-100 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-playcode-cyan/10 flex items-center justify-center text-playcode-cyan">
              <ClipboardCheck size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight uppercase italic">Daily Class Log</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Active Session Tracking</p>
            </div>
          </div>
          
          <button
            type="button"
            disabled={!canLog}
            onClick={() => canLog && setShowExtraModal(true)}
            className={`flex items-center justify-center gap-3 px-8 py-4 bg-[#FFD700] hover:bg-[#FFC400] text-slate-900 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-yellow-500/10 hover:-translate-y-1 active:scale-95 transition-all ${!canLog ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
          >
            <PlusCircle size={18} />
            {canLog ? "Request Extra Class" : "Teachers Only"}
          </button>
        </div>

        <form onSubmit={handleLogSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Form Details */}
            <div className="space-y-6 text-left">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Class Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="date"
                    max={new Date().toISOString().split("T")[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-playcode-cyan focus:border-transparent bg-white font-bold text-slate-700"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <CustomSelect
                  label="Select Active Batch"
                  icon={BookOpen}
                  placeholder="Choose Batch..."
                  options={batches.map((b) => ({ label: `${b.batchNumber} (${b.teacherId?.name})`, value: b._id }))}
                  value={formData.batchId}
                  onChange={(val) => setFormData({ ...formData, batchId: val })}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Topic Taught</label>
                <textarea
                  required
                  placeholder="Describe the lessons covered today..."
                  value={formData.topicTaught}
                  onChange={(e) => setFormData({ ...formData, topicTaught: e.target.value })}
                  className="w-full h-32 p-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-playcode-cyan focus:border-transparent bg-white font-bold text-slate-700 placeholder:text-slate-300 resize-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">YouTube Recording Link</label>
                <div className="relative font-bold">
                  <Youtube className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500" size={18} />
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={formData.youtubeLink}
                    onChange={(e) => setFormData({ ...formData, youtubeLink: e.target.value })}
                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Attendance Tracker */}
            <div className="flex flex-col h-full space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 text-left">Attendance Manifest</label>
              <div className="flex-1 bg-slate-50 rounded-[2.5rem] border border-slate-100 p-6 overflow-y-auto max-h-[500px] custom-scrollbar">
                {!selectedBatch ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                    <UserX size={48} className="opacity-20" />
                    <p className="text-xs font-black uppercase tracking-widest animate-pulse">Select a batch to load manifest</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedBatch.students.map((student) => (
                      <div 
                        key={student._id}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-playcode-cyan transition-all"
                      >
                        <div className="text-left">
                          <p className="text-sm font-black text-slate-700 uppercase tracking-tight">{student.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{student.batchNumber}</p>
                        </div>
                        <button
                          type="button"
                          disabled={!canLog}
                          onClick={() => canLog && handleToggleAttendance(student._id)}
                          className={`w-14 h-8 rounded-full p-1 transition-all duration-500 flex ${
                            attendance[student._id] ? "bg-emerald-500" : "bg-slate-200"
                          } ${!canLog ? 'cursor-not-allowed opacity-80' : ''}`}
                        >
                          <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-all duration-500 transform ${
                            attendance[student._id] ? "translate-x-6" : "translate-x-0"
                          } flex items-center justify-center`}>
                            {attendance[student._id] ? (
                              <UserCheck size={12} className="text-emerald-600" />
                            ) : (
                              <UserX size={12} className="text-slate-400" />
                            )}
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-8 border-t border-slate-100 flex justify-end">
            <button
              disabled={loading || !selectedBatch || !canLog}
              type="submit"
              className={`bg-playcode-purple text-white w-full md:w-auto min-w-[320px] h-18 rounded-[1.5rem] hover:bg-playcode-purple/90 transition-all font-black text-[11px] uppercase tracking-[0.25em] shadow-2xl shadow-playcode-purple/20 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-4 group ${!canLog ? 'grayscale opacity-50' : ''}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send size={18} className="text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  {canLog ? "Finalize & Submit Daily Log" : "ACCESS DENIED (TEACHERS ONLY)"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Extra Class Request Modal */}
      {showExtraModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowExtraModal(false)} />
          <div className="relative bg-white rounded-[2.5rem] p-10 w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-600">
                  <Zap size={20} />
                </div>
                <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight italic">Extra Class Request</h3>
              </div>
              <button 
                onClick={() => setShowExtraModal(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleExtraClassSubmit} className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Proposed Date</label>
                <input
                  required
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={extraClassData.requestedDate}
                  onChange={(e) => setExtraClassData({ ...extraClassData, requestedDate: e.target.value })}
                  className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none transition-all font-bold text-slate-700 bg-slate-50"
                />
              </div>

              <div className="flex flex-col gap-2 text-left">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Reason for request</label>
                <textarea
                  required
                  placeholder="e.g. Completing missing syllabus, Exam prep..."
                  value={extraClassData.reason}
                  onChange={(e) => setExtraClassData({ ...extraClassData, reason: e.target.value })}
                  className="w-full h-28 p-4 rounded-2xl border border-slate-200 outline-none transition-all font-bold text-slate-700 bg-slate-50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-14 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-playcode-purple transition-all shadow-xl shadow-black/10 active:scale-95"
              >
                Submit Request to Admin
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
