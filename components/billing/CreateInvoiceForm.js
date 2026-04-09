"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { 
  Search, 
  Calendar, 
  Receipt, 
  Percent, 
  ChevronDown, 
  Check, 
  CreditCard, 
  X,
  Camera,
  CheckCircle2,
  ShieldCheck,
  CreditCard as PaymentIcon
} from "lucide-react";
import CustomSelect from "../ui/CustomSelect";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function CreateInvoiceForm({ onSuccess, flat = false, initialData = null, editMode = false }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(initialData?.studentId || null);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const [formData, setFormData] = useState({
    month: initialData?.month || months[new Date().getMonth()],
    hasAdmissionFee: initialData?.hasAdmissionFee || false,
    discountAmount: initialData?.scholarshipOrDiscount || 0,
    status: initialData?.status || "Unpaid",
    paymentMethod: initialData?.paymentMethod || "Other",
    transactionId: initialData?.transactionId || "",
    receiptUrl: initialData?.receiptUrl || "",
  });

  const [loading, setLoading] = useState(false);

  // Sync initialData if it changes (for modal reuse)
  useEffect(() => {
    if (initialData && editMode) {
      setSelectedStudent(initialData.studentId);
      
      // Standardize incoming data for the form selector
      let method = initialData.paymentMethod || "Other";
      if (method === "bKash Merchant") method = "bKash";
      if (method === "Nagad Merchant") method = "Nagad";
      
      setFormData({
        month: initialData.month,
        hasAdmissionFee: initialData.hasAdmissionFee || false,
        discountAmount: initialData.scholarshipOrDiscount || 0,
        status: initialData.status,
        paymentMethod: method,
        transactionId: initialData.transactionId || "",
        receiptUrl: initialData.receiptUrl || "",
      });
    }
  }, [initialData, editMode]);

  // Fetch active students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("/api/students");
        const data = await res.json();
        setStudents(data);
        setFilteredStudents(data);
      } catch (error) {
        console.error("Failed to fetch students:", error);
      }
    };
    fetchStudents();
  }, []);

  // Filter students as user types
  useEffect(() => {
    const filtered = students.filter((s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStudent) {
      toast.error("Please select a student first.");
      return;
    }

    setLoading(true);
    try {
      const url = editMode ? `/api/invoices/${initialData._id}` : "/api/invoices";
      const method = editMode ? "PATCH" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: selectedStudent._id,
          ...formData,
          scholarshipOrDiscount: Number(formData.discountAmount) || 0,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(editMode ? "Invoice updated successfully!" : "Invoice generated successfully!");
        if (!editMode) {
          setSearchTerm("");
          setSelectedStudent(null);
          setFormData({
            month: months[new Date().getMonth()],
            hasAdmissionFee: false,
            discountAmount: 0,
            status: "Unpaid",
          });
        }
        if (onSuccess) onSuccess();
      } else {
        toast.error(data.error || "Failed to process invoice.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Searchable Student Selector */}
        <div className={`flex flex-col gap-2 relative ${editMode ? 'opacity-70 pointer-events-none' : ''}`}>
          <label className="text-xs font-bold text-[#64748B] uppercase tracking-widest ml-1">
            {editMode ? 'Billed Student (Locked)' : 'Search Student'}
          </label>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6C35DE] transition-colors" size={18} />
            <input
              type="text"
              readOnly={editMode}
              value={selectedStudent ? selectedStudent.name : searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedStudent(null);
                setShowDropdown(true);
              }}
              onFocus={() => !editMode && setShowDropdown(true)}
              placeholder="Type name or batch..."
              className="w-full h-14 pl-12 pr-12 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] bg-white/50 font-semibold text-[#1E293B]"
            />
            {!editMode && (
              selectedStudent ? (
                <button 
                  type="button"
                  onClick={() => {
                    setSelectedStudent(null);
                    setSearchTerm("");
                    setShowDropdown(true);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#6C35DE] transition-colors"
                >
                  <X size={18} />
                </button>
              ) : (
                <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} size={18} />
              )
            )}
          </div>

          {/* Dropdown Results */}
          {showDropdown && filteredStudents.length > 0 && !selectedStudent && !editMode && (
            <div className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 bg-white border border-slate-100 rounded-2xl shadow-2xl max-h-[250px] overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
              {filteredStudents.map((student) => (
                <button
                  key={student._id}
                  type="button"
                  onClick={() => {
                    setSelectedStudent(student);
                    setSearchTerm(student.name);
                    setShowDropdown(false);
                  }}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 group"
                >
                  <div className="text-left">
                    <p className="font-bold text-[#1E293B] group-hover:text-[#6C35DE] transition-colors uppercase tracking-tight">{student.name}</p>
                    <p className="text-[10px] font-bold text-[#64748B] tracking-widest uppercase">Batch: {student.batchNumber} • ৳{student.baseMonthlyFee}/mo</p>
                  </div>
                  <Check size={16} className="text-[#6C35DE] opacity-0 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Billing Month (Locked in Edit Mode) */}
          <CustomSelect
            label="Billing Month"
            icon={Calendar}
            options={months}
            value={formData.month}
            onChange={(val) => !editMode && setFormData({ ...formData, month: val })}
            placeholder="Select Month"
          />

        {/* Scholarship / Discount (Hidden if already Paid) */}
        {formData.status !== "Paid" && (
          <div className="flex flex-col gap-2 animate-in fade-in duration-300">
            <label className="text-xs font-bold text-[#64748B] uppercase tracking-widest ml-1">Scholarship / Discount (TK)</label>
            <div className="relative">
              <Percent className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="number"
                value={formData.discountAmount}
                onChange={(e) => setFormData({ ...formData, discountAmount: e.target.value })}
                placeholder="0"
                className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] bg-white/50 font-semibold text-[#1E293B]"
              />
            </div>
          </div>
        )}

        {/* Payment Status (Visible during edit or if intentionally set to Paid during creation) */}
        {(editMode || formData.status !== "Unpaid") && (
          <CustomSelect
            label="Payment Status"
            icon={ShieldCheck}
            options={["Unpaid", "Paid"]}
            value={formData.status}
            onChange={(val) => setFormData({ ...formData, status: val })}
          />
        )}

        {/* Payment Method Selector */}
        {(editMode || formData.status === "Paid" || formData.status === "Pending") && (
          <CustomSelect
            label="Payment Method"
            icon={PaymentIcon}
            options={[
              { label: "bKash Merchant", value: "bKash" },
              { label: "Nagad Merchant", value: "Nagad" },
              { label: "Bank Transfer", value: "Bank" },
              { label: "Cash Payment", value: "Cash" },
              { label: "Other Reference", value: "Other" }
            ]}
            value={formData.paymentMethod}
            onChange={(val) => setFormData({ ...formData, paymentMethod: val })}
          />
        )}

        {/* Receipt Upload / Proof (Only show if Paid or Pending) */}
        {(formData.status === "Paid" || formData.status === "Pending") && (
          <div className="space-y-6 animate-in slide-in-from-top-2 duration-300 md:col-span-2">
            {/* Transaction ID / Ref */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#64748B] uppercase tracking-widest ml-1">Transaction ID / Reference</label>
              <div className="relative">
                <Receipt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={formData.transactionId}
                  onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                  placeholder="e.g. TR-99887766"
                  className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none transition-all focus:ring-2 focus:ring-[#6C35DE]/20 focus:border-[#6C35DE] bg-white/50 font-semibold text-[#1E293B]"
                />
              </div>
            </div>

            {/* Receipt Upload (File Storage on VPS) */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#64748B] uppercase tracking-widest ml-1">Upload Payment Proof (Photo)</label>
              <div className="flex flex-col gap-3">
                <label className="border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 bg-[#F8FAFC] hover:bg-slate-50 hover:border-[#6C35DE]/30 transition-all cursor-pointer group relative overflow-hidden h-32">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      
                      const uploadData = new FormData();
                      uploadData.append("file", file);
                      
                      const loadingToast = toast.loading("Uploading to VPS storage...");
                      try {
                        const res = await fetch("/api/upload", {
                          method: "POST",
                          body: uploadData
                        });
                        const data = await res.json();
                        if (res.ok) {
                          setFormData({ ...formData, receiptUrl: data.url });
                          toast.success("Saved to local storage!", { id: loadingToast });
                        } else {
                          toast.error(data.error || "Upload failed", { id: loadingToast });
                        }
                      } catch (err) {
                        toast.error("Network error on VPS upload", { id: loadingToast });
                      }
                    }}
                  />
                  
                  {formData.receiptUrl ? (
                    <div className="flex flex-col items-center gap-2">
                      <Image 
                        src={formData.receiptUrl} 
                        alt="Proof" 
                        width={40} 
                        height={40} 
                        className="rounded-lg object-cover shadow-sm border border-white"
                      />
                      <span className="text-[10px] font-bold text-[#10B981] uppercase">Replacement Ready</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#6C35DE] transition-colors shadow-sm">
                        <Camera size={20} />
                      </div>
                      <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest">Click to upload photo</span>
                    </>
                  )}
                </label>
                
                {formData.receiptUrl && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg border border-green-100 w-fit">
                    <CheckCircle2 size={12} className="text-green-600" />
                    <span className="text-[10px] font-bold text-green-700 uppercase">Uploaded: {formData.receiptUrl.split('/').pop()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}


        {/* Admission Fee Checkbox (Disabled in Edit Mode if already processed) */}
        {!editMode && (
          <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-auto">
            <input
              type="checkbox"
              id="admissionFee"
              checked={formData.hasAdmissionFee}
              onChange={(e) => setFormData({ ...formData, hasAdmissionFee: e.target.checked })}
              className="w-6 h-6 rounded-lg accent-[#6C35DE] cursor-pointer shadow-sm"
            />
            <label htmlFor="admissionFee" className="flex flex-col cursor-pointer select-none">
              <span className="text-sm font-bold text-[#1E293B] uppercase tracking-tight">Include Admission Fee</span>
              <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest">+ ৳1,000 to total amount</span>
            </label>
          </div>
        )}

      </div>

      {/* Action Button */}
      <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6 px-1">
        <div className="text-left">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1 italic">
            {editMode ? 'Update Summary' : 'Preview Summary'}
          </p>
          <p className="text-sm font-bold text-slate-600">
            {editMode ? (
              <>Modifying record for <span className="text-playcode-purple">{selectedStudent?.name}</span></>
            ) : (
              <>Invoice will include <span className="text-playcode-purple font-bold">Monthly Tuition</span> 
              {formData.hasAdmissionFee && <span className="text-emerald-500 font-bold"> + Admission Fee</span>}</>
            )}
          </p>
        </div>
        <button
          disabled={loading || !selectedStudent}
          type="submit"
          className="bg-playcode-purple text-white w-full md:w-auto min-w-[250px] h-16 rounded-2xl hover:bg-playcode-purple/90 transition-all font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-playcode-purple/10 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-3"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <Receipt size={16} />
              {editMode ? 'Update Invoice' : 'Generate Invoice'}
            </>
          )}
        </button>
      </div>
    </form>
  );

  if (flat) return formContent;

  return (
    <div className="bg-white shadow-lg rounded-[2rem] p-8 border border-slate-100 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-playcode-purple/10 flex items-center justify-center text-playcode-purple">
          <CreditCard size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight uppercase">
            {editMode ? 'Edit Invoice Dashboard' : 'Generate New Invoice'}
          </h2>
          <p className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.2em]">Dynamic Billing System</p>
        </div>
      </div>
      {formContent}
    </div>
  );
}
