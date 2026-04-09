"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  GraduationCap, 
  Calendar, 
  User, 
  Award, 
  Activity, 
  Heart, 
  Printer, 
  ChevronRight,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function ReportCardForm() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [report, setReport] = useState(null);
  const [showPrintable, setShowPrintable] = useState(false);

  const [scores, setScores] = useState({
    codingConcept: "",
    codingApplication: "",
    character: "",
    month: months[new Date().getMonth()],
  });

  const [autoNote, setAutoNote] = useState("");

  // Fetch all active students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("/api/students");
        const data = await res.json();
        setStudents(data);
      } catch (error) {
        console.error("Failed to fetch students:", error);
      }
    };
    fetchStudents();
  }, []);

  // Auto-calculation logic for feedback note
  useEffect(() => {
    const { codingConcept, codingApplication, character } = scores;
    const avg = (Number(codingConcept) + Number(codingApplication) + Number(character)) / 3;

    if (!codingConcept || !codingApplication || !character) {
        setAutoNote("");
        return;
    }

    if (avg > 90) setAutoNote("Very Good");
    else if (avg > 75) setAutoNote("Good");
    else setAutoNote("Needs Improvement");
  }, [scores]);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    
    setReport({
      student: selectedStudent,
      ...scores,
      feedback: autoNote,
      date: new Date().toLocaleDateString()
    });
    setShowPrintable(true);
  };

  return (
    <div className="max-w-6xl mx-auto w-full space-y-12">
      {/* Input Form Section - Hidden in Print */}
      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-[2.5rem] p-8 border border-white/60 print:hidden transition-all">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 rounded-2xl bg-playcode-purple/10 flex items-center justify-center text-playcode-purple">
            <Award size={28} />
          </div>
          <div className="text-left">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight uppercase italic">Report Generator</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Academic Performance Analytics</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student & Month Selection */}
            <div className="space-y-6 text-left">
              <div className="flex flex-col gap-2">
                <CustomSelect
                  label="Select Student"
                  icon={User}
                  placeholder="Select Student..."
                  options={students.map((s) => ({ label: `${s.name} (${s.batchNumber})`, value: s._id }))}
                  value={selectedStudent?._id || ""}
                  onChange={(val) => setSelectedStudent(students.find(s => s._id === val))}
                />
              </div>

              <div className="flex flex-col gap-2">
                <CustomSelect
                  label="Evaluation Month"
                  icon={Calendar}
                  options={months}
                  value={scores.month}
                  onChange={(val) => setScores({ ...scores, month: val })}
                />
              </div>
            </div>

            {/* Assessment Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1">
                  <Activity size={10} className="text-playcode-cyan" /> Coding Concept
                </label>
                <input
                  type="text"
                  placeholder="0-100"
                  value={scores.codingConcept}
                  onChange={(e) => setScores({ ...scores, codingConcept: e.target.value })}
                  className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none font-bold text-center"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1">
                  <TrendingUp size={10} className="text-playcode-purple" /> Application
                </label>
                <input
                  type="text"
                  placeholder="0-100"
                  value={scores.codingApplication}
                  onChange={(e) => setScores({ ...scores, codingApplication: e.target.value })}
                  className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none font-bold text-center"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-1">
                  <Heart size={10} className="text-rose-500" /> Character
                </label>
                <input
                  type="text"
                  placeholder="0-100"
                  value={scores.character}
                  onChange={(e) => setScores({ ...scores, character: e.target.value })}
                  className="w-full h-14 px-5 rounded-2xl border border-slate-200 outline-none font-bold text-center"
                />
              </div>
            </div>
          </div>

          {/* Auto-Note Section */}
          {autoNote && (
            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-2xl animate-in slide-in-from-left-4 duration-500">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-emerald-800 uppercase tracking-tight">Auto-Generated Performance Insight:</p>
                    <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20">{autoNote}</span>
                </div>
                <p className="text-xs text-emerald-600 font-bold mt-2 italic">Teacher's Note: Based on the scores, the student is performing at an "{autoNote}" level for {scores.month}.</p>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={!selectedStudent || !autoNote}
              className="bg-playcode-purple text-white w-full md:w-auto min-w-[320px] h-18 rounded-[1.5rem] hover:bg-playcode-purple/90 transition-all font-black text-[11px] uppercase tracking-[0.25em] shadow-2xl shadow-playcode-purple/20 active:scale-95 flex items-center justify-center gap-4 disabled:opacity-50 group"
            >
              Generate Printable Report
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </div>

      {/* Printable Report Card Template */}
      {showPrintable && report && (
        <div id="printable-report" className="bg-white text-slate-800 p-12 md:p-20 shadow-2xl rounded-none md:rounded-[3rem] border border-slate-100 animate-in zoom-in-95 duration-700 relative overflow-hidden">
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    body * { visibility: hidden; }
                    #printable-report, #printable-report * { visibility: visible; }
                    #printable-report {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        padding: 0 !important;
                        margin: 0 !important;
                        box-shadow: none !important;
                        border: none !important;
                    }
                    .print-hide { display: none !important; }
                }
            `}} />

            {/* Print Header Action */}
            <div className="absolute top-8 right-8 print-hide">
                <button 
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-playcode-purple transition-all active:scale-95 shadow-xl shadow-black/10"
                >
                    <Printer size={16} /> Print Report Card
                </button>
            </div>

            {/* Formal Report Layout */}
            <div className="space-y-16">
                {/* Header */}
                <div className="flex justify-between items-start border-b-2 border-slate-900 pb-10">
                    <div className="space-y-4">
                        <div className="relative w-48 h-12">
                            <Image src="/logo.webp" alt="PlayCode Academy" fill className="object-contain object-left" />
                        </div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                            <p>Global Standard Coding Education</p>
                            <p>Academic Assessment Report</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">Report Card</h1>
                        <p className="text-playcode-purple font-black uppercase tracking-[0.4em] text-xs mt-2">{report.month} 2026</p>
                    </div>
                </div>

                {/* Student Details */}
                <div className="grid grid-cols-2 gap-10">
                    <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                           <GraduationCap size={14} className="text-playcode-purple" /> Student Credentials
                        </p>
                        <h3 className="text-3xl font-black text-slate-800 tracking-tight uppercase italic">{report.student.name}</h3>
                        <div className="mt-4 space-y-1 text-xs font-bold text-slate-500">
                            <p>Batch ID: {report.student.batchNumber}</p>
                            <p>Status: Active Student</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end justify-center text-right space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assessment Date</p>
                        <p className="text-sm font-black text-slate-800">{report.date}</p>
                        <div className="pt-4">
                            <div className="bg-slate-900 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] italic shadow-lg shadow-black/10">
                                Official Record
                            </div>
                        </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-8">
                    {[
                        { label: 'Coding Concept', value: report.codingConcept, color: 'text-playcode-cyan' },
                        { label: 'Application', value: report.codingApplication, color: 'text-playcode-purple' },
                        { label: 'Character', value: report.character, color: 'text-rose-500' }
                    ].map((metric, i) => (
                        <div key={i} className="text-center p-8 border-2 border-slate-100 rounded-[2.5rem] relative group hover:border-slate-900 transition-all">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{metric.label}</p>
                            <div className={`text-5xl font-black ${metric.color} tracking-tighter`}>{metric.value}</div>
                        </div>
                    ))}
                </div>

                {/* Qualitative Feedback */}
                <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Award size={14} className="text-emerald-500" /> Qualitative Feedback & Remarks
                    </p>
                    <div className="p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Award size={120} className="rotate-12" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-xs font-black uppercase tracking-[0.4em] text-playcode-cyan mb-2 italic">Performance Rating</p>
                            <h4 className="text-4xl font-black text-white uppercase tracking-tight italic">{report.feedback}</h4>
                            <p className="mt-6 text-sm font-bold text-slate-400 max-w-xl italic leading-relaxed">
                                The student has demonstrated consistent engagement. This assessment reflects the weighted average of cognitive ability, practical application of coding logic, and intra-personal character growth.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Signature Footer */}
                <div className="pt-16 flex justify-between items-end border-t border-slate-100">
                    <div className="space-y-4">
                        <div className="h-[1px] w-48 bg-slate-300" />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Head of Academic Affairs</p>
                    </div>
                    <div className="text-right space-y-4">
                        <div className="h-[1px] w-48 bg-slate-300 ml-auto" />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Course Instructor Signature</p>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="text-center text-[8px] font-bold text-slate-300 uppercase tracking-[0.5em] italic">
                    PlayCode Academy • Official Performance Document • Authenticated Electronic Generation
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
