import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import BookingModal from './BookingModal';
import { toast } from 'react-hot-toast';

const TIME_PERIODS = [
    { label: "08:00–09:40", start: "08:00" },
    { label: "09:50–11:30", start: "09:50" },
    { label: "11:40–13:20", start: "11:40" },
    { label: "14:00–15:40", start: "14:00" },
    { label: "15:50–17:30", start: "15:50" },
    { label: "17:40–19:20", start: "17:40" }
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function TimetableGrid({ labId, readOnly = false }) {
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const fetchSlots = useCallback(async () => {
        if (!labId) return;
        setLoading(true);
        try {
            const res = await api.get(`/slots?labId=${labId}`);
            setSlots(res.data);
            setLoading(false);
        } catch (err) {
            toast.error("Failed to fetch timetable");
            setLoading(false);
        }
    }, [labId]);

    useEffect(() => {
        fetchSlots();
    }, [fetchSlots]);

    const getSlotForCell = (day, periodIndex) => {
        return slots.find(s => s.dayOfWeek === day && s.startTime === TIME_PERIODS[periodIndex].start);
    };

    const isPastSlot = (slot) => {
        if (!slot || !slot.weekDate) return false;
        const now = new Date();
        const slotDate = new Date(slot.weekDate);
        const [hours, minutes] = slot.startTime.split(':').map(Number);
        slotDate.setHours(hours, minutes, 0, 0);
        return now > slotDate;
    };

    const getCellClass = (slot) => {
        if (!slot) return 'bg-slate-50/50 cursor-default';

        // Check if slot is in the past
        if (isPastSlot(slot)) {
            return 'bg-slate-200 text-slate-300 cursor-not-allowed border-slate-300 opacity-60 grayscale';
        }

        if (slot.isHardcoded) return 'bg-blue-primary text-white border-blue-primary shadow-sm';
        if (slot.status === 'full') return 'bg-red-600 text-white border-red-700 shadow-sm';

        const remaining = slot.maxCapacity - slot.bookedCount;
        if (remaining > 0 && remaining < 10) return 'bg-amber-100 text-amber-800 cursor-pointer hover:bg-amber-200 shadow-sm';

        return 'bg-green-600 text-white cursor-pointer hover:bg-green-700 transition-all shadow-md';
    };

    if (loading) {
        return (
            <div className="grid grid-cols-7 gap-4 animate-pulse">
                {[...Array(21)].map((_, i) => (
                    <div key={i} className="h-32 bg-slate-200 rounded-3xl"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-white/80 overflow-hidden">
            <div className="overflow-x-auto no-scrollbar">
                <table className="w-full border-separate border-spacing-2">
                    <thead>
                        <tr>
                            <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">Period</th>
                            {TIME_PERIODS.map((col, idx) => (
                                <th key={idx} className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center min-w-[180px]">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {DAYS.map(day => (
                            <tr key={day}>
                                <td className="p-4 bg-slate-100/50 rounded-2xl">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-slate-800 tracking-tighter">{day.substring(0, 3).toUpperCase()}</span>
                                        <span className="text-[10px] text-slate-400 font-bold tracking-tight">WEEKDAY</span>
                                    </div>
                                </td>
                                {TIME_PERIODS.map((_, pIdx) => {
                                    const slot = getSlotForCell(day, pIdx);
                                    return (
                                        <td
                                            key={pIdx}
                                            onClick={() => {
                                                if (slot && !readOnly && slot.status !== 'full' && !slot.isHardcoded && !isPastSlot(slot)) {
                                                    setSelectedSlot(slot);
                                                } else if (isPastSlot(slot)) {
                                                    toast.error("This slot has already passed");
                                                }
                                            }}
                                            className={`${getCellClass(slot)} p-4 rounded-2xl relative transition-all duration-300 group min-h-[100px] border border-transparent`}
                                        >
                                            {slot ? (
                                                <div className="h-full flex flex-col justify-between">
                                                    <div className="flex justify-between items-start">
                                                        <span className="text-[10px] font-black opacity-40 uppercase tracking-widest">{slot.slotCode}</span>
                                                        {!slot.isHardcoded && slot.status !== 'full' && (
                                                            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                                                        )}
                                                    </div>

                                                    <div className="my-2">
                                                        <div className="text-xs font-extrabold leading-tight">
                                                            {slot.courseTitle === "FREE" ? "FREE SESSION" : slot.courseTitle}
                                                        </div>
                                                    </div>

                                                    <div className="mt-auto pt-2 border-t border-white/20">
                                                        {isPastSlot(slot) ? (
                                                            <span className="text-[10px] font-bold opacity-70">CLOSED</span>
                                                        ) : slot.isHardcoded ? (
                                                            <span className="text-[10px] font-bold opacity-70">CLASS SESSION</span>
                                                        ) : (
                                                            <span className="text-[10px] font-black uppercase">
                                                                {slot.maxCapacity - slot.bookedCount} OPEN SEATS
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center opacity-10">
                                                    <div className="w-8 h-[1px] bg-slate-400 rotate-45"></div>
                                                </div>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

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
