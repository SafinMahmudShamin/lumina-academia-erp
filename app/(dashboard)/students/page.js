"use client";

import React, { useState, useEffect } from "react";
import { Plus, Search, Filter, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import StudentTable from "@/components/profiles/StudentTable";
import AddStudentModal from "@/components/profiles/AddStudentModal";

export default function StudentsPage() {
  const router = useRouter();
  const { data: session, status: authStatus } = useSession();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [batchFilter, setBatchFilter] = useState("All Batches");
  const [courseFilter, setCourseFilter] = useState("All Courses");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (authStatus === "authenticated" && session?.user?.role === "Student") {
      router.push("/student-dashboard");
    }
  }, [authStatus, session, router]);

  const handleEdit = (student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.role !== "Student") {
      fetchData();
    }
  }, [session]);

  // Extract unique batches and courses for filters
  const uniqueBatches = Array.from(new Set(students.map(s => s.batchNumber))).sort();
  const uniqueCourses = Array.from(new Set(students.map(s => s.assignedCourse))).sort();

  // Real-time filtering logic
  const filteredStudents = React.useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.phone?.includes(searchQuery);
      const matchesStatus = statusFilter === "All" || student.status === statusFilter;
      const matchesBatch = batchFilter === "All Batches" || student.batchNumber === batchFilter;
      const matchesCourse = courseFilter === "All Courses" || (student.assignedCourse || "General") === courseFilter;
      
      return matchesSearch && matchesStatus && matchesBatch && matchesCourse;
    });
  }, [students, searchQuery, statusFilter, batchFilter, courseFilter]);

  if (authStatus === "loading" || session?.user?.role === "Student") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-[#6C35DE]/20 border-t-[#6C35DE] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header - SaaS Dashboard Design-3 Style */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Students</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base font-medium">Manage and track student progress</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-8 py-2.5 md:py-3 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20 text-sm md:text-base"
          >
            Add Student
          </button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-4 md:p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 md:h-12 pl-10 md:pl-12 pr-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm md:text-base text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00E5FF] focus:border-transparent transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2">
            {/* Quick Status Filters */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {["All", "Active", "Paused", "Dropout"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    statusFilter === status 
                      ? "bg-[#6C35DE] text-white" 
                      : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Advanced Filters Button */}
            <div className="relative">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`p-3 border rounded-xl transition-all ${
                  isFilterOpen || batchFilter !== "All Batches" || courseFilter !== "All Courses"
                    ? "bg-[#6C35DE]/10 border-[#6C35DE] text-[#6C35DE]" 
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"
                }`}
              >
                <Filter size={18} />
              </button>

              {isFilterOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsFilterOpen(false)} />
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-4 z-20">
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-2 px-1">Batches</p>
                        <div className="flex flex-wrap gap-1">
                          {["All Batches", ...uniqueBatches].map((batch) => (
                            <button
                              key={batch}
                              onClick={() => {
                                setBatchFilter(batch);
                                setIsFilterOpen(false);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                batchFilter === batch 
                                  ? "bg-[#6C35DE] text-white" 
                                  : "text-[#64748B] hover:bg-[#F8FAFC]"
                              }`}
                            >
                              {batch}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-2 px-1">Courses</p>
                        <div className="flex flex-wrap gap-1">
                          {["All Courses", ...uniqueCourses].map((course) => (
                            <button
                              key={course}
                              onClick={() => {
                                setCourseFilter(course || "General");
                                setIsFilterOpen(false);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                courseFilter === (course || "General")
                                  ? "bg-[#6C35DE] text-white" 
                                  : "text-[#64748B] hover:bg-[#F8FAFC]"
                              }`}
                            >
                              {course || "General"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Student Database List */}
        <StudentTable 
          students={filteredStudents} 
          loading={loading} 
          onUpdate={fetchData} 
          onEdit={handleEdit}
        />
      </div>

      {/* Popup Enrollment Modal */}
      <AddStudentModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSuccess={fetchData}
        initialData={editingStudent}
      />
    </div>
  );
}
