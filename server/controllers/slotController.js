const TimeSlot = require('../models/TimeSlot');

exports.getWeeklySlots = async (req, res) => {
    try {
        // Find slots for current week Date, or all slots if it's simpler for now
        const slots = await TimeSlot.find().populate('createdBy', 'name');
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
        if(!slot) return res.status(404).json({msg: 'Slot not found'});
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
        // Will be implemented to trigger the seed script
        const seedScript = require('../utils/seedTimetable');
        await seedScript.seed();
        res.json({ msg: 'Timetable seeded successfully!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
