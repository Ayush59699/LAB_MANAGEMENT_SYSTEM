import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';
import TimetableGrid from '../../components/TimeTableGrid';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('approvals');
    const [bookings, setBookings] = useState([]);
    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [bRes, lRes] = await Promise.all([
                api.get('/bookings/all'),
                api.get('/labs')
            ]);
            setBookings(bRes.data);
            setLabs(lRes.data);
        } catch (err) {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleApprove = async (id) => {
        try {
            await api.put(`/bookings/${id}/approve`);
            toast.success("Booking approved!");
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.msg || "Action failed");
        }
    };

    const handleReject = async (id) => {
        try {
            await api.put(`/bookings/${id}/reject`);
            toast.success("Booking rejected!");
            fetchData();
        } catch (err) {
            toast.error("Action failed");
        }
    };

    const handleSeed = async () => {
        try {
            await api.post('/slots/seed');
            toast.success("Timetable seeded successfully!");
        } catch (err) {
            toast.error("Failed to seed timetable");
        }
    };

    const handleLabStatusToggle = async (labId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'maintenance' : 'active';
        try {
            await api.put(`/labs/${labId}`, { availabilityStatus: newStatus });
            toast.success("Lab status updated");
            fetchData();
        } catch (err) {
            toast.error("Failed to update status");
        }
    };

    const pendingBookings = bookings.filter(b => b.bookingStatus === 'pending');

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm">
                <div className="border-b px-6 flex space-x-6">
                    <button 
                        onClick={() => setActiveTab('approvals')}
                        className={`tab-btn ${activeTab === 'approvals' ? 'active' : 'inactive'}`}
                    >
                        Pending Approvals
                        {pendingBookings.length > 0 && (
                            <span className="badge" style={{ marginLeft: '0.5rem', backgroundColor: '#dc2626', color: '#fff' }}>
                                {pendingBookings.length}
                            </span>
                        )}
                    </button>
                    <button 
                        onClick={() => setActiveTab('all')}
                        className={`tab-btn ${activeTab === 'all' ? 'active' : 'inactive'}`}
                    >
                        All Bookings
                    </button>
                    <button 
                        onClick={() => setActiveTab('timetable')}
                        className={`tab-btn ${activeTab === 'timetable' ? 'active' : 'inactive'}`}
                    >
                        Timetable View
                    </button>
                    <button 
                        onClick={() => setActiveTab('labs')}
                        className={`tab-btn ${activeTab === 'labs' ? 'active' : 'inactive'}`}
                    >
                        Lab Management
                    </button>
                </div>
                
                <div className="p-6">
                    {loading ? (
                        <div className="text-center text-gray-500 py-10">Loading data...</div>
                    ) : (
                        <>
                            {activeTab === 'approvals' && (
                                <div className="space-y-4">
                                    {pendingBookings.length === 0 ? (
                                        <div className="text-center text-gray-500 py-8">No pending approvals.</div>
                                    ) : (
                                        pendingBookings.map(b => (
                                            <div key={b._id} className="border rounded-lg p-5 bg-white shadow-sm flex justify-between items-center border-amber-400 border-l-4">
                                                <div>
                                                    <h4 className="font-bold text-gray-800">{b.studentId?.name} <span className="text-sm font-normal text-gray-500">({b.studentId?.vitId})</span></h4>
                                                    <div className="mt-1 text-sm text-gray-600">
                                                        <span className="font-semibold text-gray-700">Slot:</span> {b.slotId?.slotCode} • {b.slotId?.dayOfWeek}, {b.slotId?.startTime} - {b.slotId?.endTime}
                                                    </div>
                                                    {b.notes && (
                                                        <div className="mt-2 text-sm bg-gray-50 p-2 rounded text-gray-700 italic border border-gray-200">
                                                            "{b.notes}"
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex space-x-3 shrink-0">
                                                    <button 
                                                        onClick={() => handleReject(b._id)}
                                                        className="btn"
                                                        style={{ borderColor: '#fecaca', color: '#dc2626' }}
                                                    >
                                                        Reject
                                                    </button>
                                                    <button 
                                                        onClick={() => handleApprove(b._id)}
                                                        className="btn bg-green-600 text-white"
                                                    >
                                                        Approve
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            {activeTab === 'all' && (
                                <div className="overflow-x-auto">
                                    <table className="table-custom">
                                        <thead>
                                            <tr>
                                                <th>Student</th>
                                                <th>Slot Code</th>
                                                <th>Date Logged</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map(b => (
                                                <tr key={b._id} className="hover">
                                                    <td>
                                                        <div className="font-medium text-gray-900">{b.studentId?.name}</div>
                                                        <div className="text-xs text-gray-500">{b.studentId?.vitId}</div>
                                                    </td>
                                                    <td>
                                                        {b.slotId?.slotCode} <br/><span className="text-xs text-gray-500">{b.slotId?.dayOfWeek}</span>
                                                    </td>
                                                    <td className="text-gray-600">{new Date(b.bookingTime).toLocaleDateString()}</td>
                                                    <td>
                                                        {b.bookingStatus === 'pending' && <span className="badge" style={{ backgroundColor: '#fffbeb', color: '#d97706' }}>Pending</span>}
                                                        {b.bookingStatus === 'confirmed' && <span className="badge" style={{ backgroundColor: '#f0fdf4', color: '#16a34a' }}>Confirmed</span>}
                                                        {b.bookingStatus === 'cancelled' && <span className="badge" style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}>Cancelled</span>}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'timetable' && (
                                <div>
                                    <h3 className="text-lg font-bold mb-4 text-gray-800">Master Timetable View</h3>
                                    <TimetableGrid readOnly={true} />
                                </div>
                            )}

                            {activeTab === 'labs' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg border-blue-100 border">
                                        <div>
                                            <h3 className="font-bold text-blue-900">Lab Data Management</h3>
                                            <p className="text-sm text-blue-800 mt-1">Re-seed the timetable for the next evaluation week.</p>
                                        </div>
                                        <button 
                                            onClick={handleSeed}
                                            className="btn btn-primary"
                                        >
                                            Seed Current Week Timetable
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        {labs.map(lab => (
                                            <div key={lab._id} className="border rounded-lg p-5 bg-white shadow-sm">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div>
                                                        <h4 className="font-bold text-lg text-gray-800">{lab.labCode}</h4>
                                                        <p className="text-sm text-gray-600">{lab.labName}</p>
                                                    </div>
                                                    <span className={`badge ${lab.availabilityStatus === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                        {lab.availabilityStatus.toUpperCase()}
                                                    </span>
                                                </div>
                                                <div className="text-sm text-gray-600 space-y-1 mb-4">
                                                    <p>Location: Block {lab.block}, Floor {lab.floor}</p>
                                                    <p>Capacity: {lab.totalSystems} systems</p>
                                                </div>
                                                <button 
                                                    onClick={() => handleLabStatusToggle(lab._id, lab.availabilityStatus)}
                                                    className="w-full btn btn-outline"
                                                >
                                                    Toggle Maintenance Mode
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
