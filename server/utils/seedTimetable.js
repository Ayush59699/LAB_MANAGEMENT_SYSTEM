const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const Lab = require('../models/Lab');
const User = require('../models/User');
const TimeSlot = require('../models/TimeSlot');

dotenv.config();

const hardcodedTimetable = {
    "Monday": [
        { label: "L1+L2", type: "free", start: "08:00", end: "09:40" },
        { label: "L3+L4", type: "occupied", course: "Agile Dev Process & DevOps Lab", capacity: 70, start: "09:50", end: "11:30" },
        { label: "L5+L6", type: "occupied", course: "Time Series Analysis & Forecasting Lab", capacity: 63, start: "11:40", end: "13:20" },
        { label: "L31+L32", type: "occupied", course: "Web Programming", capacity: 65, start: "14:00", end: "15:40" },
        { label: "L33+L34", type: "occupied", course: "Machine Learning Lab", capacity: 68, start: "15:50", end: "17:30" },
        { label: "L35+L36", type: "free", start: "17:40", end: "19:20" },
    ],
    "Tuesday": [
        { label: "L7+L8", type: "free", start: "08:00", end: "09:40" },
        { label: "L9+L10", type: "occupied", course: "Data Structures & Algorithms Lab", capacity: 22, start: "09:50", end: "11:30" },
        { label: "L11+L12", type: "occupied", course: "Data Analytics Lab", capacity: 10, start: "11:40", end: "13:20" },
        { label: "L37+L38", type: "occupied", course: "Structured & Object-Oriented Programming", capacity: 21, start: "14:00", end: "15:40" },
        { label: "L39+L40", type: "occupied", course: "Web Programming", capacity: 70, start: "15:50", end: "17:30" },
        { label: "L41+L42", type: "free", start: "17:40", end: "19:20" },
    ],
    "Wednesday": [
        { label: "L13+L14", type: "occupied", course: "Data Analytics Lab", capacity: 10, start: "08:00", end: "09:40" },
        { label: "L15+L16", type: "occupied", course: "Python for Data Science", capacity: 51, start: "09:50", end: "11:30" },
        { label: "L17+L18", type: "free", start: "11:40", end: "13:20" },
        { label: "L43+L44", type: "occupied", course: "Structured & Object-Oriented Programming", capacity: 21, start: "14:00", end: "15:40" },
        { label: "L45+L46", type: "free", start: "15:50", end: "17:30" },
        { label: "L47+L48", type: "occupied", course: "Web Programming", capacity: 70, start: "17:40", end: "19:20" },
    ],
    "Thursday": [
        { label: "L19+L20", type: "occupied", course: "Agile Dev Process & DevOps Lab", capacity: 67, start: "08:00", end: "09:40" },
        { label: "L21+L22", type: "occupied", course: "Technical English Communication", capacity: 70, start: "09:50", end: "11:30" },
        { label: "L23+L24", type: "occupied", course: "Big Data Analytics & Visualization Lab", capacity: 63, start: "11:40", end: "13:20" },
        { label: "L49+L50", type: "occupied", course: "Web Programming", capacity: 70, start: "14:00", end: "15:40" },
        { label: "L51+L52", type: "occupied", course: "Web Programming", capacity: 65, start: "15:50", end: "17:30" },
        { label: "L53+L54", type: "occupied", course: "Multivariable Calculus & Differential Equations", capacity: 55, start: "17:40", end: "19:20" },
    ],
    "Friday": [
        { label: "L25+L26", type: "free", start: "08:00", end: "09:40" },
        { label: "L27+L28", type: "free", start: "09:50", end: "11:30" },
        { label: "L29+L30", type: "free", start: "11:40", end: "13:20" },
        { label: "L55+L56", type: "free", start: "14:00", end: "15:40" },
        { label: "L57+L58", type: "occupied", course: "Web Programming", capacity: 70, start: "15:50", end: "17:30" },
        { label: "L59+L60", type: "free", start: "17:40", end: "19:20" },
    ]
};

// Map time to slots for Sat/Sun
const defaultTimeSlots = [
    { label: "08:00–09:40", start: "08:00", end: "09:40" },
    { label: "09:50–11:30", start: "09:50", end: "11:30" },
    { label: "11:40–13:20", start: "11:40", end: "13:20" },
    { label: "14:00–15:40", start: "14:00", end: "15:40" },
    { label: "15:50–17:30", start: "15:50", end: "17:30" },
    { label: "17:40–19:20", start: "17:40", end: "19:20" }
];

const seed = async () => {
    try {
        if (process.env.MONGO_URI) {
            await mongoose.connect(process.env.MONGO_URI);
            console.log("Connected to MongoDB for Seeding");
        }

        await Lab.deleteMany();
        await User.deleteMany();
        await TimeSlot.deleteMany();

        // 1. Create Lab
        const lab = new Lab({
            labCode: "SJT119",
            labName: "Programming Languages Lab",
            block: "SJT",
            floor: 1,
            totalSystems: 70,
            labType: "Programming",
            availabilityStatus: "active"
        });
        await lab.save();

        // 2. Create Users (Hardcoded Plain Text Passwords)
        const admin = new User({
            name: "Lab Admin", vitId: "ADMIN001", email: "admin@vit.ac.in", password: "admin123", role: "admin", department: "SITE"
        });
        const teacher = new User({
            name: "Prof. John", vitId: "TEACHER001", email: "john.prof@vit.ac.in", password: "teacher123", role: "teacher", department: "SCOPE"
        });
        const student = new User({
            name: "Test Student", vitId: "25MCA0163", email: "student@vit.ac.in", password: "student123", role: "student", department: "MCA"
        });
        await User.insertMany([admin, teacher, student]);

        // 3. Seed Timetable for current week
        const today = new Date();
        const firstDay = today.getDate() - today.getDay() + 1; // Monday

        const generatedSlots = [];

        ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].forEach((day, index) => {
            const date = new Date(today.setDate(firstDay + index));
            const daySlots = hardcodedTimetable[day];

            daySlots.forEach(slot => {
                const isClass = slot.type === 'occupied';
                generatedSlots.push({
                    labId: lab._id,
                    createdBy: admin._id,
                    slotCode: slot.label,
                    slotLabel: `${day.substring(0, 3).toUpperCase()} ${slot.label} ${slot.start}-${slot.end}`,
                    dayOfWeek: day,
                    startTime: slot.start,
                    endTime: slot.end,
                    slotType: isClass ? 'class' : 'practice',
                    courseTitle: isClass ? slot.course : "FREE",
                    maxCapacity: isClass ? slot.capacity : 70,
                    bookedCount: isClass ? slot.capacity : 0,
                    status: isClass ? 'full' : 'open',
                    weekDate: new Date(date),
                    isHardcoded: isClass
                });
            });
        });

        // Add Sat/Sun
        ['Saturday', 'Sunday'].forEach((day, index) => {
            const date = new Date(today.setDate(firstDay + 5 + index));
            defaultTimeSlots.forEach((slot, sIdx) => {
                generatedSlots.push({
                    labId: lab._id,
                    createdBy: admin._id,
                    slotCode: `WEND-${sIdx + 1}`,
                    slotLabel: `${day.substring(0, 3).toUpperCase()} ${slot.label}`,
                    dayOfWeek: day,
                    startTime: slot.start,
                    endTime: slot.end,
                    slotType: 'practice',
                    courseTitle: 'FREE',
                    maxCapacity: 70,
                    bookedCount: 0,
                    status: 'open',
                    weekDate: new Date(date),
                    isHardcoded: false
                });
            });
        });

        await TimeSlot.insertMany(generatedSlots);
        console.log("Database Seeded Successfully!");
        if (process.argv[1].endsWith('seedTimetable.js')) {
            process.exit();
        }
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

if (require.main === module) {
    seed();
}

module.exports = { seed };
