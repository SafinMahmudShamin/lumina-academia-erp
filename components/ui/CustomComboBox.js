"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Edit3 } from "lucide-react";

export default function CustomComboBox({ options, value, onChange, placeholder = "Select or type...", label }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value || "");
  const containerRef = useRef(null);

  useEffect(() => {
    setSearchTerm(value || "");
  }, [value]);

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

  const filteredOptions = options.filter(opt => {
    const label = typeof opt === "string" ? opt : opt.label;
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleInputChange = (e) => {
    const newVal = e.target.value;
    setSearchTerm(newVal);
    onChange(newVal);
    setIsOpen(true);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label className="block text-xs md:text-sm font-bold text-[#475569] mb-2 pl-1">
          {label}
        </label>
      )}
      
      <div className="relative group">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className={`w-full h-11 md:h-12 px-3 md:px-4 bg-white border ${
            isOpen ? "border-[#6C35DE] ring-4 ring-[#6C35DE]/5" : "border-[#E2E8F0]"
          } rounded-xl text-sm md:text-base text-[#1E293B] placeholder:text-[#94A3B8] transition-all duration-200 outline-none pr-10`}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
            {!isOpen && <Edit3 size={14} className="text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />}
            <ChevronDown 
              size={18} 
              className={`text-[#64748B] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#6C35DE]" : ""}`} 
            />
        </div>
      </div>

      {/* Options Menu */}
      {isOpen && (
        <div className="absolute z-[100] left-0 right-0 mt-2 py-2 bg-white border border-[#E2E8F0] rounded-xl shadow-xl shadow-black/5 animate-in fade-in zoom-in-95 duration-200 origin-top overflow-hidden">
          <div className="max-h-[240px] overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, idx) => {
                const optValue = typeof option === "string" ? option : option.value;
                const optLabel = typeof option === "string" ? option : option.label;
                const isSelected = value === optValue;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      onChange(optValue);
                      setSearchTerm(optLabel);
                      setIsOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm md:text-base flex items-center justify-between transition-colors ${
                      isSelected 
                        ? "bg-[#6C35DE]/5 text-[#6C35DE] font-semibold" 
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#1E293B]"
                    }`}
                  >
                    <span className="truncate">{optLabel}</span>
                    {isSelected && <Check size={16} className="text-[#6C35DE] shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest italic">
                Press enter to use custom value
              </div>
            )}
          </div>
        </div>
      )}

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
