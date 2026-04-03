const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

// All booking routes require auth at minimum
router.use(auth);

// Student Routes
router.post('/', roles(['student']), bookingController.createBooking);
router.get('/my', roles(['student']), bookingController.getMyBookings);
router.delete('/:id', roles(['student']), bookingController.cancelBooking);

// Admin Routes (Teachers can potentially view, Admin modifies)
router.get('/all', roles(['admin', 'teacher']), bookingController.getAllBookings);
router.put('/:id/approve', roles(['admin']), bookingController.approveBooking);
router.put('/:id/reject', roles(['admin']), bookingController.rejectBooking);

module.exports = router;
