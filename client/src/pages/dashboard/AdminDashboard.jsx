import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';
import TimetableGrid from '../../components/TimeTableGrid';

const TIME_PERIODS = [
    { label: "08:00–09:40", start: "08:00", end: "09:40" },
    { label: "09:50–11:30", start: "09:50", end: "11:30" },
    { label: "11:40–13:20", start: "11:40", end: "13:20" },
    { label: "14:00–15:40", start: "14:00", end: "15:40" },
    { label: "15:50–17:30", start: "15:50", end: "17:30" },
    { label: "17:40–19:20", start: "17:40", end: "19:20" }
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('approvals');
    const [bookings, setBookings] = useState([]);
    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Lab Creation State
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newLab, setNewLab] = useState({
        labCode: '', labName: '', block: '', floor: '', totalSystems: 70, labType: 'Programming'
    });

    // Timetable Config State
    const [configLabId, setConfigLabId] = useState(null);
    const [schedule, setSchedule] = useState({}); // { "Monday-08:00": { type: 'free', ... } }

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

    const handleCreateLab = async (e) => {
        e.preventDefault();
        try {
            await api.post('/labs', newLab);
            toast.success("Lab created! Now configure its timetable.");
            setShowCreateModal(false);
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.msg || "Failed to create lab");
        }
    };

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

    const startConfig = async (labId) => {
        setConfigLabId(labId);
        setActiveTab('config');
        setLoading(true);

        try {
            const res = await api.get(`/slots?labId=${labId}`);
            const existingSlots = res.data;

            // Initialize with default empty but fill with existing
            const initial = {};
            DAYS.forEach(day => {
                TIME_PERIODS.forEach(slot => {
                    const key = `${day}-${slot.start}`;
                    const found = existingSlots.find(s => s.dayOfWeek === day && s.startTime === slot.start);

                    if (found) {
                        initial[key] = {
                            slotType: found.slotType,
                            courseTitle: found.courseTitle,
                            maxCapacity: found.maxCapacity
                        };
                    } else {
                        initial[key] = {
                            slotType: 'free',
                            courseTitle: 'FREE',
                            maxCapacity: labs.find(l => l._id === labId)?.totalSystems || 70
                        };
                    }
                });
            });
            setSchedule(initial);
        } catch (err) {
            toast.error("Failed to load existing schedule");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveSchedule = async () => {
        try {
            const formattedSchedule = Object.entries(schedule).map(([key, value]) => {
                const [day, start] = key.split('-');
                const slotInfo = TIME_PERIODS.find(t => t.start === start);
                return {
                    dayOfWeek: day,
                    startTime: start,
                    endTime: slotInfo.end,
                    slotCode: value.slotType === 'class' ? `L-${start.replace(':', '')}` : 'FREE',
                    slotLabel: `${day} ${slotInfo.label}`,
                    ...value
                };
            });

            await api.post('/slots/bulk', { labId: configLabId, schedule: formattedSchedule });
            toast.success("Timetable updated successfully!");
            setActiveTab('labs');
            setConfigLabId(null);
        } catch (err) {
            toast.error("Failed to save schedule");
        }
    };

    const pendingBookings = bookings.filter(b => b.bookingStatus === 'pending');

    return (
        <div className="space-y-6 max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                <div className="bg-slate-50 border-b px-8 py-2 flex space-x-8 overflow-x-auto no-scrollbar">
                    {['approvals', 'all', 'timetable', 'labs'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => { setActiveTab(tab); setConfigLabId(null); }}
                            className={`py-4 px-2 border-b-2 transition-all font-bold text-sm whitespace-nowrap ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {tab === 'approvals' && `Pending Approvals (${pendingBookings.length})`}
                            {tab === 'all' && 'Master Logs'}
                            {tab === 'timetable' && 'Live View'}
                            {tab === 'labs' && 'Manage Labs'}
                        </button>
                    ))}
                </div>

                <div className="p-8">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                            <div className="w-12 h-12 bg-blue-100 rounded-full mb-4"></div>
                            <div className="h-4 w-32 bg-slate-100 rounded"></div>
                        </div>
                    ) : (
                        <>
                            {activeTab === 'approvals' && (
                                <div className="grid gap-4">
                                    {pendingBookings.length === 0 ? (
                                        <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                                            <p className="text-slate-400 font-medium">All caught up! No pending approvals.</p>
                                        </div>
                                    ) : (
                                         pendingBookings.map(b => (
                                            <div key={b._id} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between gap-6 hover:bg-slate-50 transition-colors">
                                                {/* Left: Student & Reason */}
                                                <div className="flex items-center gap-4 flex-1">
                                                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-black text-sm">
                                                        {b.studentId?.name?.charAt(0)}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h4 className="font-bold text-slate-900 text-sm truncate">{b.studentId?.name}</h4>
                                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{b.studentId?.vitId} • {b.notes || "No reason provided"}</p>
                                                    </div>
                                                </div>

                                                {/* Center: Slot Info */}
                                                <div className="px-4 py-1.5 bg-slate-100 rounded-lg text-[11px] font-black text-slate-600 uppercase tracking-tight whitespace-nowrap">
                                                    {b.slotId?.labId?.labCode || 'Lab'} • {b.slotId?.dayOfWeek} • {b.slotId?.startTime}
                                                </div>

                                                {/* Right: Actions */}
                                                <div className="flex items-center gap-2">
                                                    <button 
                                                        onClick={() => handleReject(b._id)} 
                                                        className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-600 transition-colors"
                                                    >
                                                        Reject
                                                    </button>
                                                    <button 
                                                        onClick={() => handleApprove(b._id)} 
                                                        className="px-6 py-2 text-[10px] font-black uppercase tracking-widest bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-all shadow-lg shadow-slate-200"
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
                                <div className="rounded-2xl border border-slate-100 overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student</th>
                                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Lab/Slot</th>
                                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date</th>
                                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {bookings.map(b => (
                                                <tr key={b._id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="font-bold text-slate-900 text-sm">{b.studentId?.name}</div>
                                                        <div className="text-[10px] text-slate-400 font-black uppercase tracking-tight">{b.studentId?.vitId}</div>
                                                    </td>
                                                     <td className="px-6 py-4">
                                                         <div className="text-sm font-bold text-slate-700">
                                                             {b.slotId?.labId?.labCode || 'Legacy'} • {b.slotId?.slotCode || 'Slot'}
                                                         </div>
                                                         <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                                                             {b.slotId?.dayOfWeek || 'Unknown Day'}
                                                         </div>
                                                     </td>
                                                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{new Date(b.bookingTime).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${b.bookingStatus === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                                b.bookingStatus === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                                            }`}>
                                                            {b.bookingStatus}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'timetable' && (
                                <div className="space-y-8 animate-fadeIn">
                                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                                        <div className="relative z-10">
                                            <h2 className="text-3xl font-black tracking-tighter">Campus Live Feed</h2>
                                            <p className="opacity-60 text-sm font-medium mt-2 max-w-sm">Real-time visualization of laboratory status and current bookings across the campus.</p>
                                        </div>
                                        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
                                    </div>

                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {labs.map(lab => (
                                            <div key={lab._id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
                                                <div className="flex justify-between items-start mb-6">
                                                    <div>
                                                        <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{lab.labCode}</h4>
                                                        <p className="text-xs text-slate-400 font-bold">{lab.labName}</p>
                                                    </div>
                                                    <div className={`w-3 h-3 rounded-full ${lab.availabilityStatus === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                                </div>

                                                <div className="flex items-end justify-between mt-auto">
                                                    <div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</div>
                                                        <div className={`text-xs font-black uppercase tracking-widest ${lab.availabilityStatus === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                                                            {lab.availabilityStatus}
                                                        </div>
                                                    </div>
                                                    <button 
                                                        onClick={() => { setConfigLabId(lab._id); setActiveTab('labs'); }}
                                                        className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all font-bold text-[10px] uppercase"
                                                    >
                                                        Details →
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'labs' && (
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-xl font-black text-slate-900">Registered Infrastructure</h3>
                                        <button
                                            onClick={() => setShowCreateModal(true)}
                                            className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center gap-2"
                                        >
                                            <span className="text-xl">+</span> Add New Lab
                                        </button>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        {labs.map(lab => (
                                            <div key={lab._id} className="p-8 bg-white border-2 border-slate-100 rounded-[2rem] hover:border-blue-200 transition-all group">
                                                <div className="flex justify-between items-start mb-6">
                                                    <div>
                                                        <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{lab.labType} LAB</div>
                                                        <h4 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase">{lab.labCode}</h4>
                                                        <p className="text-sm text-slate-500 font-medium">{lab.labName}</p>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${lab.availabilityStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                        }`}>
                                                        {lab.availabilityStatus}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-6 mb-8 p-4 bg-slate-50 rounded-2xl">
                                                    <div className="text-center">
                                                        <div className="text-[10px] font-black text-slate-400 uppercase">Block</div>
                                                        <div className="font-bold text-slate-700">{lab.block}</div>
                                                    </div>
                                                    <div className="w-px h-8 bg-slate-200"></div>
                                                    <div className="text-center">
                                                        <div className="text-[10px] font-black text-slate-400 uppercase">Floor</div>
                                                        <div className="font-bold text-slate-700">{lab.floor}</div>
                                                    </div>
                                                    <div className="w-px h-8 bg-slate-200"></div>
                                                    <div className="text-center">
                                                        <div className="text-[10px] font-black text-slate-400 uppercase">Cap</div>
                                                        <div className="font-bold text-slate-700">{lab.totalSystems}</div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-3">
                                                    <button
                                                        onClick={() => handleLabStatusToggle(lab._id, lab.availabilityStatus)}
                                                        className="py-3 text-xs font-extrabold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                                                    >
                                                        Toggle Status
                                                    </button>
                                                    <button
                                                        onClick={() => startConfig(lab._id)}
                                                        className="py-3 text-xs font-extrabold bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
                                                    >
                                                        Config Timetable
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'config' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <div className="flex items-center justify-between">
                                        <button onClick={() => setActiveTab('labs')} className="text-sm font-bold text-slate-400 hover:text-slate-900 flex items-center gap-2">
                                            ← Back to Labs
                                        </button>
                                        <h3 className="text-xl font-black text-slate-900">
                                            Setup Timetable: {labs.find(l => l._id === configLabId)?.labCode}
                                        </h3>
                                        <button
                                            onClick={handleSaveSchedule}
                                            className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all"
                                        >
                                            Save All Changes
                                        </button>
                                    </div>

                                    <div className="bg-slate-50 p-6 rounded-[2.5rem] overflow-x-auto border border-slate-100">
                                        <table className="w-full border-separate border-spacing-2">
                                            <thead>
                                                <tr>
                                                    <th className="p-3"></th>
                                                    {TIME_PERIODS.map(t => (
                                                        <th key={t.start} className="p-3 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
                                                            {t.label}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {DAYS.map(day => (
                                                    <tr key={day}>
                                                        <td className="p-3 text-[10px] font-black text-slate-800 uppercase tracking-tighter bg-white rounded-xl shadow-sm border border-slate-100">
                                                            {day.substring(0, 3)}
                                                        </td>
                                                        {TIME_PERIODS.map(slot => {
                                                            const key = `${day}-${slot.start}`;
                                                            const item = schedule[key] || {};
                                                            return (
                                                                <td key={key} className="p-1 min-w-[150px]">
                                                                    <div className={`p-3 rounded-2xl border-2 transition-all ${item.slotType === 'class' ? 'border-blue-500 bg-white' : 'border-slate-200 bg-white/50'
                                                                        }`}>
                                                                        <select
                                                                            value={item.slotType}
                                                                            onChange={(e) => setSchedule({ ...schedule, [key]: { ...item, slotType: e.target.value, courseTitle: e.target.value === 'free' ? 'FREE' : '' } })}
                                                                            className="w-full text-[10px] font-black uppercase tracking-widest bg-transparent mb-2 outline-none"
                                                                        >
                                                                            <option value="free">Free</option>
                                                                            <option value="class">Class</option>
                                                                        </select>

                                                                        {item.slotType === 'class' ? (
                                                                            <input
                                                                                placeholder="Course Name"
                                                                                value={item.courseTitle}
                                                                                onChange={(e) => setSchedule({ ...schedule, [key]: { ...item, courseTitle: e.target.value } })}
                                                                                className="w-full text-xs font-bold text-slate-700 bg-slate-50 px-2 py-1.5 rounded-lg outline-none border border-slate-100"
                                                                            />
                                                                        ) : (
                                                                            <div className="text-[10px] text-slate-400 font-bold py-1">Auto-Bookable</div>
                                                                        )}
                                                                    </div>
                                                                </td>
                                                            );
                                                        })}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Create Lab Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-lg p-10 shadow-2xl animate-scaleDown">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">New Infrastructure</h3>
                                <p className="text-sm text-slate-500 font-medium">Register a new campus laboratory</p>
                            </div>
                            <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-900 text-3xl font-light">×</button>
                        </div>

                        <form onSubmit={handleCreateLab} className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Lab Code</label>
                                    <input
                                        required
                                        placeholder="e.g. SJT119"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500/10 focus:border-blue-600 transition-all font-bold text-slate-700"
                                        onChange={e => setNewLab({ ...newLab, labCode: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Lab Type</label>
                                    <select
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700"
                                        onChange={e => setNewLab({ ...newLab, labType: e.target.value })}
                                    >
                                        <option value="Programming">Programming</option>
                                        <option value="Hardware">Hardware</option>
                                        <option value="Electronics">Electronics</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Lab Name</label>
                                <input
                                    required
                                    placeholder="e.g. Database Systems Lab"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 outline-none"
                                    onChange={e => setNewLab({ ...newLab, labName: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Block</label>
                                    <input
                                        required
                                        placeholder="SJT"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 outline-none"
                                        onChange={e => setNewLab({ ...newLab, block: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Floor</label>
                                    <input
                                        required
                                        type="number"
                                        placeholder="1"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 outline-none"
                                        onChange={e => setNewLab({ ...newLab, floor: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Systems</label>
                                    <input
                                        required
                                        type="number"
                                        placeholder="70"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-700 outline-none"
                                        onChange={e => setNewLab({ ...newLab, totalSystems: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black shadow-2xl shadow-slate-200 mt-4 hover:bg-slate-800 transition-all uppercase tracking-widest text-xs">
                                Create Infrastructure
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
