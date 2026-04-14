# Project Report: Smart Lab Utilization & Slot Management System for VIT

**Course Code:** PAMCA506  
**Course Name:** Full Stack Web Development  
**SLOT:** D1 + TD1  
**Course Faculty:** Vijayarani A  
**School:** School of Computer Science Engineering and Information Systems (SCSE)

---

## 1. Team Members
| Name | Reg No. |
| :--- | :--- |
| Shivam Tomar | 25MCA0124 |
| Ayush Singh | 25MCA0152 |
| Jacob Victor | 24MCA0163 |
| Vishal R | 24MCA0017 |

---

## 2. Project Abstract
Laboratories are critical resources at VIT, yet their utilization is often inefficient due to manual scheduling and lack of real-time visibility. The **Smart Lab Utilization & Slot Management System** (LMS) is a centralized full-stack solution designed specifically for VIT’s SJT 119 laboratory (Programming Languages Lab). 

The system digitizes the physical lab utilization sheets into a dynamic web interface. It allows students to book individual practice slots based on real-time seat availability (70-system capacity), while administrators manage a hardcoded master timetable for official classes. Developed using the **MERN Stack** (MongoDB, Express, React, Node.js), the application implements robust role-based access control (RBAC), secure JWT authentication, and a modern "Vanilla CSS" dashboard designed to reflect VIT’s premium academic environment.

---

## 3. Problem Statement
Manual lab allocation leads to inefficient utilization, slot clashes, lack of transparency in availability, and increased administrative overhead. Without a centralized system, students cannot easily identify when systems are free for practice, and faculty face challenges in tracking occupancy in real-time.

---

## 4. Database Design
The database utilizes a document-oriented NoSQL approach via **MongoDB** to support flexible schemas and rapid data retrieval. Relationships are established through Mongoose `ObjectId` references.

### Core Collections:
1.  **Users**: Stores user profiles with roles (`student`, `teacher`, `admin`), VIT IDs, and hashed credentials.
2.  **Labs**: Metadata for SJT 119, including block info and total system capacity (70).
3.  **Time Slots**: The primary scheduling engine. Maps VIT’s standard L1-L60 slots to specific days and statuses (`Occupied` vs. `Free`).
4.  **Bookings**: Tracks student reservation requests, time of booking, and approval status (`pending`, `confirmed`, `rejected`).
5.  **Lab Utilization Logs**: Optional module for historical reporting on lab occupancy rates.

---

## 5. Modules and Descriptions

### Module 1: User Management Module
Handles registration, role assignment, and profile management.
- **Functionalities**: Add/manage student and teacher profiles, JWT authentication, and role-based redirects.
- **Tech Stack**: React Forms, Node.js Auth Middleware, bcryptjs.

### Module 2: Lab Management Module
Maintains physical lab details and status.
- **Functionalities**: Update lab capacity, toggle maintenance mode, and link time slots to specific rooms (e.g., SJT 119).
- **Tech Stack**: Mongoose Lab Schema, Admin Dashboard components.

### Module 3: Slot Scheduling Module
The engine that drives the master timetable.
- **Functionalities**: Seed hardcoded weekly slots from university constants, differentiate between "Occupied" (Classes) and "Free" (Practice).
- **Tech Stack**: Seeding utilities, Express Slots API.

### Module 4: Slot Booking Module
Enables students to interact with "FREE" slots.
- **Functionalities**: Real-time seat availability check, submission of booking requests, and cancellation logic.
- **Tech Stack**: React context for booking state, Booking Mongoose model.

### Module 5: Dashboard & Navigation Module
The central hub for all user interactions.
- **Functionalities**: Grid-based timetable visualization, role-specific sidebar menus, and responsive "Modern Blue" aesthetics using Vanilla CSS.
- **Tech Stack**: React Router, CSS Grid.

### Module 6: Database & Backend Integration Module
Bridges the frontend with server-side logic.
- **Functionalities**: REST API development, CRUD operations for bookings/slots, and system-wide validation.
- **Tech Stack**: Express.js, Mongoose, Axios.

### Module 7: Reporting & Utilization Analysis Module
Provides analytical insights for faculty.
- **Functionalities**: Real-time seat tracking per slot, approval workflow for admins, and occupancy summaries.
- **Tech Stack**: Aggregation pipelines in MongoDB.

---

## 6. Technical Architecture Summary
- **Frontend**: React.js (Vite) + Vanilla CSS.
- **Backend**: Express.js + Node.js.
- **Database**: MongoDB (Local/Atlas).
- **Authentication**: JSON Web Tokens (JWT) for secure session management.
- **Capacity Control**: Logic-driven system to prevent bookings beyond the 70-system limit.
