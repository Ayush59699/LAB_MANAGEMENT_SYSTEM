import TimetableGrid from "../../components/TimeTableGrid";

export default function StudentDashboard() {
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 flex justify-between items-center border-l-4 border-blue-primary">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">SJT 119 Weekly Utilization</h1>
                    <p className="text-gray-500 mt-1">Book your practice slots from the green highlighted blocks below.</p>
                </div>
                <div className="flex space-x-4">
                    <div className="flex items-center text-sm">
                        <span className="inline-block mr-2 rounded" style={{ width: '12px', height: '12px', background: '#E8F5E9', border: '1px solid #bbf7d0' }}></span> Free Slot
                    </div>
                    <div className="flex items-center text-sm">
                        <span className="inline-block mr-2 rounded" style={{ width: '12px', height: '12px', background: '#EBF0FF', border: '1px solid #dbeafe' }}></span> Regular Class
                    </div>
                    <div className="flex items-center text-sm">
                        <span className="inline-block mr-2 rounded" style={{ width: '12px', height: '12px', background: '#FFEBEE', border: '1px solid #fecaca' }}></span> Full
                    </div>
                </div>
            </div>
            
            <TimetableGrid />
        </div>
    );
}