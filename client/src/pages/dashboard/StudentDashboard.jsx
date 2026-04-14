import { useState, useEffect } from 'react';
import TimetableGrid from "../../components/TimeTableGrid";
import LabNavBar from "../../components/LabNavBar";
import api from "../../api/axios";
import { toast } from 'react-hot-toast';

export default function StudentDashboard() {
    const [labs, setLabs] = useState([]);
    const [selectedLabId, setSelectedLabId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLabs = async () => {
            try {
                const res = await api.get('/labs');
                setLabs(res.data);
                if (res.data.length > 0) {
                    setSelectedLabId(res.data[0]._id);
                }
                setLoading(false);
            } catch (err) {
                toast.error("Failed to load labs");
                setLoading(false);
            }
        };
        fetchLabs();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Dashboard...</div>;

    const activeLab = labs.find(l => l._id === selectedLabId);

    return (
        <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50/30 rounded-3xl shadow-xl shadow-blue-900/5 p-8 border border-white/60">
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                            {activeLab ? activeLab.labCode : "Lab"} <span className="text-blue-600">Utilization</span>
                        </h1>
                        <p className="text-slate-500 mt-2 font-medium max-w-md">
                            Browse the weekly schedule and secure your free slots in the green highlighted areas.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-white/80">

                        <div
                            className="text-sm font-semibold"
                            style={{
                                backgroundColor: "#16a34a",
                                color: "white",
                                padding: "6px 14px",
                                borderRadius: "8px"
                            }}
                        >
                            Free
                        </div>

                        <div
                            className="text-sm font-semibold"
                            style={{
                                backgroundColor: "#2563eb",
                                color: "white",
                                padding: "6px 14px",
                                borderRadius: "8px"
                            }}
                        >
                            Class
                        </div>

                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl"></div>
            </div>

            <LabNavBar
                labs={labs}
                selectedLabId={selectedLabId}
                onSelectLab={setSelectedLabId}
            />

            {selectedLabId && (
                <div className="animate-slideUp">
                    <TimetableGrid labId={selectedLabId} />
                </div>
            )}
        </div>
    );
}