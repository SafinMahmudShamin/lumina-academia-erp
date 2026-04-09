"use client";

import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  Search,
  User,
  BookOpen,
  Users,
  Clock,
  ArrowRight
} from "lucide-react";
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import CustomSelect from "../../../components/ui/CustomSelect";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const HOURS = Array.from({ length: 15 }, (_, i) => i + 8); // 8 AM to 10 PM

export default function SchedulePage() {
  const { data: session } = useSession();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const res = await fetch('/api/schedule');
        const data = await res.json();
        
        // Handle Error Objects (Phase 24 Fix)
        if (data.error) {
           console.warn("Schedule sync deferred:", data.error);
           setEvents([]);
           return;
        }

        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          // Silent fallback instead of aggressive console.error
          setEvents([]);
        }
      } catch (error) {
        console.warn("Schedule access issue:", error.message);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  const timeToMinutes = (time) => {
    if (!time) return 0;
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const filteredEvents = (Array.isArray(events) ? events : []).filter(event => {
    const matchesFilter = filterType === 'All' || event.type === filterType;
    const matchesSearch = (event.batchNumber?.toLowerCase() || "").includes(searchTerm.toLowerCase()) || 
                          (event.course?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
                          (event.teacher?.toLowerCase() || "").includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getEventStyle = (event) => {
    const startMins = timeToMinutes(event.start);
    const endMins = timeToMinutes(event.end);
    const dayIndex = DAYS.indexOf(event.day);
    
    // Grid row calculation (from 8 AM)
    const rowStart = ((startMins - 8 * 60) / 30) + 2; // +1 for header, +1 for 1-indexing
    const rowSpan = (endMins - startMins) / 30;
    
    return {
      gridRow: `${Math.floor(rowStart)} / span ${Math.ceil(rowSpan)}`,
      gridColumn: `${dayIndex + 2}`, // +1 for time column, +1 for 1-indexing
    };
  };

  const getTypeColor = (type) => {
    switch (type) {
      case '1-to-1': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Demo': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">Weekly Schedule</h1>
          <p className="text-[#64748B] mt-1 text-sm md:text-base tracking-normal uppercase-none italic-none font-medium">Academy Operations & Batch Management</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative group/search flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within/search:text-[#6C35DE] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search batches, courses..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-[300px] h-12 pl-12 pr-4 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] transition-all shadow-sm shadow-black/5 font-semibold"
            />
          </div>
          
          <div className="w-[180px]">
            <CustomSelect
              icon={Filter}
              options={[
                { label: "All Types", value: "All" },
                { label: "Group Session", value: "Group" },
                { label: "1-to-1 Session", value: "1-to-1" },
                { label: "Demo Batch", value: "Demo" }
              ]}
              value={filterType}
              onChange={(val) => setFilterType(val)}
            />
          </div>
        </div>
      </div>

      {/* Modern Grid Calendar */}
      <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-700">
        <div className="overflow-x-auto custom-scrollbar">
          <div className="min-w-[1200px] grid grid-cols-[100px_repeat(7,1fr)] grid-rows-[60px_repeat(28,40px)] relative bg-white">
            {/* Header: Days */}
            <div className="bg-[#F8FAFC] sticky top-0 z-20 border-b border-[#E2E8F0]" />
            {DAYS.map((day, i) => (
              <div key={day} className="bg-[#F8FAFC] sticky top-0 z-20 border-l border-[#E2E8F0] border-b flex items-center justify-center py-4 px-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">{day}</span>
              </div>
            ))}

            {/* Rows: Time Markers */}
            {HOURS.map((hour, i) => (
              <React.Fragment key={hour}>
                <div 
                  className="row-start-2 border-b border-[#F1F5F9] flex items-start justify-center pr-4 pt-2 bg-[#F8FAFC]/50"
                  style={{ gridRowStart: i * 2 + 2, gridRowEnd: 'span 2' }}
                >
                  <span className="text-[10px] font-bold text-[#94A3B8] uppercase">
                    {hour === 12 ? "12 PM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                  </span>
                </div>
                {/* Horizontal lines for all columns */}
                {DAYS.map((_, d) => (
                  <div 
                    key={`${hour}-${d}`} 
                    className="border-b border-[#F1F5F9] border-l border-[#F1F5F9] relative"
                    style={{ gridRowStart: i * 2 + 2, gridRowEnd: 'span 2', gridColumnStart: d + 2 }}
                  />
                ))}
              </React.Fragment>
            ))}

            {/* Event Cards */}
            {loading ? (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                 <div className="flex flex-col items-center gap-4">
                   <div className="w-10 h-10 border-[4px] border-[#6C35DE]/10 border-t-[#6C35DE] rounded-full animate-spin" />
                   <p className="text-[10px] font-bold text-[#6C35DE] uppercase tracking-[0.2em] animate-pulse">Syncing Schedule...</p>
                 </div>
              </div>
            ) : filteredEvents.map((event) => (
              <div 
                key={event.id} 
                className={`mx-1.5 my-1.5 rounded-2xl border p-3 flex flex-col justify-between transition-all hover:scale-[1.02] hover:shadow-xl group/card cursor-pointer shadow-sm relative overflow-hidden ${getTypeColor(event.type)}`}
                style={getEventStyle(event)}
              >
                {/* Visual Accent */}
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover/card:opacity-10 transition-opacity">
                   <CalendarIcon size={80} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-80 truncate">{event.course}</span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md border ${getTypeColor(event.type)} border-current opacity-70`}>{event.type}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1E293B] leading-tight group-hover/card:text-[#6C35DE] transition-colors truncate">#{event.batchNumber}</h4>
                  <div className="flex items-center gap-1.5 mt-2 opacity-80">
                     <User size={12} className="shrink-0" />
                     <span className="text-[10px] font-bold truncate">{event.teacher}</span>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-3 pt-2 border-t border-current/10">
                   <div className="flex items-center gap-1">
                      <Users size={12} />
                      <span className="text-[10px] font-bold">{event.studentCount}</span>
                   </div>
                   <div className="flex items-center gap-1 text-[9px] font-bold opacity-60 bg-white/40 px-2 py-0.5 rounded-full">
                      <Clock size={10} />
                      <span>{event.start} - {event.end}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-[10px] font-bold text-[#64748B] uppercase tracking-[0.2em] bg-white p-6 rounded-2xl border border-[#E2E8F0] self-start shadow-sm shadow-black/5">
         <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#6C35DE]" /> Group</span>
         <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500" /> 1-to-1</span>
         <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500" /> Demo</span>
      </div>
    </div>
  );
}
