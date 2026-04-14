import { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

export default function BookingModal({ slot, onClose, onSuccess }) {
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/bookings', { slotId: slot._id, notes });
            toast.success("Booking request submitted!");
            onSuccess();
        } catch (err) {
            toast.error(err.response?.data?.msg || "Booking failed or already exists.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content p-6">
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover-text-gray-800"
                    style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}
                >
                    ✕
                </button>
                
                <h3 className="text-xl font-bold mb-4 text-blue-primary">Book Lab Slot</h3>
                
                <div className="bg-blue-50 p-4 rounded-md mb-6 border border-blue-100 space-y-2 text-sm text-blue-900">
                    <p><span className="font-semibold">Lab:</span> {slot.labId?.labCode || 'Loading...'} - {slot.labId?.labName || 'Laboratory'}</p>
                    <p><span className="font-semibold">Time:</span> {slot.dayOfWeek}, {slot.startTime}–{slot.endTime}</p>
                    <p><span className="font-semibold">Slot Code:</span> {slot.slotCode} ({slot.maxCapacity - slot.bookedCount} seats available)</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Booking / Notes <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <textarea 
                            rows="3"
                            value={notes}
                            onChange={e => setNotes(e.target.value)}
                            placeholder="E.g., Free session for DA, Project work..."
                            className="form-input"
                        />
                    </div>
                    
                    <div className="flex space-x-3 pt-2">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="btn btn-outline flex-1"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="btn flex-1 bg-green-600 text-white hover-bg-green-700"
                        >
                            {loading ? 'Submitting...' : 'Confirm Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
