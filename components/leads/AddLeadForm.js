import { useState, useCallback } from "react";
import { X, Loader2, CheckCircle, Calendar, Wand2, ClipboardPaste, RotateCcw, MessageSquare } from "lucide-react";
import CustomSelect from "../ui/CustomSelect";
import CustomDatePicker from "../ui/CustomDatePicker";
import CustomComboBox from "../ui/CustomComboBox";

export default function AddLeadForm({ onSuccess, onCancel }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [magicText, setMagicText] = useState("");
  const [showMagicPaste, setShowMagicPaste] = useState(true);
  const [isWhatsApp, setIsWhatsApp] = useState({ p1: false, p2: false });
  
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    email: "",
    phone: "",
    phone2: "",
    dob: "",
    school: "",
    grade: "",
    address: "",
    source: "Facebook",
    status: "New",
    nextContactDate: "",
    notes: "",
  });

  const parseWhatsAppData = useCallback((text) => {
    if (!text.trim()) return;

    const patterns = {
      parentName: [/1:?\s*Parent'?s?\s*Name:\s*(.*)/i, /Parent'?s?\s*Name:\s*(.*)/i],
      studentName: [/2:?\s*Student'?s?\s*name:\s*(.*)/i, /Student'?s?\s*name:\s*(.*)/i],
      dob: [/3:?\s*Student'?s?\s*Date\s*of\s*Birth:\s*(.*)/i, /Date\s*of\s*Birth:\s*(.*)/i],
      address: [/4:?\s*Full\s*Address:\s*(.*)/i, /Full\s*Address:\s*(.*)/i],
      phone: [
        /5:?\s*WhatsApp\s*number:\s*(.*)/i, 
        /WhatsApp\s*number:\s*(.*)/i,
        /5:?\s*Phone\s*number:\s*(.*)/i,
        /Phone\s*number:\s*(.*)/i,
        /5:?\s*Mobile:\s*(.*)/i,
        /Mobile:\s*(.*)/i,
        /Contact\s*number:\s*(.*)/i,
        /Contact:\s*(.*)/i
      ],
      email: [/6:?\s*E-mail:\s*(.*)/i, /E-mail:\s*(.*)/i],
      grade: [/7:?\s*Grade\s*\/\s*Class:\s*(.*)/i, /Grade\s*\/\s*Class:\s*(.*)/i],
      school: [
        /8:?\s*School\/\s*Collage\s*(?:Name)?:\s*(.*)/i, 
        /School\/\s*Collage\s*(?:Name)?:\s*(.*)/i,
        /School\s*Name:\s*(.*)/i,
        /College\s*Name:\s*(.*)/i
      ],
    };

    const newData = { ...formData };

    Object.keys(patterns).forEach(key => {
      for (const regex of patterns[key]) {
        const match = text.match(regex);
        if (match && match[1]) {
          let value = match[1].trim();
          
          // Handle Date conversion if it's DOB
          if (key === 'dob') {
            const dateParts = value.match(/(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})/);
            if (dateParts) {
              const [_, day, month, year] = dateParts;
              value = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
            }
          }
          
          if (key === 'phone') {
            const formatBDPhone = (num) => {
              if (!num) return "";
              let clean = num.replace(/[^0-9]/g, '');
              // If it's a standard BD mobile (01...) and 11 digits, prepend +88
              if (clean.length === 11 && clean.startsWith('01')) {
                return `+88${clean}`;
              }
              return num;
            };

            const isWA = regex.source.toLowerCase().includes('whatsapp');
            if (value.includes('/')) {
              const [p1, p2] = value.split('/').map(v => v.trim());
              newData.phone = formatBDPhone(p1);
              newData.phone2 = formatBDPhone(p2 || "");
              setIsWhatsApp({ p1: isWA, p2: isWA });
              break;
            } else if (value.includes(',')) {
              const [p1, p2] = value.split(',').map(v => v.trim());
              newData.phone = formatBDPhone(p1);
              newData.phone2 = formatBDPhone(p2 || "");
              setIsWhatsApp({ p1: isWA, p2: isWA });
              break;
            }
            value = formatBDPhone(value);
            setIsWhatsApp(prev => ({ ...prev, p1: isWA }));
          }
          
          if (key === 'email') {
            const fixEmail = (email) => {
              if (!email) return "";
              let fixed = email.toLowerCase().replace(/\s+/g, '');
              // Fix common gmail/provider typos and missing .com
              fixed = fixed.replace(/@gmai(l)?$/, '@gmail.com');
              if (fixed.includes('@') && !fixed.split('@')[1].includes('.')) {
                fixed = fixed + ".com";
              }
              return fixed;
            };
            value = fixEmail(value);
          }

          newData[key] = value;
          break;
        }
      }
    });

    setFormData(newData);
    setMagicText(""); // Clear after parse
    setShowMagicPaste(false); // Hide after success
  }, [formData]);

  const handleClipboardPaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setMagicText(text);
        parseWhatsAppData(text);
      }
    } catch (err) {
      console.error("Failed to read clipboard:", err);
    }
  };

  const handleMagicPaste = (e) => {
    const val = e.target.value;
    setMagicText(val);
    if (val.includes("1:") || val.includes("Parent's Name")) {
      parseWhatsAppData(val);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const resData = await res.json();

      if (res.ok) {
        setSuccess(true);
        if (onSuccess) onSuccess(resData.lead);
      } else {
        alert(resData.error || "Submission failed");
      }
    } catch (err) {
      console.error("Submission failed:", err);
      alert("Something went wrong during submission.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full h-11 md:h-12 px-3 md:px-4 bg-white border border-[#E2E8F0] rounded-xl text-sm md:text-base text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00E5FF] focus:border-transparent transition-all";
  const labelClasses = "block text-xs md:text-sm font-semibold text-[#1E293B] mb-2";

  if (success) {
    return (
      <div className="p-12 text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Lead Added!</h2>
        <p className="text-[#64748B] font-medium mb-8">The student enquiry has been successfully recorded.</p>
        <button 
          onClick={onCancel}
          className="px-10 py-3.5 bg-[#6C35DE] text-white font-bold rounded-2xl hover:bg-[#5D2EBE] transition-all shadow-xl shadow-[#6C35DE]/20 cursor-pointer active:scale-95"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header matching reference */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-[#E2E8F0]/50 px-4 md:px-8 py-4 md:py-6 flex items-center justify-between z-[20]">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-[#1E293B]">Add New Lead</h2>
          <p className="text-[#64748B] text-xs md:text-sm mt-1">Fill in the details to add a new student lead</p>
        </div>
        <button
          onClick={onCancel}
          className="w-9 h-9 md:w-10 md:h-10 rounded-full hover:bg-[#F1F5F9] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-[#64748B]" />
        </button>
      </div>

      <div className="p-4 md:px-8 md:pt-8 md:pb-0">
        {/* Magic Paste Section */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50/50 rounded-2xl p-4 border border-indigo-100/50 shadow-sm">
          <div className="flex items-center justify-between mb-3">
             <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#6C35DE]">
                  <Wand2 className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1E293B] text-sm">WhatsApp Magic Parser</h3>
                  <p className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider">Automated data extraction</p>
                </div>
             </div>
             <button 
              type="button"
              onClick={() => setShowMagicPaste(!showMagicPaste)}
              className="text-xs font-bold text-[#6C35DE] hover:underline"
             >
               {showMagicPaste ? "Hide Parser" : "Show Parser"}
             </button>
          </div>

          {showMagicPaste && (
            <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
            <div className="relative group">
                  <textarea 
                    placeholder="Paste the parent's WhatsApp message here to auto-fill the form..."
                    className="w-full h-24 p-3 bg-white border border-indigo-200/50 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all outline-none resize-none placeholder:text-slate-400 overflow-x-hidden"
                    value={magicText}
                    onChange={handleMagicPaste}
                  />
                  <button 
                    type="button"
                    onClick={handleClipboardPaste}
                    title="Paste from clipboard"
                    className="absolute top-2 right-2 p-1.5 bg-white border border-indigo-100 rounded-lg shadow-sm hover:bg-indigo-50 hover:border-indigo-200 transition-all text-[#6C35DE] opacity-0 group-hover:opacity-100 z-10"
                  >
                    <ClipboardPaste className="w-4 h-4" />
                  </button>
               </div>
               <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest leading-none">Smart Detection Active</span>
                  </div>
                  {magicText && (
                    <button 
                      type="button"
                      onClick={() => setMagicText("")}
                      className="flex items-center gap-1 text-[9px] font-black text-rose-500 uppercase tracking-widest hover:text-rose-600 transition-colors"
                    >
                      <RotateCcw size={10} />
                      Clear
                    </button>
                  )}
               </div>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 md:p-8 space-y-4 md:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div>
            <label className={labelClasses}>Student Name <span className="text-[#EF4444]">*</span></label>
            <input
              type="text"
              required
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              className={inputClasses}
              placeholder="Full Name"
            />
          </div>

          <div>
            <label className={labelClasses}>Parent Name <span className="text-[#EF4444]">*</span></label>
            <input
              type="text"
              required
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              className={inputClasses}
              placeholder="Name"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2 ml-1">
              <label className="text-xs font-bold text-slate-500">Phone 1 <span className="text-[#EF4444]">*</span></label>
              {isWhatsApp.p1 && (
                <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter animate-in fade-in zoom-in duration-300">
                  <MessageSquare className="w-2.5 h-2.5 fill-emerald-600/10" />
                  WhatsApp
                </div>
              )}
            </div>
            <div className="relative">
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`${inputClasses} ${isWhatsApp.p1 ? 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500/5' : ''}`}
                placeholder="Primary number"
              />
            </div>
          </div>

          <div>
             <div className="flex items-center justify-between mb-2 ml-1">
              <label className="text-xs font-bold text-slate-500">Phone 2</label>
              {isWhatsApp.p2 && (
                <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter animate-in fade-in zoom-in duration-300">
                  <MessageSquare className="w-2.5 h-2.5 fill-emerald-600/10" />
                  WhatsApp
                </div>
              )}
            </div>
            <input
              type="tel"
              value={formData.phone2}
              onChange={(e) => setFormData({ ...formData, phone2: e.target.value })}
              className={`${inputClasses} ${isWhatsApp.p2 ? 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500/5' : ''}`}
              placeholder="Secondary number"
            />
          </div>

          <div>
            <label className={labelClasses}>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClasses}
              placeholder="parent@email.com"
            />
          </div>

          <div>
            <CustomDatePicker
              label="Date of Birth"
              value={formData.dob}
              onChange={(val) => setFormData({ ...formData, dob: val })}
              placeholder="DD-MM-YY"
            />
          </div>

          <div>
            <CustomComboBox
              label="Lead Source"
              options={["Facebook", "Instagram", "WhatsApp", "Website", "Referral", "LinkedIn", "Google Ads", "Walk-in"]}
              value={formData.source}
              onChange={(val) => setFormData({ ...formData, source: val })}
              placeholder="Source"
            />
          </div>

          <div>
            <label className={labelClasses}>School Name</label>
            <input
              type="text"
              value={formData.school}
              onChange={(e) => setFormData({ ...formData, school: e.target.value })}
              className={inputClasses}
              placeholder="Model School"
            />
          </div>

          <div>
            <CustomComboBox
              label="Grade / Class"
              options={[
                "Not Enrolled Yet",
                "Pre-School (Play/Nursery/KG)",
                "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
                "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
                "O Level", "A Level",
                "SSC", "HSC", "Undergraduate", "Graduate"
              ]}
              value={formData.grade}
              onChange={(val) => setFormData({ ...formData, grade: val })}
              placeholder="Class"
            />
          </div>

          <div>
            <CustomSelect
              label="Lead Status"
              options={["New", "Contacted", "Demo Booked"]}
              value={formData.status}
              onChange={(val) => setFormData({ ...formData, status: val })}
              placeholder="Status"
            />
          </div>
          
          <div>
             <CustomDatePicker 
                label="Follow-up Date"
                value={formData.nextContactDate}
                onChange={(val) => setFormData({ ...formData, nextContactDate: val })}
                placeholder="Next contact"
              />
          </div>

        </div>

        <div className="mt-6">
          <label className={labelClasses}>Address</label>
          <textarea
            rows={4}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-3 md:px-4 py-2 md:py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm md:text-base text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-4 focus:ring-[#6C35DE]/5 focus:border-[#6C35DE] transition-all resize-none min-h-[100px] overflow-x-hidden break-words"
            placeholder="Full mailing address..."
          />
        </div>

        <div className="mt-6">
           <div className="flex items-center gap-2 mb-2 ml-1">
              <span className="text-sm font-bold text-[#475569]">Internal Notes</span>
            </div>
            <textarea 
              placeholder="Record any specific requirements or conversation highlights here..."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-[#6C35DE]/5 focus:border-[#6C35DE] outline-none transition-all text-sm font-medium min-h-[100px] resize-none overflow-x-hidden"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 pt-2 md:pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:flex-1 h-11 md:h-12 bg-[#F1F5F9] text-[#64748B] rounded-xl font-semibold hover:bg-[#E2E8F0] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:flex-1 h-11 md:h-12 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20 hover:shadow-md hover:shadow-[#6C35DE]/30 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : "Add Lead"}
          </button>
        </div>
      </form>
    </div>
  );
}

