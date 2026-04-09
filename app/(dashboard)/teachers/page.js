"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, Eye, Plus, Search } from "lucide-react";
import TeacherTable from "@/components/profiles/TeacherTable";
import AddTeacherModal from "@/components/profiles/AddTeacherModal";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TeachersPage() {
  const router = useRouter();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/teachers");
      const data = await res.json();
      setTeachers(data);
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTeacher(null);
  };

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (t.specialization && t.specialization.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Teachers</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base">Manage teaching staff and assignments</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={() => {
              setSelectedTeacher(null);
              setIsModalOpen(true);
            }}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20 text-sm md:text-base"
          >
            <Plus size={20} />
            Add Teacher
          </button>
        </div>
      </div>

      <div className="relative group max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B] group-focus-within:text-[#6C35DE] transition-colors" />
        <input
          type="text"
          placeholder="Search teachers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-12 pl-12 pr-4 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] transition-all shadow-sm shadow-black/5"
        />
      </div>

      <TeacherTable 
        teachers={filteredTeachers} 
        loading={loading} 
        onEdit={handleEdit}
        onDeleteSuccess={fetchData}
      />

      <AddTeacherModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSuccess={fetchData}
        initialData={selectedTeacher}
        teacherId={selectedTeacher?._id || selectedTeacher?.id}
      />
    </div>
  );
}
