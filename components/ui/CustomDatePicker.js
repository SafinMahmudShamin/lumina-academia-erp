"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export default function CustomDatePicker({ label, value, onChange, placeholder = "Select date" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value ? new Date(value) : new Date());
  const containerRef = useRef(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    // Format as YYYY-MM-DD
    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const dd = String(selectedDate.getDate()).padStart(2, '0');
    const formattedDate = `${yyyy}-${mm}-${dd}`;
    onChange(formattedDate);
    setIsOpen(false);
  };

  const isSelected = (day) => {
    if (!value) return false;
    const d = new Date(value);
    return d.getDate() === day && d.getMonth() === viewDate.getMonth() && d.getFullYear() === viewDate.getFullYear();
  };

  const isToday = (day) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === viewDate.getMonth() && today.getFullYear() === viewDate.getFullYear();
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const renderDays = () => {
    const totalDays = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const startDay = firstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
    const days = [];

    // Empty slots for previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-9 w-9" />);
    }

    // Actual days
    for (let day = 1; day <= totalDays; day++) {
      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateClick(day)}
          className={`h-9 w-9 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200
            ${isSelected(day) 
              ? "bg-[#6C35DE] text-white shadow-md shadow-[#6C35DE]/20 scale-105" 
              : isToday(day)
                ? "bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20"
                : "text-[#1E293B] hover:bg-[#F1F5F9] hover:text-[#6C35DE]"
            }
          `}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="relative" ref={containerRef}>
      {label && (
        <label className="block text-xs md:text-sm font-semibold text-[#1E293B] mb-2">
          {label}
        </label>
      )}
      
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-11 md:h-12 px-4 flex items-center justify-between bg-white border rounded-xl text-sm md:text-base transition-all duration-300 outline-none
          ${isOpen ? "border-[#00E5FF] ring-2 ring-[#00E5FF]/10 shadow-sm" : "border-[#E2E8F0] hover:border-slate-300"}
          ${value ? "text-[#1E293B] font-medium" : "text-[#94A3B8]"}
        `}
      >
        <span>{value ? new Date(value).toLocaleDateString('en-GB') : placeholder}</span>
        <CalendarIcon size={18} className={`${isOpen ? "text-[#00E5FF]" : "text-[#94A3B8]"} transition-colors`} />
      </button>

      {/* Calendar Popup */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-[310px] bg-white border border-[#E2E8F0]/80 rounded-2xl shadow-2xl shadow-black/10 z-[100] p-4 animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1">
              <span className="font-bold text-[#1E293B]">{months[viewDate.getMonth()]}</span>
              <span className="text-[#64748B] font-medium">{viewDate.getFullYear()}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 hover:bg-[#F1F5F9] rounded-lg text-[#64748B] transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 hover:bg-[#F1F5F9] rounded-lg text-[#64748B] transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
              <div key={day} className="h-9 w-9 flex items-center justify-center text-[11px] font-black uppercase tracking-widest text-[#94A3B8]">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {renderDays()}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                const today = new Date();
                const yyyy = today.getFullYear();
                const mm = String(today.getMonth() + 1).padStart(2, '0');
                const dd = String(today.getDate()).padStart(2, '0');
                const formattedDate = `${yyyy}-${mm}-${dd}`;
                onChange(formattedDate);
                setIsOpen(false);
              }}
              className="text-xs font-bold text-[#6C35DE] hover:underline"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                onChange("");
                setIsOpen(false);
              }}
              className="text-xs font-bold text-[#EF4444] hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
