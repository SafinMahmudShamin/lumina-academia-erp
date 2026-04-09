# Lumina Academia ERP 🏫
### The High-Performance AI-Driven Education Management & CRM System

Lumina Academia is an executive-grade ERP and CRM solution designed for modern educational institutions. It streamlines lead management, student progression, automated financial operations, and human resources into a single, cohesive high-density platform.

---

## 🚀 Technology Stack
- **Frontend:** Next.js (React), Tailwind CSS (High-Performance UI/UX)
- **Backend:** Node.js (Express), Next.js API Routes
- **Database:** MongoDB (Dynamic Schema for Student/Lead Data)
- **File Storage:** AWS S3 / Firebase Cloud Storage (PDF Invoices & Reports)
- **Security:** NextAuth (RBAC), Encrypted Environment Management

---

## 💎 Core Architecture & RBAC
The system features a robust **Role-Based Access Control (RBAC)** system with four distinct levels of authority:
- **Super Admin:** Global control, financial audits, branch management, and system-wide settings.
- **Admin:** Targeted module access (Leads, Academic Schedule, Payroll).
- **Teacher:** Personal dashboard, batch scheduling, attendance logs, and student performance tracking.
- **Office/Marketing Staff:** Lead entry, follow-up management, and conversion reporting.

---

## 🛠 Complete Module Roadmap (31+ Modules)

### 1. Lead Management & CRM Pipeline
Automated lead capture with detailed fields (DOB, Parent info, WhatsApp). Features an **Auto-Age Bracket Calculation** to categorize students into Junior (5-7), Kids (8-12), Teens (13-18), or Adult (19+) brackets automatically.

### 2. Student & Teacher Profile Hub
Dedicated profile pages for every student and teacher. Includes academic history, portfolio sections (links to student projects), payment logs, and teacher performance ratings.

### 3. Smart Class & Demo Management
Handles both Online (Zoom) and Offline (Room Capacity) modes. Includes strict time validation for attendance and an **Extra Class Request** system for administrative approval.

### 4. Automated Billing & Invoicing 📄
Generates professional PDF invoices automatically every month. Supports **Dynamic Pricing** and **Scholarship/Discount Adjustments**. Single-click WhatsApp/Email delivery to parents.

### 5. HR & Payroll Intelligence
Calculates teacher fees dynamically based on batch size, class mode (Online/Offline), and trial sessions. Generates monthly salary sheets and automated employment contracts.

### 6. Executive Financial Dashboard
Real-time revenue tracking, expense management, and Net Profit/Loss visualizations designed for Super Admins.

### 7. Parent & Student Portal
A dedicated area for parents to view today's lesson logs, class recordings (YouTube links), attendance records, and download report cards.

### 8. Syllabus & Curriculum Tracking
Ensures course progression by tracking lesson logs against a predefined curriculum for every level (Junior, Kids, Teens).

### 9. Automated Alerts (WhatsApp/Push)
Smart reminders for demo classes, overdue payments, and follow-up tasks for marketing staff.

### 10. Makeup Class & Leave Management
Administrators can assign missing students to other batches as "Makeup" sessions, which appear temporarily on teacher dashboards.

### 11. Advanced Conversion Analytics
Track Lead ROI and Funnel Conversion Rates (Lead -> Demo -> Paid). Rank teachers by their conversion performance.

### 12. Feedback & Rating System
Post-demo parent evaluations (1-5 Stars) visible only to Super Admins to ensure high-quality teaching.

### 13. Certificate Management (Pearson/STEM.org)
Automated generation of digital certificates upon course completion, using Pearson or STEM.org certified formats.

### 14. Support & Ticketing System
Track customer service requests, technical issues, or billing inquiries with assigned resolution logs.

### 15. Centralized Communication Hub
Internal "Notes" system for each student/lead profile to maintain continuity when staff changes occur.

### 16. Referral & Loyalty Program
Automated discount triggers for parents who refer new students via unique referral codes.

### 17. EdTech Resource Library
A centralized hub for slides, PDFs, Scratch/Python code snippets, and curriculum assets accessible to teachers and students.

### 18. Retention & Dropout Management
Track student status (Active, Paused, Dropout) with detailed reason-tracking for remarketing campaigns.

### 19. System Audit Logs
Full accountability tracking: who logged in, who deleted a lead, who approved a payment, and when.

### 20. Marketing Broadcast Module
Bulk WhatsApp and Email campaigns filtered by student bracket or lead status.

### 21. Assessment & Quiz Engine
Automated MCQ or coding tests with instant result generation and report card integration.

### 22. Applicant Tracking System (ATS)
End-to-end recruitment management for new teachers and staff.

### 23. Global Payment Integration
Seamless Stripe & PayPal integration for international students (NRB), handling multi-currency conversions.

### 24. Inventory & Asset Management
Track physical assets like laptops, furniture, or Robotics Kits sent to students.

### 25. Academic Progression & Auto-Promotion
Systematic promotion of students from one level to the next (e.g., Intermediate 2 to Advanced) based on final assessments.

### 26. Dynamic Grading Criteria
Custom grading fields (Coding Concept, Application, Character) used for automated PDF report generation.

### 27. Staff Hourly Tracker
Punch-in/out system for hourly-paid office and marketing staff.

### 28. Official WhatsApp Cloud API
Direct integration with the official WhatsApp API for reliable notification delivery.

### 29. QR-Verified Certification
Certificates include a unique QR code for instant authenticity verification on the institution's website.

### 30. Line-Item Invoicing
Detailed billing separating admission fees, monthly tuition, and material costs.

### 31. Compliance & Penalty Tracker
Automated tracking of probation periods and early-contract-termination penalties.

### 32. Data Export & Cloud Backup
One-click export of financial reports and student databases to CSV/Excel.

---

## 🛠 Installation & Setup

```bash
# Clone the repository
git clone https://github.com/SafinMahmudShamin/lumina-academia-erp.git

# Install dependencies
npm install

# Setup environment variables (.env.local)
# DATABASE_URL=mongodb+srv://...
# NEXTAUTH_SECRET=...

# Run the development server
npm run dev
```

---
© 2026 Lumina Academia. High-Performance Executive Grade Software.
