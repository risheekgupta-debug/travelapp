
import React, { useState, useRef, useEffect } from 'react';
import { Activity } from '../types';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface SuggestedActivitiesProps {
  activities: Activity[];
  currency: string;
  daysCount: number;
  onAddActivity: (activity: Activity, day: number) => void;
}

const useOutsideClick = (ref: React.RefObject<HTMLElement>, callback: () => void) => {
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                callback();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, callback]);
};

const SuggestedActivityCard: React.FC<{ activity: Activity, currency: string, daysCount: number, onAddActivity: (activity: Activity, day: number) => void }> = 
({ activity, currency, daysCount, onAddActivity }) => {
    const [isAdding, setIsAdding] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    useOutsideClick(wrapperRef, () => setIsAdding(false));

    const handleAddClick = (day: number) => {
        onAddActivity(activity, day);
        setIsAdding(false);
    }
    
    return (
        <div ref={wrapperRef} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 relative">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{activity.name}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{activity.description}</p>
            
            <div className="flex items-center justify-between text-xs pt-2 mt-2 border-t border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                {activity.bookingLink ? (
                     <a href={activity.bookingLink} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline dark:text-sky-400 dark:hover:text-sky-300 font-medium flex items-center gap-1">
                        Book Online <ExternalLinkIcon className="w-3 h-3"/>
                    </a>
                ) : <div />}
                <span className="font-semibold">{activity.estimatedCostLocal > 0 ? `${activity.estimatedCostLocal.toLocaleString()} ${currency}` : 'Free'}</span>
            </div>
            
            <div className="mt-3 text-right">
                {!isAdding ? (
                    <button onClick={() => setIsAdding(true)} className="px-3 py-1 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-700 transition-colors">
                        Add to Day...
                    </button>
                ) : (
                    <div className="flex items-center gap-2 justify-end">
                       <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Add to:</span>
                       {Array.from({ length: daysCount }, (_, i) => i + 1).map(day => (
                           <button 
                             key={day} 
                             onClick={() => handleAddClick(day)}
                             className="w-7 h-7 text-xs font-bold rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-500 hover:text-white transition-colors"
                           >
                            {day}
                           </button>
                       ))}
                    </div>
                )}
            </div>
        </div>
    );
};


const SuggestedActivities: React.FC<SuggestedActivitiesProps> = ({ activities, currency, daysCount, onAddActivity }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <LightbulbIcon className="w-6 h-6 mr-3 text-sky-500" />
            Suggested Activities
        </h2>
        <div className="space-y-3 max-h-[calc(100vh-14rem)] overflow-y-auto pr-2">
            {activities.map((activity, index) => (
                <SuggestedActivityCard 
                    key={index}
                    activity={activity}
                    currency={currency}
                    daysCount={daysCount}
                    onAddActivity={onAddActivity}
                />
            ))}
        </div>
    </div>
  )
}

export default SuggestedActivities;
