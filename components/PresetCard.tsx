import React from 'react';

interface PresetCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
}

const PresetCard: React.FC<PresetCardProps> = ({ icon, title, description, onClick }) => {
    return (
        <button
            onClick={onClick}
            className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm text-left w-full hover:shadow-md transition-shadow duration-300 border border-slate-200 dark:border-slate-700"
        >
            <div className="flex items-center gap-4">
                <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">
                    {icon}
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">{title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
                </div>
            </div>
        </button>
    );
};

export default PresetCard;