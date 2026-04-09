"use client";

import { useState, useEffect, useMemo } from "react";
import { toast } from "react-hot-toast";
import { 
  Plus, 
  Trash2, 
  Link, 
  User, 
  GraduationCap, 
  Phone, 
  BookOpen, 
  Clock, 
  Milestone, 
  School, 
  MapPin, 
  FileText,
  Star,
  Award,
  Users,
  Calendar,
  ShieldCheck
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

const ageBrackets = ["Junior", "Kids", "Teens", "Adults"];
const studentStatuses = ["Active", "Paused", "Dropout"];

export default function AddStudentForm({ onSuccess, initialData = null, leadId = null, flat = false }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    parentName: initialData?.parentName || "",
    phone: initialData?.phone || "",
    phone2: initialData?.phone2 || "",
    email: initialData?.email || "",
    dob: initialData?.dob ? new Date(initialData.dob).toISOString().split('T')[0] : "",
    address: initialData?.address || "",
    grade: initialData?.grade || "",
    school: initialData?.school || "",
    ageBracket: initialData?.ageBracket || "Junior",
    assignedCourse: initialData?.assignedCourse || "",
    batchNumber: initialData?.batchNumber || "",
    baseMonthlyFee: initialData?.baseMonthlyFee || "",
    status: initialData?.status || "Active",
    portfolioLinks: initialData?.portfolioLinks?.length > 0 ? initialData.portfolioLinks : [""],
    notes: initialData?.notes || "",
    achievements: initialData?.achievements || [],
    academicResults: initialData?.academicResults || [],
  });

  const [assignmentType, setAssignmentType] = useState("Group");
  const [batches, setBatches] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loadingBatches, setLoadingBatches] = useState(false);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch('/api/courses');
        const data = await res.json();
        setCourses(data.filter(c => c.status === 'Active'));
      } catch (err) {
        console.error("Failed to fetch courses", err);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  // Fetch batches when course changes
  useEffect(() => {
    if (!formData.assignedCourse || assignmentType !== "Group") return;

    const fetchBatches = async () => {
      setLoadingBatches(true);
      try {
        const selectedCourse = courses.find(c => c.name === formData.assignedCourse);
        if (!selectedCourse) return;

        const res = await fetch(`/api/batches?courseId=${selectedCourse._id}&available=true&type=Group`);
        const data = await res.json();
        setBatches(data);
      } catch (err) {
        console.error("Failed to fetch batches", err);
      } finally {
        setLoadingBatches(false);
      }
    };
    fetchBatches();
  }, [formData.assignedCourse, assignmentType, courses]);

  // Fetch teachers when course changes (for 1-to-1)
  useEffect(() => {
    if (!formData.assignedCourse || assignmentType !== "1-to-1") return;

    const fetchTeachers = async () => {
      setLoadingTeachers(true);
      try {
        const res = await fetch("/api/teachers"); // We'll filter on frontend for now or use the skill-matching logic from Task 2
        const data = await res.json();
        
        const selectedCourse = courses.find(c => c.name === formData.assignedCourse);
        if (!selectedCourse) {
          setTeachers(data);
          return;
        }

        // Skill Matching Logic
        const filtered = data.filter(teacher => {
          const skills = (teacher.skills || []).map(s => s.toLowerCase());
          const cName = selectedCourse.name.toLowerCase();
          const cAbbr = selectedCourse.abbreviation.toLowerCase();
          return skills.some(s => cName.includes(s) || cAbbr.includes(s) || s.includes(cName) || s.includes(cAbbr));
        });
        
        setTeachers(filtered);
      } catch (err) {
        console.error("Failed to fetch teachers", err);
      } finally {
        setLoadingTeachers(false);
      }
    };
    fetchTeachers();
  }, [formData.assignedCourse, assignmentType, courses]);

  const availableCourses = useMemo(() => {
    return courses.filter(c => c.ageBracket === formData.ageBracket);
  }, [courses, formData.ageBracket]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isEdit = !!initialData?._id;
    const bodyData = {
      ...formData,
      assignmentType,
      teacherId: formData.teacherId, // Included if 1-to-1
      baseMonthlyFee: Number(formData.baseMonthlyFee),
      portfolioLinks: formData.portfolioLinks.filter(link => link.trim() !== ""),
    };

    if (isEdit) bodyData.id = initialData._id;

    try {
      const response = await fetch("/api/students", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(isEdit ? "Profile updated successfully!" : "Student profile created successfully!");
        if (onSuccess) onSuccess();

        // Lead Conversion Status Sync
        if (!isEdit && leadId) {
          try {
            await fetch(`/api/leads/${leadId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ status: "Converted" }),
            });
          } catch (leadErr) {
            console.error("Failed to update lead status:", leadErr);
          }
        }
      } else {
        toast.error(data.error || "Operation failed.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddLink = () => {
    setFormData(prev => ({ ...prev, portfolioLinks: [...prev.portfolioLinks, ""] }));
  };

  const handleRemoveLink = (index) => {
    setFormData(prev => ({ ...prev, portfolioLinks: prev.portfolioLinks.filter((_, i) => i !== index) }));
  };

  const handleLinkChange = (index, value) => {
    const newLinks = [...formData.portfolioLinks];
    newLinks[index] = value;
    setFormData(prev => ({ ...prev, portfolioLinks: newLinks }));
  };

  const handleAddResult = () => {
    setFormData(prev => ({ 
      ...prev, 
      academicResults: [...prev.academicResults, { level: "", grade: "", score: "", date: new Date().toISOString().split('T')[0] }] 
    }));
  };

  const handleRemoveResult = (index) => {
    setFormData(prev => ({ ...prev, academicResults: prev.academicResults.filter((_, i) => i !== index) }));
  };

  const handleResultChange = (index, field, value) => {
    const newResults = [...formData.academicResults];
    newResults[index] = { ...newResults[index], [field]: value };
    setFormData(prev => ({ ...prev, academicResults: newResults }));
  };

  const handleAddAchievement = () => {
    setFormData(prev => ({ 
      ...prev, 
      achievements: [...prev.achievements, { title: "", icon: "🏆", date: new Date().toISOString().split('T')[0] }] 
    }));
  };

  const handleRemoveAchievement = (index) => {
    setFormData(prev => ({ ...prev, achievements: prev.achievements.filter((_, i) => i !== index) }));
  };

  const handleAchievementChange = (index, field, value) => {
    const newAchievements = [...formData.achievements];
    newAchievements[index] = { ...newAchievements[index], [field]: value };
    setFormData(prev => ({ ...prev, achievements: newAchievements }));
  };

  return (
    <div className={`${flat ? 'w-full bg-transparent p-0' : 'bg-white/95 backdrop-blur-md shadow-2xl rounded-[32px] p-8 md:p-10 border border-white/20 max-w-7xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500'} overflow-hidden relative`}>
      {!flat && (
        <div className="relative mb-10 text-center">
          <h2 className="text-3xl font-black text-[#1E293B] tracking-tight mb-2 uppercase italic">
            {initialData ? "Update Profile" : "Student Enrollment"}
          </h2>
          <p className="text-[#64748B] text-sm font-medium">Verify and synchronize the academy database record below.</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="relative space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 1: Personal Profile */}
          <div className="bg-slate-50/50 rounded-[28px] p-6 border border-slate-100 flex flex-col gap-6">
            <div className="flex items-center gap-3 mb-2 px-1 text-xs font-black text-slate-400 uppercase tracking-widest">
              <User size={16} className="text-[#6C35DE]" /> Primary Enrollee Profile
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parent Name</label>
                <input required type="text" name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Jane Doe" className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Phone size={10} /> Phone 1</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="01234..." className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Phone size={10} /> Phone 2 (Alternate)</label>
                <input type="tel" name="phone2" value={formData.phone2} onChange={handleChange} placeholder="01XXX..." className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date of Birth</label>
                <input required type="date" name="dob" value={formData.dob} onChange={handleChange} className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Milestone size={10} /> Current Class/Grade</label>
                <input type="text" name="grade" value={formData.grade} onChange={handleChange} placeholder="Class 5" className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><School size={10} /> School Name</label>
                <input type="text" name="school" value={formData.school} onChange={handleChange} placeholder="Academy High School" className="h-12 px-5 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-[#6C35DE] bg-white font-medium text-[#1E293B]" />
              </div>
            </div>
          </div>

          {/* Section 2: Academic & Logistics */}
          <div className="bg-slate-50/50 rounded-[28px] p-6 border border-slate-100 flex flex-col gap-6">
            <div className="flex items-center gap-3 mb-2 px-1 text-xs font-black text-slate-400 uppercase tracking-widest">
              <GraduationCap size={16} className="text-[#0ea5e9]" /> Academy Assignment & Financials
            </div>

            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl mb-2">
              <button 
                type="button" 
                onClick={() => setAssignmentType("Group")}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${assignmentType === 'Group' ? 'bg-white text-[#6C35DE] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Group Batch
              </button>
              <button 
                type="button" 
                onClick={() => setAssignmentType("1-to-1")}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${assignmentType === '1-to-1' ? 'bg-[#6C35DE] text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                1-to-1 Slot
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <CustomSelect label="Age Bracket" icon={Award} options={ageBrackets} value={formData.ageBracket} onChange={(val) => setFormData({ ...formData, ageBracket: val })} />
              
              <CustomSelect
                label="Assigned Course"
                icon={BookOpen}
                options={availableCourses.map(c => c.name)}
                value={formData.assignedCourse}
                onChange={(val) => {
                  const sc = availableCourses.find(c => c.name === val);
                  setFormData({ ...formData, assignedCourse: val, baseMonthlyFee: sc?.defaultFee || formData.baseMonthlyFee });
                }}
                placeholder={loadingCourses ? "Loading..." : "Select Course"}
              />

              {assignmentType === "Group" ? (
                <div className="flex flex-col gap-2">
                  <CustomSelect
                    label="Active Batches"
                    icon={Users}
                    placeholder={loadingBatches ? "Syncing..." : "Select Batch..."}
                    options={batches.map(b => ({ label: `${b.batchNumber} (${b.maxCapacity - (b.students?.length || 0)} seats left)`, value: b.batchNumber }))}
                    value={formData.batchNumber}
                    onChange={(val) => setFormData({ ...formData, batchNumber: val })}
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <CustomSelect
                    label="Assign Teacher"
                    icon={User}
                    placeholder={loadingTeachers ? "Filtering..." : "Select teacher..."}
                    options={teachers.map(t => ({ label: t.name, value: t._id }))}
                    value={formData.teacherId}
                    onChange={(val) => setFormData({ ...formData, teacherId: val })}
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Monthly Tuition (৳)</label>
                <input required type="number" name="baseMonthlyFee" value={formData.baseMonthlyFee} onChange={handleChange} className="h-12 px-5 rounded-2xl border border-slate-200 bg-white font-medium text-[#1E293B]" />
              </div>

              {assignmentType === "1-to-1" && (
                <div className="md:col-span-2 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-4">
                   <div className="flex items-center gap-2 text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    <Calendar size={14} /> Set 1-to-1 Slot Time
                  </div>
                  {/* For simplicity in this form, we'll let them add a schedule slot */}
                  <div className="grid grid-cols-3 gap-3">
                    <CustomSelect 
                      options={["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]}
                      value={formData.schedule?.[0]?.dayOfWeek || "Monday"}
                      onChange={(val) => {
                        const newSlot = { dayOfWeek: val, startTime: "10:00", endTime: "11:00" };
                        setFormData({ ...formData, schedule: [newSlot] });
                      }}
                    />
                    <input type="time" className="h-10 px-3 rounded-xl border border-white text-xs font-bold" defaultValue="10:00" onChange={(e) => {
                      const newSched = [...(formData.schedule || [{dayOfWeek: "Monday", startTime: "10:00", endTime: "11:00"}])];
                      newSched[0].startTime = e.target.value;
                      setFormData({ ...formData, schedule: newSched });
                    }} />
                    <input type="time" className="h-10 px-3 rounded-xl border border-white text-xs font-bold" defaultValue="11:00" onChange={(e) => {
                      const newSched = [...(formData.schedule || [{dayOfWeek: "Monday", startTime: "10:00", endTime: "11:00"}])];
                      newSched[0].endTime = e.target.value;
                      setFormData({ ...formData, schedule: newSched });
                    }} />
                  </div>
                </div>
              )}

              {initialData && (
                <div className="md:col-span-2">
                  <CustomSelect label="Enrollment Status" icon={ShieldCheck} options={studentStatuses} value={formData.status} onChange={(val) => setFormData({ ...formData, status: val })} />
                </div>
              )}

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><MapPin size={10} /> Local Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="House 1, Road 2, City" className="h-12 px-5 rounded-2xl border border-slate-200 bg-white font-medium text-[#1E293B]" />
              </div>
            </div>
          </div>
        </div>

        {/* Portfolios, Ledger, Achievements & Notes - 4 Column Layout on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Project Portfolios */}
          <div className="bg-slate-50/50 rounded-[24px] p-4 md:p-6 border border-slate-100 flex flex-col gap-4 min-w-0 shadow-sm">
            <div className="flex items-center justify-between px-1 gap-2">
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest shrink-0">
                <BookOpen size={16} className="text-[#6C35DE]" /> Portfolios
              </div>
              <button type="button" onClick={handleAddLink} className="px-3 py-1.5 bg-indigo-50 text-[#6C35DE] rounded-xl text-[8px] md:text-[9px] font-black uppercase hover:bg-indigo-100 transition-all shrink-0">+ Add Link</button>
            </div>
            <div className="space-y-3">
              {formData.portfolioLinks.map((link, idx) => (
                <div key={idx} className="flex gap-2">
                  <div className="relative flex-1">
                    <Link className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={12} />
                    <input type="url" value={link} onChange={(e) => handleLinkChange(idx, e.target.value)} placeholder="Portfolio URL..." className="w-full h-10 pl-10 pr-3 rounded-xl border border-slate-200 bg-white text-xs" />
                  </div>
                  {formData.portfolioLinks.length > 1 && <button type="button" onClick={() => handleRemoveLink(idx)} className="w-10 h-10 bg-white rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center shrink-0"><Trash2 size={14} /></button>}
                </div>
              ))}
            </div>
          </div>

          {/* Academic Performance Ledger */}
          <div className="bg-slate-50/50 rounded-[24px] p-4 md:p-6 border border-slate-100 flex flex-col gap-4 min-w-0 shadow-sm">
            <div className="flex items-center justify-between px-1 gap-2">
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest shrink-0">
                <Star size={16} className="text-yellow-500 fill-yellow-500" /> Ledger
              </div>
              <button type="button" onClick={handleAddResult} className="px-3 py-1.5 bg-yellow-50 text-yellow-700 rounded-xl text-[8px] md:text-[9px] font-black uppercase hover:bg-yellow-100 transition-all shrink-0">+ Add Result</button>
            </div>
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
              {formData.academicResults.map((res, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-slate-100 space-y-2 relative group/res">
                  <button type="button" onClick={() => handleRemoveResult(idx)} className="absolute top-2 right-2 text-rose-300 hover:text-rose-500 opacity-0 group-hover/res:opacity-100 transition-opacity"><Trash2 size={12} /></button>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">Level</label>
                      <input type="text" value={res.level} onChange={(e) => handleResultChange(idx, "level", e.target.value)} placeholder="Level" className="h-8 px-2 rounded-lg border border-slate-100 text-[10px] font-medium" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">Score</label>
                      <input type="number" value={res.score} onChange={(e) => handleResultChange(idx, "score", e.target.value)} placeholder="95" className="h-8 px-2 rounded-lg border border-slate-100 text-[10px] font-medium" />
                    </div>
                  </div>
                </div>
              ))}
              {formData.academicResults.length === 0 && (
                <div className="py-8 text-center border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center gap-2">
                  <Star size={20} className="text-slate-200" />
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">No entries yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="bg-slate-50/50 rounded-[24px] p-4 md:p-6 border border-slate-100 flex flex-col gap-4 min-w-0 shadow-sm">
            <div className="flex items-center justify-between px-1 gap-2">
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest shrink-0">
                <Award size={16} className="text-[#FFD700]" /> Achievements
              </div>
              <button type="button" onClick={handleAddAchievement} className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-xl text-[8px] md:text-[9px] font-black uppercase hover:bg-amber-100 transition-all shrink-0">+ Add Badge</button>
            </div>
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
              {formData.achievements?.map((achievement, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-slate-100 space-y-2 relative group/ach">
                  <button type="button" onClick={() => handleRemoveAchievement(idx)} className="absolute top-2 right-2 text-rose-300 hover:text-rose-500 opacity-0 group-hover/ach:opacity-100 transition-opacity"><Trash2 size={12} /></button>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="flex flex-col gap-1 col-span-1">
                      <label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">Icon</label>
                      <input type="text" value={achievement.icon} onChange={(e) => handleAchievementChange(idx, "icon", e.target.value)} placeholder="🚀" className="h-8 px-2 rounded-lg border border-slate-100 text-[10px] text-center" />
                    </div>
                    <div className="flex flex-col gap-1 col-span-3">
                      <label className="text-[7px] font-black text-slate-400 uppercase tracking-widest ml-1">Badge Title</label>
                      <input type="text" value={achievement.title} onChange={(e) => handleAchievementChange(idx, "title", e.target.value)} placeholder="Module Master" className="h-8 px-2 rounded-lg border border-slate-100 text-[10px] font-medium" />
                    </div>
                  </div>
                </div>
              ))}
              {formData.achievements?.length === 0 && (
                <div className="py-8 text-center border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center gap-2">
                  <Award size={20} className="text-slate-200" />
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">No badges yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Administrative Secret Notes */}
          <div className="bg-slate-50/50 rounded-[28px] p-6 border border-slate-100 flex flex-col gap-5 min-w-0 overflow-hidden lg:col-span-1">
            <div className="flex items-center gap-3 text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest shrink-0">
              <FileText size={16} className="text-amber-500" /> Administrative Notes
            </div>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Private internal notes regarding behavior, strengths, or special requirements..."
              className="w-full h-full min-h-[150px] p-4 rounded-xl border border-slate-200 bg-white font-medium text-[#1E293B] text-xs focus:ring-4 focus:ring-amber-50 focus:border-amber-200 outline-none transition-all resize-none overflow-x-hidden break-words"
            />
          </div>
        </div>

        {/* Submit Command */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-center md:justify-end">
          <button disabled={loading} type="submit" className="group relative bg-[#6C35DE] text-white w-full md:w-auto px-12 h-16 rounded-[24px] hover:bg-[#5D2EBE] transition-all shadow-2xl shadow-[#6C35DE]/30 disabled:opacity-70 flex items-center justify-center gap-4">
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            {loading ? <Clock className="animate-spin w-5 h-5" /> : <><span className="text-sm font-black uppercase tracking-[0.2em]">{initialData ? "Synchronize Student" : "Complete Enrollment"}</span><User size={20} className="group-hover:scale-110 transition-transform" /></>}
          </button>
        </div>
      </form>
    </div>
  );
}
