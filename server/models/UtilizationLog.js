const mongoose = require('mongoose');

const utilizationLogSchema = new mongoose.Schema({
  labId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lab',
    required: true
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TimeSlot',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  totalCapacity: {
    type: Number,
    required: true
  },
  usedSeats: {
    type: Number,
    required: true
  },
  utilizationPercentage: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('UtilizationLog', utilizationLogSchema);
