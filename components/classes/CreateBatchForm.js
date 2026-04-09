"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Users, Video, MapPin, Calendar, Clock, Plus, Trash2, ShieldCheck, BookOpen } from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function CreateBatchForm({ onSuccess, flat = false }) {
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    courseId: "",
    batchNumber: "",
    teacherId: "",
    mode: "Online",
    roomNumber: "",
    maxCapacity: 5,
    schedule: [], // Initialized as empty
    status: "Active"
  });

  // Fetch teachers and courses for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teachersRes, coursesRes] = await Promise.all([
          fetch("/api/teachers"),
          fetch("/api/courses")
        ]);
        const [teachersData, coursesData] = await Promise.all([
          teachersRes.json(),
          coursesRes.json()
        ]);
        setTeachers(teachersData);
        setFilteredTeachers(teachersData); // Initial state
        setCourses(coursesData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        toast.error("Failed to load teachers or courses");
      }
    };
    fetchData();
  }, []);

  // Real-time filtering logic
  useEffect(() => {
    if (!formData.courseId) {
      setFilteredTeachers(teachers);
      return;
    }

    const selectedCourse = courses.find(c => c._id === formData.courseId);
    if (!selectedCourse) return;

    const timeToValue = (time) => {
      if (!time) return 0;
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m;
    };

    const newFiltered = teachers.filter(teacher => {
      // 1. Skill Match
      if (!selectedCourse) return true; // Fallback if no course selected (though handled above)
      
      const skills = (teacher.skills || []).map(s => s.toLowerCase());
      const courseName = (selectedCourse.name || "").toLowerCase();
      const courseAbbr = (selectedCourse.abbreviation || "").toLowerCase();
      
      const skillMatch = skills.some(skill => 
        (courseName && courseName.includes(skill)) || 
        (courseAbbr && courseAbbr.includes(skill)) ||
        (skill && skill.includes(courseName)) ||
        (skill && skill.includes(courseAbbr))
      );

      if (!skillMatch) return false;
      
      // 2. Availability Match - Only filter by availability if user has MANUALLY added slots or a teacher is already selected
      // If schedule is empty, we show all teachers who have the required skills.
      if (formData.schedule.length === 0) return true;

      if (!teacher.availableSlots || teacher.availableSlots.length === 0) return false;

      const isAvailable = formData.schedule.every(batchSlot => {
        return teacher.availableSlots.some(availSlot => {
          if (availSlot.day !== batchSlot.dayOfWeek) return false;
          
          const bStart = timeToValue(batchSlot.startTime);
          const bEnd = timeToValue(batchSlot.endTime);
          const aStart = timeToValue(availSlot.startTime);
          const aEnd = timeToValue(availSlot.endTime);
          
          return aStart <= bStart && aEnd >= bEnd;
        });
      });

      return isAvailable;
    });

    setFilteredTeachers(newFiltered);
    
    // Reset teacherId if the selected teacher is no longer in the filtered list
    if (formData.teacherId && !newFiltered.some(t => t._id === formData.teacherId)) {
      setFormData(prev => ({ ...prev, teacherId: "" }));
    }
  }, [formData.courseId, formData.schedule, teachers, courses]);

  const handleAddSchedule = () => {
    setFormData({
      ...formData,
      schedule: [...formData.schedule, { dayOfWeek: "Sunday", startTime: "10:00", endTime: "11:30" }]
    });
  };

  const handleRemoveSchedule = (index) => {
    const newSchedule = formData.schedule.filter((_, i) => i !== index);
    setFormData({ ...formData, schedule: newSchedule });
  };

  const handleScheduleChange = (index, field, value) => {
    const newSchedule = [...formData.schedule];
    newSchedule[index][field] = value;
    setFormData({ ...formData, schedule: newSchedule });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Batch created successfully!");
        setFormData({
          courseId: "",
          batchNumber: "",
          teacherId: "",
          mode: "Online",
          roomNumber: "",
          maxCapacity: 5,
          schedule: [],
          status: "Active"
        });
        if (onSuccess) onSuccess();
      } else {
        toast.error(data.error || "Failed to create batch.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={flat ? "w-full" : "bg-white/80 backdrop-blur-md shadow-2xl rounded-[2.5rem] p-8 border border-white/60 max-w-5xl mx-auto w-full"}>
      {!flat && (
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 rounded-2xl bg-playcode-purple/10 flex items-center justify-center text-playcode-purple">
            <ShieldCheck size={28} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-[#1E293B] tracking-tight uppercase">Provision New Batch</h2>
            <p className="text-[11px] font-medium text-[#64748B] uppercase tracking-[0.2em] mt-0.5">Academic Infrastructure Control</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Core Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex flex-col gap-2">
            <CustomSelect
              label="Target Course"
              icon={BookOpen}
              placeholder="Select Course..."
              options={courses.map(c => ({ label: `${c.name} (${c.abbreviation})`, value: c._id }))}
              value={formData.courseId}
              onChange={(val) => setFormData({ ...formData, courseId: val })}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider ml-1">Unique Batch Number</label>
            <input
              type="text"
              placeholder="AUTO-GENERATED"
              value={formData.batchNumber}
              onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
              className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-playcode-cyan focus:border-transparent bg-slate-50/50 font-bold text-slate-700 placeholder:text-slate-400 uppercase tracking-tight"
            />
            <p className="text-[9px] text-slate-400 font-medium ml-1 mt-1 italic">Leave blank to auto-generate</p>
          </div>

          <div className="flex flex-col gap-2">
            <CustomSelect
              label="Assign Class Teacher"
              icon={Users}
              placeholder="Assign Later (TBD)"
              options={filteredTeachers.map(t => ({ 
                label: `${t.name} [${t.activeBatchesCount || 0} active] — ${t.availableSlots?.length > 0 
                  ? t.availableSlots.map(s => `${s.day.slice(0,3)} ${s.startTime}-${s.endTime}`).join(", ") 
                  : "No Availability Profile Found"}`, 
                value: t._id 
              }))}
              value={formData.teacherId}
              onChange={(val) => {
                const selectedTeacher = teachers.find(t => t._id === val);
                const newSchedule = selectedTeacher?.availableSlots?.length > 0 
                  ? selectedTeacher.availableSlots.map(s => ({
                      dayOfWeek: s.day,
                      startTime: s.startTime,
                      endTime: s.endTime
                    }))
                  : formData.schedule;

                setFormData({ 
                  ...formData, 
                  teacherId: val,
                  schedule: newSchedule
                });
              }}
            />
            {formData.courseId && filteredTeachers.length === 0 && (
              <p className="text-[9px] text-rose-500 font-bold ml-1 mt-1 uppercase italic animate-pulse">No qualified/available teachers found</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <CustomSelect
              label="Learning Mode"
              icon={formData.mode === "Online" ? Video : MapPin}
              options={["Online", "Offline"]}
              value={formData.mode}
              onChange={(val) => setFormData({ ...formData, mode: val })}
            />
          </div>
        </div>

        {/* Conditional Offline Section */}
        {formData.mode === "Offline" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 animate-in slide-in-from-top-4 duration-500">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 text-playcode-purple">Physical Room Number</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="e.g. LAB-102"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-playcode-purple focus:border-transparent bg-white font-bold"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 text-playcode-purple">Seat Capacity</label>
              <input
                type="number"
                min="1"
                value={formData.maxCapacity}
                onChange={(e) => setFormData({ ...formData, maxCapacity: e.target.value })}
                className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-playcode-purple focus:border-transparent bg-white font-bold"
              />
            </div>
          </div>
        )}

        {/* Schedule Builder Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-5 mb-2">
            <h3 className="text-[11px] font-bold text-[#1E293B] uppercase tracking-widest flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#6C35DE]/10 flex items-center justify-center text-[#6C35DE]">
                <Calendar size={14} />
              </div>
              Recurring Schedule Configuration
            </h3>
            <button
              type="button"
              onClick={handleAddSchedule}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#6C35DE]/10 text-[#6C35DE] rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#6C35DE] hover:text-white transition-all duration-300"
            >
              <Plus size={14} /> Add Slot
            </button>
          </div>

          <div className="space-y-4">
            {formData.schedule.length > 0 ? (
              formData.schedule.map((slot, index) => (
                <div key={index} className="flex flex-col md:flex-row items-end gap-4 bg-white/40 p-5 rounded-2xl border border-slate-100 group animate-in fade-in zoom-in-95 duration-300">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-end">
                    <div className="relative flex-1">
                      <CustomSelect
                        label="Day of Week"
                        options={days}
                        value={slot.dayOfWeek}
                        onChange={(val) => handleScheduleChange(index, "dayOfWeek", val)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Start Time</label>
                      <div className="relative flex items-center border border-slate-200 rounded-2xl bg-white px-5 h-14 focus-within:ring-2 focus-within:ring-playcode-cyan transition-all">
                        <Clock size={14} className="text-slate-400 mr-3" />
                        <input
                          type="time"
                          value={slot.startTime}
                          onChange={(e) => handleScheduleChange(index, "startTime", e.target.value)}
                          className="flex-1 outline-none font-bold text-slate-700 bg-transparent"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">End Time</label>
                      <div className="relative flex items-center border border-slate-200 rounded-2xl bg-white px-5 h-14 focus-within:ring-2 focus-within:ring-playcode-cyan transition-all">
                        <Clock size={14} className="text-slate-400 mr-3" />
                        <input
                          type="time"
                          value={slot.endTime}
                          onChange={(e) => handleScheduleChange(index, "endTime", e.target.value)}
                          className="flex-1 outline-none font-bold text-slate-700 bg-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSchedule(index)}
                    className="w-14 h-14 flex items-center justify-center text-rose-500 hover:bg-rose-50 rounded-2xl transition-all opacity-0 group-hover:opacity-100 border border-transparent hover:border-rose-100 mb-0.5"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            ) : (
              <div className="p-10 text-center bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100 dark:border-slate-800 animate-in fade-in duration-500">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-slate-300" size={24} />
                </div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                  No Schedule Slots Allocated Yet.<br />
                  <span className="text-[10px] font-medium text-slate-300 mt-1 block italic animate-pulse">Select a teacher to auto-populate their availability.</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            disabled={loading}
            type="submit"
            className="bg-[#6C35DE] text-white w-full md:w-auto min-w-[280px] h-16 rounded-2xl hover:bg-[#5D2EBE] hover:shadow-xl hover:shadow-[#6C35DE]/20 transition-all font-bold text-xs uppercase tracking-[0.2em] disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-3"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <ShieldCheck size={18} className="text-white/60" />
                Initialize Academic Batch
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
