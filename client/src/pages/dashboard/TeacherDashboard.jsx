import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';
import TimetableGrid from '../../components/TimeTableGrid';

export default function TeacherDashboard() {
    const [activeTab, setActiveTab] = useState('all');
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get('/bookings/all');
            setBookings(res.data);
        } catch (err) {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-primary">
                <h1 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h1>
                <p className="text-gray-500 mt-1">View lab utilization and booking statuses.</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="border-b px-6 flex space-x-6">
                    <button 
                        onClick={() => setActiveTab('all')}
                        className={`tab-btn ${activeTab === 'all' ? 'active' : 'inactive'}`}
                    >
                        View All Bookings
                    </button>
                    <button 
                        onClick={() => setActiveTab('timetable')}
                        className={`tab-btn ${activeTab === 'timetable' ? 'active' : 'inactive'}`}
                    >
                        Timetable View
                    </button>
                </div>
                
                <div className="p-6">
                    {loading ? (
                        <div className="text-center text-gray-500 py-10">Loading data...</div>
                    ) : (
                        <>
                            {activeTab === 'all' && (
                                <div className="overflow-x-auto">
                                    <table className="table-custom">
                                        <thead>
                                            <tr>
                                                <th>Student</th>
                                                <th>Slot Code</th>
                                                <th>Date Logged</th>
                                                <th>Status</th>
                                                <th>Notes</th>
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
                                                        <div className="font-medium text-gray-900">
                                                            {b.slotId?.labId?.labCode || 'Legacy'} • {b.slotId?.slotCode}
                                                        </div>
                                                        <div className="text-xs text-gray-500">{b.slotId?.dayOfWeek}</div>
                                                    </td>
                                                    <td className="text-gray-600">{new Date(b.bookingTime).toLocaleDateString()}</td>
                                                    <td>
                                                        {b.bookingStatus === 'pending' && <span className="badge" style={{ backgroundColor: '#fffbeb', color: '#d97706' }}>Pending</span>}
                                                        {b.bookingStatus === 'confirmed' && <span className="badge" style={{ backgroundColor: '#f0fdf4', color: '#16a34a' }}>Confirmed</span>}
                                                        {b.bookingStatus === 'cancelled' && <span className="badge" style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}>Cancelled</span>}
                                                    </td>
                                                    <td className="text-gray-500 italic text-xs truncate max-w-md">{b.notes || '-'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'timetable' && (
                                <div>
                                    <TimetableGrid readOnly={true} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
