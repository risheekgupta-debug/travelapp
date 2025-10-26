import React from 'react';
import { MustDoItem } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';

interface MustDoProps {
  items: MustDoItem[];
}

const MustDo: React.FC<MustDoProps> = ({ items }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <TrophyIcon className="w-6 h-6 mr-3 text-sky-500" />
            Top 3 Must-Do
        </h2>
        <div className="space-y-4">
            {items.map((item, index) => (
                <div key={index} className="border-l-4 border-sky-500 pl-4">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{item.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.description}</p>
                </div>
            ))}
        </div>
    </div>
  );
};

export default MustDo;
