import React from 'react';
import { TravelInsuranceInfo as TravelInsuranceInfoType } from '../types';
import { ShieldIcon } from './icons/ShieldIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface TravelInsuranceInfoProps {
  info: TravelInsuranceInfoType;
}

const TravelInsuranceInfo: React.FC<TravelInsuranceInfoProps> = ({ info }) => {
  if (!info) return null;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <ShieldIcon className="w-6 h-6 mr-3 text-sky-500" />
            Travel Insurance
        </h2>
        <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">{info.importance}</p>
            <div>
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-2">Key coverage to look for:</h3>
                <ul className="space-y-1.5">
                    {info.coverageTypes.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <a 
                href={info.comparisonLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full inline-flex justify-center items-center gap-2 px-4 py-2 mt-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
            >
                Compare Insurance Options
                <ExternalLinkIcon className="w-4 h-4" />
            </a>
        </div>
    </div>
  );
};

export default TravelInsuranceInfo;