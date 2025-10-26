import React from 'react';
import { PackingListItem } from '../types';
import { BackpackIcon } from './icons/BackpackIcon';

interface PackingListProps {
  items: PackingListItem[];
  onPackingListChange: (categoryIndex: number, itemIndex: number, checked: boolean) => void;
}

const PackingList: React.FC<PackingListProps> = ({ items, onPackingListChange }) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <BackpackIcon className="w-6 h-6 mr-3 text-sky-500" />
            Packing Suggestions
        </h2>
        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {items.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-wide uppercase border-b border-slate-200 dark:border-slate-700 pb-1 mb-2">{category.category}</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                        {category.items.map((item, itemIndex) => 
                            <li key={itemIndex}>
                               <label className="flex items-center gap-2 cursor-pointer group">
                                    <input 
                                        type="checkbox"
                                        checked={item.checked}
                                        onChange={(e) => onPackingListChange(categoryIndex, itemIndex, e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                                    />
                                    <span className={`transition-colors ${item.checked ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100'}`}>
                                        {item.name}
                                    </span>
                               </label>
                            </li>
                        )}
                    </ul>
                </div>
            ))}
        </div>
    </div>
  );
};

export default PackingList;