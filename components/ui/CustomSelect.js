"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({ options, value, onChange, placeholder = "Select an option", label, icon: Icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt === value || opt.value === value);
  const displayValue = selectedOption ? (typeof selectedOption === "string" ? selectedOption : selectedOption.label) : placeholder;

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label className="block text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-2 ml-1">
          {label}
        </label>
      )}
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-14 px-5 bg-white/50 border ${
          isOpen ? "border-[#00E5FF] ring-4 ring-[#00E5FF]/5" : "border-slate-200"
        } rounded-2xl text-left text-sm md:text-base font-bold ${
          selectedOption ? "text-slate-700" : "text-slate-400"
        } transition-all duration-300 flex items-center justify-between group cursor-pointer hover:border-slate-300 backdrop-blur-sm`}
      >
        <div className="flex items-center gap-3 w-full overflow-hidden">
          {Icon && <Icon size={18} className={`shrink-0 ${isOpen ? "text-[#00E5FF]" : "text-slate-400"} transition-colors duration-300`} />}
          <span className="flex-1 text-sm md:text-base">{displayValue}</span>
        </div>
        <ChevronDown 
          size={18} 
          className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#00E5FF]" : ""}`} 
        />
      </button>

      {/* Options Menu */}
      {isOpen && (
        <div className="absolute z-[100] left-0 right-0 mt-3 py-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 animate-in fade-in zoom-in-95 duration-300 origin-top overflow-hidden">
          <div className="max-h-[240px] overflow-y-auto custom-scrollbar">
            {options.map((option, idx) => {
              const optValue = typeof option === "string" ? option : option.value;
              const optLabel = typeof option === "string" ? option : option.label;
              const isSelected = value === optValue;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onChange(optValue);
                    setIsOpen(false);
                  }}
                  className={`w-full px-5 py-3 text-left text-sm md:text-base flex items-center justify-between transition-all duration-200 ${
                    isSelected 
                      ? "bg-[#6C35DE]/5 text-[#6C35DE] font-bold" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className="flex-1 py-1 leading-tight">{optLabel}</span>
                  {isSelected && <Check size={18} className="text-[#6C35DE] shrink-0 ml-4" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom styles for scrollbar if needed */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #CBD5E1;
        }
      `}</style>
    </div>
  );
}
