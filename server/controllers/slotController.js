const TimeSlot = require('../models/TimeSlot');

exports.getWeeklySlots = async (req, res) => {
    try {
        const { labId } = req.query;
        let query = {};
        if (labId) {
            query.labId = labId;
        }
        
        const slots = await TimeSlot.find(query)
            .populate('createdBy', 'name')
            .populate('labId');
        res.json(slots);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getFreeSlots = async (req, res) => {
    try {
        const slots = await TimeSlot.find({ isHardcoded: false, status: { $ne: 'full' } });
        res.json(slots);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getSlotById = async (req, res) => {
    try {
        const slot = await TimeSlot.findById(req.params.id);
        if (!slot) return res.status(404).json({ msg: 'Slot not found' });
        res.json(slot);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Slot not found' });
        }
        res.status(500).send('Server Error');
    }
};

exports.seedTimetable = async (req, res) => {
    try {
        const seedScript = require('../utils/seedTimetable');
        await seedScript.seed();
        res.json({ msg: 'Timetable seeded successfully!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.bulkCreateSlots = async (req, res) => {
    try {
        const { labId, schedule } = req.body; // schedule is an array of slots
        
        if (!labId || !schedule || !Array.isArray(schedule)) {
            return res.status(400).json({ msg: 'Invalid request data' });
        }

        const mongoose = require('mongoose');

        // Delete existing slots for this lab to overwrite
        await TimeSlot.deleteMany({ labId: new mongoose.Types.ObjectId(labId) });

        // Add labId and common fields to each slot
        const today = new Date();
        const firstDay = today.getDate() - today.getDay() + 1; // Monday

        const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

        const slotsToInsert = schedule.map(slot => {
            const dayIndex = DAYS.indexOf(slot.dayOfWeek);
            const weekDate = new Date(today);
            weekDate.setDate(firstDay + dayIndex);

            const slotLabel = slot.slotLabel || `${slot.dayOfWeek} ${slot.startTime}-${slot.endTime}`;

            return {
                ...slot,
                labId,
                createdBy: req.user.id,
                weekDate,
                slotLabel,
                bookedCount: slot.slotType === 'class' ? slot.maxCapacity : 0,
                status: slot.slotType === 'class' ? 'full' : 'open',
                isHardcoded: slot.slotType === 'class'
            };
        });

        const createdSlots = await TimeSlot.insertMany(slotsToInsert);
        
        console.log(`[ADMIN-ACTION] Lab ID: ${labId} - Dynamic timetable updated with ${createdSlots.length} slots by user ${req.user.id}`);

        res.status(201).json(createdSlots);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
