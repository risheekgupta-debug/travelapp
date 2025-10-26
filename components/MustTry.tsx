import React from 'react';
import { MustTryItem } from '../types';
import { ForkKnifeIcon } from './icons/ForkKnifeIcon';

interface MustTryProps {
  items: MustTryItem[];
  currency: string;
  inrRate: number | null;
  ratesLoading: boolean;
  isDomestic: boolean;
}

const MustTry: React.FC<MustTryProps> = ({ items, currency, inrRate, ratesLoading, isDomestic }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <ForkKnifeIcon className="w-6 h-6 mr-3 text-sky-500" />
            Must-Try Foods
        </h2>
        <div className="space-y-3">
            {items.map((item, index) => (
                <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                     <div className="flex justify-between items-start">
                         <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{item.name}</h3>
                         <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-right">
                            {isDomestic ? `~₹${item.avgPriceLocal.toLocaleString()}` : `${item.avgPriceLocal.toLocaleString()} ${currency}`}
                            {!isDomestic && ratesLoading && (
                                <span className="block font-normal text-slate-500 dark:text-slate-400">
                                    (...)
                                </span>
                            )}
                            {!isDomestic && !ratesLoading && inrRate && (
                                <span className="block font-normal text-slate-500 dark:text-slate-400">
                                    (~₹{Math.round(item.avgPriceLocal * inrRate).toLocaleString()})
                                </span>
                            )}
                         </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.description}</p>
                </div>
            ))}
        </div>
    </div>
  )
};

export default MustTry;