const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

router.get('/', slotController.getWeeklySlots);

router.get('/free', slotController.getFreeSlots);

router.get('/:id', slotController.getSlotById);

// Admin only
router.post('/seed', auth, roles(['admin']), slotController.seedTimetable);
router.post('/bulk', auth, roles(['admin']), slotController.bulkCreateSlots);

module.exports = router;
