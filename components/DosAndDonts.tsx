import React from 'react';
import { DosAndDonts as DosAndDontsType } from '../types';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface DosAndDontsProps {
  info: DosAndDontsType;
}

const DosAndDonts: React.FC<DosAndDontsProps> = ({ info }) => {
  if (!info || (!info.dos?.length && !info.donts?.length)) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <ClipboardListIcon className="w-6 h-6 mr-3 text-sky-500" />
            Cultural Do's & Don'ts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
                <h3 className="font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-2">Do...</h3>
                <ul className="space-y-2">
                    {info.dos.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <CheckCircleIcon className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                            <span className="text-slate-700 dark:text-slate-300">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                 <h3 className="font-bold text-lg text-red-600 dark:text-red-400 mb-2">Don't...</h3>
                 <ul className="space-y-2">
                    {info.donts.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                             <XCircleIcon className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                             <span className="text-slate-700 dark:text-slate-300">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};

export default DosAndDonts;
