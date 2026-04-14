import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';

export default function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const res = await api.get('/bookings/my');
            setBookings(res.data);
        } catch (err) {
            toast.error("Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (id) => {
        if(!window.confirm("Are you sure you want to cancel this booking?")) return;
        try {
            await api.delete(`/bookings/${id}`);
            toast.success("Booking cancelled successfully");
            fetchBookings();
        } catch (err) {
            toast.error(err.response?.data?.msg || "Failed to cancel");
        }
    }

    const getStatusBadge = (status) => {
        switch(status) {
            case 'pending': return <span className="badge" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>PENDING APPROVAL</span>;
            case 'confirmed': return <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>CONFIRMED</span>;
            case 'cancelled': return <span className="badge" style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}>CANCELLED</span>;
            default: return null;
        }
    }

    if (loading) return <div>Loading bookings...</div>;

    return (
        <div className="bg-white rounded-lg shadow w-full">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">My Lab Bookings</h2>
            </div>
            
            <div className="overflow-x-auto">
                <table className="table-custom">
                    <thead>
                        <tr>
                            <th>SLOT DETAILS</th>
                            <th>BOOKING DATE</th>
                            <th>STATUS</th>
                            <th className="text-right">ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length === 0 ? (
                            <tr><td colSpan="4" className="text-center py-6 text-gray-500">No bookings found.</td></tr>
                        ) : bookings.map((b) => (
                            <tr key={b._id} className="hover">
                                <td>
                                    <div className="font-semibold text-gray-900">
                                        {b.slotId?.labId?.labCode || 'Legacy'} • {b.slotId?.slotCode}
                                    </div>
                                    <div className="text-xs text-gray-500">{b.slotId?.dayOfWeek}, {b.slotId?.startTime}</div>
                                </td>
                                <td>
                                    {new Date(b.bookingTime).toLocaleDateString()}
                                </td>
                                <td>
                                    {getStatusBadge(b.bookingStatus)}
                                </td>
                                <td className="text-right">
                                    {b.bookingStatus !== 'cancelled' && (
                                        <button 
                                            onClick={() => handleCancel(b._id)}
                                            style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 500 }}
                                            className="hover-text-red-900"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
