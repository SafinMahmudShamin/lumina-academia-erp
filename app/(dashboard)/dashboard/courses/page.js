"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  BookOpen, 
  Filter, 
  X, 
  Library,
  Layers,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import CourseTable from "@/components/courses/CourseTable";
import AddCourseModal from "@/components/courses/AddCourseModal";
import CustomSelect from "@/components/ui/CustomSelect";
import ConfirmationModal from "@/components/ui/ConfirmationModal";

export default function CourseLibraryPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCourse, setEditCourse] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, course: null });
  const [isDeleting, setIsDeleting] = useState(false);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [bracketFilter, setBracketFilter] = useState("All Brackets");

  const fetchCourses = useCallback(async () => {
    try {
      const res = await fetch('/api/courses');
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Failed to fetch courses", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBracket = bracketFilter === "All Brackets" || course.ageBracket === bracketFilter;
      return matchesSearch && matchesBracket;
    });
  }, [courses, searchTerm, bracketFilter]);

  const handleDelete = async () => {
    if (!deleteModal.course) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/courses/${deleteModal.course._id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchCourses();
        setDeleteModal({ isOpen: false, course: null });
      }
    } catch (err) {
      console.error("Deletion failed", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const stats = [
    { label: "Total Courses", value: courses.length, icon: Library, color: "from-[#6C35DE] to-[#8B5CF6]" },
    { label: "Active", value: courses.filter(c => c.status === 'Active').length, icon: CheckCircle2, color: "from-emerald-500 to-teal-400" },
    { label: "Kids Level", value: courses.filter(c => c.ageBracket === 'Kids').length, icon: Layers, color: "from-blue-500 to-cyan-400" },
    { label: "Junior Level", value: courses.filter(c => c.ageBracket === 'Junior').length, icon: Layers, color: "from-amber-500 to-orange-400" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-[#6C35DE]">
              <BookOpen size={16} />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#1E293B] tracking-tight">Academic Library</h1>
          </div>
          <p className="text-[#64748B] text-sm md:text-base font-medium pl-11 italic uppercase tracking-widest text-[10px]">Manage your fixed academy curriculum</p>
        </div>
        <button
          onClick={() => {
            setEditCourse(null);
            setIsModalOpen(true);
          }}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#6C35DE] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#5D2EBE] transition-all shadow-xl shadow-[#6C35DE]/20 hover:shadow-2xl hover:shadow-[#6C35DE]/30 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add New Course
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 md:p-6 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 hover:shadow-md transition-all duration-300 relative group overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-[0.03] rounded-bl-[100px] transition-transform duration-500 group-hover:scale-110`} />
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg shadow-black/10`}>
              <stat.icon size={20} className="text-white" />
            </div>
            <p className="text-[#1E293B] text-2xl font-black">{loading ? "..." : stat.value}</p>
            <p className="text-[#64748B] text-[10px] font-black uppercase tracking-wider mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white/50 backdrop-blur-sm p-4 rounded-3xl border border-[#E2E8F0]/50 flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8] group-focus-within:text-[#6C35DE] transition-colors" />
          <input 
            type="text"
            placeholder="Search within Course Library..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-white border border-[#E2E8F0] rounded-2xl text-[#1E293B] focus:outline-none focus:ring-4 focus:ring-[#6C35DE]/5 focus:border-[#6C35DE] transition-all placeholder:text-[#94A3B8] font-medium text-sm"
          />
        </div>
        <div className="w-full lg:w-48">
          <CustomSelect 
            options={["All Brackets", "Junior", "Kids", "Teens", "Adults"]}
            value={bracketFilter}
            onChange={setBracketFilter}
            placeholder="Filter Bracket"
          />
        </div>
      </div>

      {/* Table */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Library size={14} className="text-[#64748B]" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#64748B]">Official Curriculum Database</h3>
        </div>
        <CourseTable 
          courses={filteredCourses} 
          loading={loading}
          onEdit={(course) => {
            setEditCourse(course);
            setIsModalOpen(true);
          }}
          onDelete={(course) => setDeleteModal({ isOpen: true, course })}
        />
      </div>

      {/* Modals */}
      <AddCourseModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditCourse(null);
        }}
        onSuccess={fetchCourses}
        editCourse={editCourse}
      />

      <ConfirmationModal 
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, course: null })}
        onConfirm={handleDelete}
        title="Retire Course?"
        message={`This will permanently remove "${deleteModal.course?.name}" from the library. Students currently enrolled in this course will not be affected, but you won't be able to select it for new enrollments.`}
        confirmLabel={isDeleting ? "Removing..." : "Yes, Retire Course"}
        type="danger"
      />
    </div>
  );
}
