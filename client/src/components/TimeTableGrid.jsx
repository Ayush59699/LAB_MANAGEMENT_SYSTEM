import { useState, useEffect } from 'react';
import api from '../api/axios';
import BookingModal from './BookingModal';
import { toast } from 'react-hot-toast';

const TIME_PERIODS = [
    { label: "08:00–09:40" },
    { label: "09:50–11:30" },
    { label: "11:40–13:20" },
    { label: "14:00–15:40" },
    { label: "15:50–17:30" },
    { label: "17:40–19:20" }
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function TimetableGrid({ readOnly = false }) {
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const fetchSlots = async () => {
        try {
            const res = await api.get('/slots');
            setSlots(res.data);
            setLoading(false);
        } catch (err) {
            toast.error("Failed to fetch timetable");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSlots();
    }, []);

    const getSlotForCell = (day, periodIndex) => {
        return slots.find(s => s.dayOfWeek === day && s.startTime === TIME_PERIODS[periodIndex].label.split('–')[0]);
    };

    const getCellClass = (slot) => {
        if (!slot) return 'timetable-cell empty';
        if (slot.isHardcoded) return 'timetable-cell occupied';
        if (slot.status === 'full') return 'timetable-cell full';
        
        const remaining = slot.maxCapacity - slot.bookedCount;
        if (remaining > 0 && remaining < 10) return 'timetable-cell almost-full';
        
        return 'timetable-cell free';
    };

    const handleCellClick = (slot) => {
        if (readOnly) return;
        if (!slot || slot.isHardcoded || slot.status === 'full') return;
        setSelectedSlot(slot);
    };

    if (loading) {
        return <div className="animate-pulse space-y-4">
            {[...Array(7)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
        </div>;
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow border overflow-x-auto">
            <table className="table-custom min-w-table">
                <thead>
                    <tr>
                        <th className="w-24 text-center border-r-2 border-b-2">DAY</th>
                        {TIME_PERIODS.map((col, idx) => (
                            <th key={idx} className="text-center w-64 border-r border-b-2">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {DAYS.map(day => (
                        <tr key={day}>
                            <td className="text-center font-bold text-gray-700 bg-gray-50 border-r-2 border-b">
                                {day.substring(0, 3).toUpperCase()}
                            </td>
                            {TIME_PERIODS.map((_, pIdx) => {
                                const slot = getSlotForCell(day, pIdx);
                                return (
                                    <td 
                                        key={pIdx} 
                                        onClick={() => handleCellClick(slot)}
                                        className={`${getCellClass(slot)} border-b`}
                                    >
                                        {slot ? (
                                            <>
                                                <div className="cell-top">
                                                    <span className="font-bold text-xs text-gray-800">{slot.slotCode}</span>
                                                    {!slot.isHardcoded && (
                                                        <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.6)', fontSize: '0.65rem' }}>FREE</span>
                                                    )}
                                                </div>
                                                
                                                <div className="cell-title">
                                                    {slot.courseTitle === "FREE" ? "Bookable Session" : slot.courseTitle}
                                                </div>
                                                
                                                <div className="cell-bottom">
                                                    {slot.isHardcoded ? (
                                                        <span className="text-gray-600">Cap: {slot.maxCapacity}</span>
                                                    ) : (
                                                        <span className={slot.status === 'full' ? 'text-red-600' : 'text-green-700'}>
                                                            {slot.maxCapacity - slot.bookedCount} seats left
                                                        </span>
                                                    )}
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-center italic text-xs text-gray-400" style={{ paddingTop: '1rem' }}>—</div>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedSlot && (
                <BookingModal 
                    slot={selectedSlot} 
                    onClose={() => setSelectedSlot(null)} 
                    onSuccess={() => {
                        setSelectedSlot(null);
                        fetchSlots();
                    }}
                />
            )}
        </div>
    );
}
