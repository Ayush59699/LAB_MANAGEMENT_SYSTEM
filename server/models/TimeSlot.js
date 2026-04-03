const mongoose = require('mongoose');

const timeSlotSchema = new mongoose.Schema({
  labId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lab',
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  slotCode: {
    type: String,
    required: true
  },
  slotLabel: {
    type: String,
    required: true
  },
  dayOfWeek: {
    type: String,
    enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  slotType: {
    type: String,
    enum: ["class", "practice"],
    default: "practice"
  },
  courseTitle: {
    type: String,
    default: null
  },
  maxCapacity: {
    type: Number,
    default: 70
  },
  bookedCount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ["open", "full", "cancelled"],
    default: "open"
  },
  weekDate: {
    type: Date,
    required: true
  },
  isHardcoded: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('TimeSlot', timeSlotSchema);
