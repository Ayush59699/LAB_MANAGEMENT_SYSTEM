# Smart Lab Utilization & Slot Management System — VIT SJT 119
# Full-Stack Implementation Prompt

## Project Overview
Build a full-stack Lab Slot Booking System for VIT's SJT 119 (Programming Languages Lab, 70 systems).
Stack: React (Vite) frontend + Node.js/Express backend + MongoDB (Mongoose).

---

## HARDCODED TIMETABLE DATA (do NOT fetch from DB — embed in frontend constants)

The lab runs on VIT's standard slot system. Slot codes map to fixed time windows:

### Lab Hour Timings (use these exact ranges):
| Slot Label | Start  | End    |
|------------|--------|--------|
| L1/L2      | 08:00  | 09:40  |
| L3/L4      | 09:50  | 11:30  |
| L5/L6      | 11:40  | 13:20  |
| L7/L8      | 08:00  | 09:40  |
| L9/L10     | 09:50  | 11:30  |
| L11/L12    | 11:40  | 13:20  |
| L13/L14    | 08:00  | 09:40  |
| L15/L16    | 09:50  | 11:30  |
| L17/L18    | 11:40  | 13:20  |
| L19/L20    | 08:00  | 09:40  |
| L21/L22    | 09:50  | 11:30  |
| L23/L24    | 11:40  | 13:20  |
| L25/L26    | 08:00  | 09:40  |
| L27/L28    | 09:50  | 11:30  |
| L29/L30    | 11:40  | 13:20  |
| L31/L32    | 14:00  | 15:40  |
| L33/L34    | 15:50  | 17:30  | (note: display as 3:50–5:30)
| L35/L36    | 17:40  | 19:20  | (display as 5:40–7:20)
| L37/L38    | 14:00  | 15:40  |
| L39/L40    | 15:50  | 17:30  |
| L41/L42    | 17:40  | 19:20  |
| L43/L44    | 14:00  | 15:40  |
| L45/L46    | 15:50  | 17:30  |
| L47/L48    | 17:40  | 19:20  |
| L49/L50    | 14:00  | 15:40  |
| L51/L52    | 15:50  | 17:30  |
| L53/L54    | 17:40  | 19:20  |
| L55/L56    | 14:00  | 15:40  |
| L57/L58    | 15:50  | 17:30  |
| L59/L60    | 17:40  | 19:20  |

### Weekly Schedule — SJT 119 (WINTER SEMESTER 2025–2026)
Hardcode this as a constant array. Each cell is either OCCUPIED (class) or FREE (bookable).

MONDAY:
  L1+L2   → FREE
  L3+L4   → OCCUPIED | "Agile Dev Process & DevOps Lab" | Faculty: BALA GANESH N (SCORE) | Capacity: 70
  L5+L6   → OCCUPIED | "Time Series Analysis & Forecasting Lab" | Faculty: JITENDRA KUMAR (SAS) | Capacity: 63
  L31+L32 → OCCUPIED | "Web Programming" | Faculty: PORKODI S (SCORE) | Capacity: 65, Chris A Smith, Priyanka J
  L33+L34 → OCCUPIED | "Machine Learning Lab" | Faculty: MALASERENE I (SCORE) | Capacity: 68, Chitra MG, Sakthi GunaLS
  L35+L36 → FREE

TUESDAY:
  L7+L8   → FREE
  L9+L10  → OCCUPIED | "Data Structures & Algorithms Lab" | Faculty: NAMBI S (SCORE) | Capacity: 22, Lokesh S
  L11+L12 → OCCUPIED | "Data Analytics Lab" | Faculty: ANU ROOPA DEVI S (SCOPE) | Capacity: 10
  L37+L38 → OCCUPIED | "Structured & Object-Oriented Programming" | Faculty: THILAGAVATHI M (SCORE) | Capacity: 21, Nishanthi S
  L39+L40 → OCCUPIED | "Web Programming" | Faculty: KRITHIKA L.B (SCORE) | Capacity: 70, Gunasekaran V, Vignesh Kumar S
  L41+L42 → FREE

WEDNESDAY:
  L13+L14 → OCCUPIED | "Data Analytics Lab" | Faculty: ANU ROOPA DEVI S (SCOPE) | Capacity: 10
  L15+L16 → OCCUPIED | "Python for Data Science" | Faculty: KISHORERAJA P C (SCORE) | Capacity: 51, Shareena Basheer, Krishnaiahgari Joseph
  L17+L18 → FREE
  L43+L44 → OCCUPIED | "Structured & Object-Oriented Programming" | Faculty: THILAGAVATHI M (SCORE) | Capacity: 21, Nishanthi S
  L45+L46 → FREE
  L47+L48 → OCCUPIED | "Web Programming" | Faculty: JAGANNATHAN J (SCORE) | Capacity: 70, Kala Nandhini S, Rohan Mathew S

THURSDAY:
  L19+L20 → OCCUPIED | "Agile Dev Process & DevOps Lab" | Faculty: RAMALINGAM M (SCORE) | Capacity: 67
  L21+L22 → OCCUPIED | "Technical English Communication" | Faculty: ANKITA SUNDRIYAL (SSL) | Capacity: 70
  L23+L24 → OCCUPIED | "Big Data Analytics & Visualization Lab" | Faculty: ASHOK KUMAR RAI (SCOPE) | Capacity: 63
  L49+L50 → OCCUPIED | "Web Programming" | Faculty: KRITHIKA L.B (SCORE) | Capacity: 70, Gunasekaran V, Vignesh Kumar S
  L51+L52 → OCCUPIED | "Web Programming" | Faculty: PORKODI S (SCORE) | Capacity: 65, Chris A Smith, Priyanka J
  L53+L54 → OCCUPIED | "Multivariable Calculus & Differential Equations" | Faculty: CHANDRASEKAR A (SAS) | Capacity: 55

FRIDAY:
  L25+L26 → FREE
  L27+L28 → FREE
  L29+L30 → FREE
  L55+L56 → FREE
  L57+L58 → OCCUPIED | "Web Programming" | Faculty: JAGANNATHAN J (SCORE) | Capacity: 70, Kala Nandhini S, Rohan Mathew S
  L59+L60 → FREE

SATURDAY: ALL FREE (entire day bookable)
SUNDAY:   ALL FREE (entire day bookable)

---

## DATABASE SCHEMA (MongoDB / Mongoose)

### Collection: users
{
  _id: ObjectId,
  name: String,
  vitId: String (unique, e.g. "24MCA0163"),
  email: String (unique),
  password: String (bcrypt hashed),
  role: String (enum: "student" | "teacher" | "admin"),
  department: String,
  status: String (enum: "active" | "inactive"),
  createdAt: Date
}

### Collection: labs
{
  _id: ObjectId,
  labCode: String ("SJT119"),
  labName: String ("Programming Languages Lab"),
  block: String ("SJT"),
  floor: Number (1),
  totalSystems: Number (70),
  labType: String ("Programming"),
  availabilityStatus: String (enum: "active" | "maintenance")
}

### Collection: time_slots
{
  _id: ObjectId,
  labId: ObjectId (ref: labs),
  createdBy: ObjectId (ref: users, teacherId),
  slotCode: String (e.g. "L1+L2"),
  slotLabel: String (e.g. "MON L1+L2 08:00–09:40"),
  dayOfWeek: String (enum: "Monday"..."Sunday"),
  startTime: String ("08:00"),
  endTime: String ("09:40"),
  slotType: String (enum: "class" | "practice"),
  courseTitle: String (null if practice/free),
  maxCapacity: Number (70),
  bookedCount: Number (default: 0),
  status: String (enum: "open" | "full" | "cancelled"),
  weekDate: Date (the specific calendar date for this slot instance),
  isHardcoded: Boolean (true = occupied class, false = free/bookable)
}

### Collection: bookings
{
  _id: ObjectId,
  slotId: ObjectId (ref: time_slots),
  studentId: ObjectId (ref: users),
  bookingTime: Date,
  bookingStatus: String (enum: "pending" | "confirmed" | "cancelled"),
  approvedBy: ObjectId (ref: users, admin/teacher, nullable),
  approvedAt: Date (nullable),
  notes: String (optional, student's reason for booking)
}

### Collection: lab_utilization_logs
{
  _id: ObjectId,
  labId: ObjectId,
  slotId: ObjectId,
  date: Date,
  totalCapacity: Number,
  usedSeats: Number,
  utilizationPercentage: Number
}

---

## BACKEND ROUTES (Node.js + Express)

### Auth
POST   /api/auth/register      — Register student/teacher (admin creates teachers)
POST   /api/auth/login         — Login → return JWT
GET    /api/auth/me            — Get current user (JWT required)
PUT    /api/auth/profile       — Update name, email, department (student self-update)
PUT    /api/auth/password      — Change password

### Slots
GET    /api/slots              — Get weekly timetable (all slots, populated with bookedCount)
GET    /api/slots/:id          — Get single slot details
POST   /api/slots/seed         — (Admin only) Seed hardcoded timetable into DB for a given week date
GET    /api/slots/free         — Get all bookable (non-hardcoded, open) slots for current week

### Bookings
POST   /api/bookings           — Student: submit booking request for a slot (status: pending)
GET    /api/bookings/my        — Student: get all own bookings (with slot details)
DELETE /api/bookings/:id       — Student: cancel own booking (if status=pending or confirmed)
GET    /api/bookings/all       — Admin/Teacher: get all bookings (filterable by status, date)
PUT    /api/bookings/:id/approve  — Admin: approve a pending booking (status → confirmed)
PUT    /api/bookings/:id/reject   — Admin: reject a booking (status → cancelled)

### Labs
GET    /api/labs               — Get all labs
PUT    /api/labs/:id           — Admin: update lab info

### Reports (optional)
GET    /api/reports/utilization   — Admin: utilization stats

---

## FRONTEND PAGES & COMPONENTS

### 1. Login Page (/)
- VIT-styled login form: VIT ID + Password
- Role auto-detected from DB after login
- JWT stored in localStorage
- Redirect: students → /student/dashboard, admin/teacher → /admin/dashboard

### 2. Student Dashboard (/student/dashboard)
Show the WEEKLY TIMETABLE as a grid (like the lab utilization sheet image):
- Columns: Time slots (L1+L2 | L3+L4 | L5+L6 | L31+L32 | L33+L34 | L35+L36)
- Rows: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
- Cells:
  - OCCUPIED cells: Show course name + faculty name (grey/blue background, NOT clickable for booking)
  - FREE cells: Show "FREE" in green + remaining seats (e.g. "FREE — 68 seats left"), CLICKABLE
  - FULL cells: Show "FULL" in red (booked count = 70), NOT clickable
- Clicking a FREE cell → open BookingModal (see below)
- Header bar: show student name, VIT ID, notification bell (pending/confirmed bookings count)

### BookingModal Component
- Shows: Day, Time, Lab name
- Input: optional "reason/notes" textarea
- Submit button → POST /api/bookings → show success toast
- If already booked this slot → show "You have already booked this slot"

### 3. My Bookings (/student/bookings)
Table of all bookings with columns: Slot | Day | Time | Status (badge: pending/confirmed/cancelled) | Action
- Status badge colors: pending=amber, confirmed=green, cancelled=red
- Cancel button (only for pending/confirmed future bookings)
- Sort by date, filterable by status

### 4. Profile (/student/profile)
Editable fields: Name, Email, Department
Read-only: VIT ID, Role
Change password section (old password + new password)

### 5. Admin Dashboard (/admin/dashboard)
Tabs: "Pending Approvals" | "All Bookings" | "Timetable View" | "Lab Management"

**Pending Approvals tab:**
- Cards for each pending booking: Student name, VIT ID, Slot details, Notes
- Approve button (green) + Reject button (red)
- Real-time count badge on tab

**All Bookings tab:**
- Filterable table: by date, status, slot
- Export to CSV button

**Timetable View tab:**
- Same grid as student dashboard but read-only, shows all bookings count per slot
- Click slot → see list of all students booked for it

**Lab Management tab:**
- Lab info card (editable: status active/maintenance)
- Seed week button: generates time_slot documents for next week

### 6. Teacher View (/teacher/dashboard)
- Same as admin but without approve/reject powers
- Can view all booked students for their own class slots
- Can view free slot utilization

---

## UI/UX REQUIREMENTS

### Timetable Grid Design
- Mimic the physical lab utilization sheet aesthetic but modernized
- Use a CSS Grid: days as rows, time periods as columns
- Cell colors:
  - Occupied: #EBF0FF (blue-tinted) with dark text showing course name
  - Free + seats available: #E8F5E9 (green-tinted), cursor pointer, hover darken
  - Free + FULL (0 seats): #FFEBEE (red-tinted), cursor not-allowed
  - Free + almost full (<10 seats): #FFF8E1 (amber warning)
- Each cell shows:
  - Slot code (top, small: "L1+L2")
  - Course title or "FREE"
  - Faculty or seats remaining
- Mobile responsive: horizontal scroll on small screens

### General UI
- Sidebar navigation (collapsible on mobile)
- Top navbar: logo "SJT 119 Lab Booking", user avatar, logout
- Toast notifications for all actions
- Loading skeletons on timetable grid

---

## BUSINESS LOGIC & VALIDATION

1. A student cannot book a slot that is OCCUPIED (isHardcoded=true)
2. A student cannot book the same slot twice (check existing confirmed/pending booking)
3. bookedCount increments ONLY when admin approves (not on student submission)
4. When bookedCount reaches maxCapacity, slot.status → "full"
5. If student cancels a confirmed booking, bookedCount decrements by 1, slot status re-opens if it was "full"
6. Admin can only approve up to maxCapacity bookings per slot
7. Saturday and Sunday have no hardcoded classes — all slots are free by default
8. Time slot seed for Sat/Sun: generate L1+L2 through L59+L60 as free slots for those days

---

## TECH SETUP

### Backend folder structure:
/server
  /models         — User.js, Lab.js, TimeSlot.js, Booking.js, UtilizationLog.js
  /routes         — auth.js, slots.js, bookings.js, labs.js
  /controllers    — authController.js, slotController.js, bookingController.js
  /middleware     — auth.js (JWT verify), roles.js (role check)
  /utils          — seedTimetable.js (hardcoded data seeder)
  server.js       — Express app entry
  .env            — MONGO_URI, JWT_SECRET, PORT

### Frontend folder structure:
/client/src
  /pages          — Login, StudentDashboard, MyBookings, Profile, AdminDashboard
  /components     — TimetableGrid, TimetableCell, BookingModal, Sidebar, Navbar, StatusBadge
  /context        — AuthContext, BookingContext, SlotContext
  /hooks          — useAuth, useBookings, useSlots
  /constants      — timetable.js (hardcoded schedule), slotTimings.js
  /api            — axios instance + all API call functions
  AppRoutes.jsx   — with ProtectedRoute and PermissionRoute

### Dependencies:
Backend: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv
Frontend: react, react-router-dom, axios, react-hot-toast (notifications)

---

## SEED DATA

Create a seeder script that:
1. Creates 1 Lab document for SJT 119
2. Creates 3 user accounts: 1 admin, 1 teacher, 1 sample student
3. Seeds the current week's time_slots from the hardcoded timetable constant (Mon–Fri with OCCUPIED/FREE data, Sat–Sun all FREE)

---

## PRIORITY ORDER

Build in this order:
1. MongoDB models + Express server setup
2. Auth (register/login/JWT)
3. Slot seeder + GET /api/slots
4. Student timetable grid UI (hardcoded display first, then API-driven)
5. Booking submit flow (student) + approval flow (admin)
6. My Bookings page
7. Admin dashboard (approvals tab first)
8. Profile edit
9. Lab management + reports (last)
      