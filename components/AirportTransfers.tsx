import React from 'react';
import { AirportTransferOption } from '../types';
import { ShuttleIcon } from './icons/ShuttleIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface AirportTransfersProps {
  options: AirportTransferOption[];
  localCurrency: string;
  inrRate: number | null;
  ratesLoading: boolean;
  isDomestic: boolean;
}

const AirportTransfers: React.FC<AirportTransfersProps> = ({ options, localCurrency, inrRate, ratesLoading, isDomestic }) => {
  if (!options || options.length === 0) {
    return null;
  }

  const formatPriceRange = (min: number, max: number) => {
    if (isDomestic) {
      return `₹${min.toLocaleString()} - ₹${max.toLocaleString()}`;
    }
    
    const localRange = `${min.toLocaleString()} - ${max.toLocaleString()} ${localCurrency}`;
    
    if (ratesLoading) {
      return (
        <span className="text-right">
          {localRange}
          <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal">
            (...)
          </span>
        </span>
      );
    }

    if (inrRate === null) {
      return localRange;
    }

    const inrMin = Math.round(min * inrRate).toLocaleString();
    const inrMax = Math.round(max * inrRate).toLocaleString();
    return (
      <span className="text-right">
        {localRange}
        <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal">
          {`(~₹${inrMin} - ~₹${inrMax})`}
        </span>
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <ShuttleIcon className="w-6 h-6 mr-3 text-sky-500" />
            Airport Transfer
        </h2>
        <div className="space-y-4">
            {options.map((option, index) => (
                <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{option.type}</h3>
                        <div className="text-right shrink-0 ml-2">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                {formatPriceRange(option.estimatedCostMinLocal, option.estimatedCostMaxLocal)}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{option.estimatedTime}</p>
                        </div>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{option.description}</p>
                    {option.bookingLink && (
                        <a href={option.bookingLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline mt-2">
                            Book Now <ExternalLinkIcon className="w-3 h-3"/>
                        </a>
                    )}
                </div>
            ))}
        </div>
    </div>
  )
};

export default AirportTransfers;