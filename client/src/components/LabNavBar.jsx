import React from 'react';

const LabNavBar = ({ labs, selectedLabId, onSelectLab }) => {
    return (
        <div className="mb-8 overflow-hidden">
            <div className="flex items-center space-x-1 p-1.5 bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl overflow-x-auto no-scrollbar">
                {labs.map((lab) => (
                    <button
                        key={lab._id}
                        onClick={() => onSelectLab(lab._id)}
                        className={`px-6 py-3 rounded-md transition-all whitespace-nowrap 
                        text-sm font-semibold
                        ${selectedLabId === lab._id
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-600 bg-white hover:bg-blue-50 border border-slate-200'
                            }`}
                    >
                        {lab.labCode}
                    </button>
                ))}
            </div>

            {/* Subtitle or Active Lab Details */}
            {labs.find(l => l._id === selectedLabId) && (
                <div className="mt-4 px-4 flex items-center animate-fadeIn">
                    <div className="w-1 h-1 rounded-full bg-blue-500 mr-2"></div>
                    <span className="text-sm font-medium text-slate-500">
                        {labs.find(l => l._id === selectedLabId).labName} • Block {labs.find(l => l._id === selectedLabId).block}
                    </span>
                </div>
            )}
        </div>
    );
};

export default LabNavBar;
