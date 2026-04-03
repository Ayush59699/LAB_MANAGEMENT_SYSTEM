const Booking = require('../models/Booking');
const TimeSlot = require('../models/TimeSlot');

// @route   POST api/bookings
exports.createBooking = async (req, res) => {
    try {
        const { slotId, notes } = req.body;
        const studentId = req.user.id;

        // Check if slot exists and is open
        const slot = await TimeSlot.findById(slotId);
        if (!slot) return res.status(404).json({ msg: 'Slot not found' });
        
        if (slot.isHardcoded || slot.status === 'full') {
            return res.status(400).json({ msg: 'This slot cannot be booked' });
        }

        // Check for existing booking
        const existingBooking = await Booking.findOne({
            slotId, 
            studentId, 
            bookingStatus: { $in: ['pending', 'confirmed'] }
        });

        if (existingBooking) {
            return res.status(400).json({ msg: 'You already have a booking for this slot' });
        }

        const newBooking = new Booking({
            slotId,
            studentId,
            notes
        });

        await newBooking.save();
        res.json(newBooking);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   GET api/bookings/my
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ studentId: req.user.id })
                                      .populate('slotId')
                                      .sort({ bookingTime: -1 });
        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   DELETE api/bookings/:id
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ msg: 'Booking not found' });

        if (booking.studentId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        if (booking.bookingStatus === 'confirmed') {
            // Decrement bookedCount
            const slot = await TimeSlot.findById(booking.slotId);
            if (slot) {
                slot.bookedCount -= 1;
                if (slot.status === 'full') slot.status = 'open';
                await slot.save();
            }
        }

        booking.bookingStatus = 'cancelled';
        await booking.save();
        
        res.json({ msg: 'Booking cancelled' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- ADMIN / TEACHER ROUTES ---

// @route   GET api/bookings/all
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
                            .populate('studentId', 'name vitId department')
                            .populate('slotId', 'slotCode dayOfWeek startTime endTime courseTitle')
                            .sort({ bookingTime: -1 });

        // Debug: log the first booking's populate result
        if (bookings.length > 0) {
            const first = bookings[0];
            console.log(`[GetAllBookings] Total: ${bookings.length}`);
            console.log(`[GetAllBookings] Sample - studentId:`, first.studentId);
            console.log(`[GetAllBookings] Sample - slotId:`, first.slotId);
        } else {
            console.log('[GetAllBookings] No bookings found in DB.');
        }

        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   PUT api/bookings/:id/approve
exports.approveBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ msg: 'Booking not found' });
        
        if (booking.bookingStatus !== 'pending') {
            return res.status(400).json({ msg: 'Booking is not pending' });
        }

        const slot = await TimeSlot.findById(booking.slotId);
        
        if (slot.bookedCount >= slot.maxCapacity) {
            return res.status(400).json({ msg: 'Slot is already at maximum capacity' });
        }

        booking.bookingStatus = 'confirmed';
        booking.approvedBy = req.user.id;
        booking.approvedAt = Date.now();
        await booking.save();

        slot.bookedCount += 1;
        if (slot.bookedCount >= slot.maxCapacity) {
            slot.status = 'full';
        }
        await slot.save();

        res.json(booking);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   PUT api/bookings/:id/reject
exports.rejectBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ msg: 'Booking not found' });

         if (booking.bookingStatus !== 'pending') {
            return res.status(400).json({ msg: 'Booking is not pending' });
        }

        booking.bookingStatus = 'cancelled';
        booking.approvedBy = req.user.id;
        booking.approvedAt = Date.now();
        await booking.save();

        res.json(booking);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
