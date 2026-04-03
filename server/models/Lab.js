const mongoose = require('mongoose');

const labSchema = new mongoose.Schema({
  labCode: {
    type: String,
    required: true,
    default: "SJT119"
  },
  labName: {
    type: String,
    required: true,
    default: "Programming Languages Lab"
  },
  block: {
    type: String,
    default: "SJT"
  },
  floor: {
    type: Number,
    default: 1
  },
  totalSystems: {
    type: Number,
    default: 70
  },
  labType: {
    type: String,
    default: "Programming"
  },
  availabilityStatus: {
    type: String,
    enum: ["active", "maintenance"],
    default: "active",
  }
});

module.exports = mongoose.model('Lab', labSchema);
