const cron = require('node-cron');
const TimeSlot = require('../models/TimeSlot');
const Booking = require('../models/Booking');

const initDailyReset = () => {
    // Schedule task to run at 00:00 every day
    cron.schedule('0 0 * * *', async () => {
        console.log('[CRON] Starting Daily Seat Reset...');
        try {
            // 1. Reset all non-hardcoded slots
            const slotResult = await TimeSlot.updateMany(
                { isHardcoded: false },
                {
                    $set: {
                        bookedCount: 0,
                        status: 'open'
                    }
                }
            );
            console.log(`[CRON] Reset ${slotResult.modifiedCount} slots.`);

            // 2. Mark active bookings as completed
            const bookingResult = await Booking.updateMany(
                { bookingStatus: { $in: ['pending', 'confirmed'] } },
                { $set: { bookingStatus: 'completed' } }
            );
            console.log(`[CRON] Marked ${bookingResult.modifiedCount} bookings as completed.`);

            console.log('[CRON] Daily Reset Completed Successfully.');
        } catch (err) {
            console.error('[CRON] Error during daily reset:', err.message);
        }
    });

    console.log('[CRON] Daily Reset Job Initialized (Scheduled for 00:00)');
};

module.exports = initDailyReset;
