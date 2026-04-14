# Project Analysis: Smart Lab Utilization & Slot Management System (LMS)

The **LMS** (Lab Management System) is a full-stack MERN application designed for **VIT's SJT 119 laboratory** (Programming Languages Lab). It manages lab slot bookings, differentiates between fixed classes and bookable practice hours, and tracks system utilization.

## 1. Project Purpose
The primary goal is to provide a digitized solution for managing the 70 systems in SJT 119. It solves the problem of manual slot tracking by:
- Hardcoding the official university class timetable.
- Allowing students to book "FREE" slots for individual practice.
- Providing an approval workflow for administrators to manage lab capacity.

## 2. Core Components

### A. Backend (Server-side)
Located in `/server`, the backend follows a structured Express/Node architecture:

- **Models (`/models`)**:
    - `User.js`: Defines roles (`student`, `teacher`, `admin`) and manages authentication data.
    - `TimeSlot.js`: The heart of the system. Maps fixed lab hours (L1..L60) to specific days and statuses (Occupied vs. Free).
    - `Booking.js`: Records student requests, tracking their status from `pending` to `confirmed`.
    - `Lab.js`: Metadata about the laboratory (location, capacity).
    - `UtilizationLog.js`: Aggregates usage data for reporting.
- **Routes & Controllers**:
    - `/api/auth`: Handles registration, login, and user profile management.
    - `/api/slots`: Provides the weekly timetable grid data and seeding logic.
    - `/api/bookings`: Manages the lifecycle of a slot reservation.
    - `/api/labs`: Admin management of lab state (e.g., active/maintenance).

### B. Frontend (Client-side)
Located in `/client`, built with React/Vite:

- **State Management**: Uses the **React Context API** (`/context`) for global authentication and booking state, avoiding complex state lifting.
- **Dynamic Timetable Grid**: 
    - Implemented as a CSS grid that mirrors the physical lab utilization sheets.
    - Cells are interactive: "Occupied" cells are read-only, while "Free" cells trigger a booking modal.
- **Role-Based Access Control (RBAC)**: 
    - Uses a custom `AppRoutes` and `ProtectedRoute` flow to redirect users to their specific dashboards (`/student/dashboard`, `/admin/dashboard`, etc.).
- **UI Architecture**:
    - **Vanilla CSS**: Used for all styling to maintain high performance and custom premium aesthetics.
    - **Modular Components**: `TimetableGrid`, `Sidebar`, `Navbar`, and `BookingModal` are reused across views.

## 3. Key Workflows

1. **Seeding**: Admin triggers a seeding script that populates the database with the weekly class schedule (hardcoded constants in the frontend match the DB seed).
2. **Booking**: 
    - Student selects a "FREE" slot → Submits request.
    - Request status set to `pending`.
    - Admin reviews in dashboard → `Approves` (seat count decrements) or `Rejects`.
3. **Real-time Monitoring**: The dashboard displays remaining seats (out of 70) for every bookable slot based on approved bookings.

## 4. Current Implementation Status
Based on the file structure:
- [x] Backend structure and models are implemented.
- [x] Basic Express routes and controllers are in place.
- [x] Frontend routing and context-based auth are setup.
- [/] UI development for the Timetable grid and specialized role dashboards.

> [!NOTE]
> The project uses `axios` as the primary communication bridge between the client and server.
