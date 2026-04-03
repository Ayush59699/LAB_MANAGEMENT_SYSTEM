const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

// @route   GET api/slots
router.get('/', slotController.getWeeklySlots);

// @route   GET api/slots/free
router.get('/free', slotController.getFreeSlots);

// @route   GET api/slots/:id
router.get('/:id', slotController.getSlotById);

// @route   POST api/slots/seed
// Admin only
router.post('/seed', auth, roles(['admin']), slotController.seedTimetable);

module.exports = router;
