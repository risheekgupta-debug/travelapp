import React from 'react';
import { VisaInfo as VisaInfoType } from '../types';
import { PassportIcon } from './icons/PassportIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface VisaInfoProps {
  info: VisaInfoType;
}

const VisaInfo: React.FC<VisaInfoProps> = ({ info }) => {
  if (!info || (!info.officeInfo && !info.documents?.length)) return null;
  
  const isUrl = info.officeInfo.startsWith('http');

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <PassportIcon className="w-6 h-6 mr-3 text-sky-500" />
            Visa Information
        </h2>
        <div className="space-y-4">
            <div>
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-1">Application Center</h3>
                {isUrl ? (
                     <a href={info.officeInfo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-sky-600 dark:text-sky-400 hover:underline">
                        Find nearest embassy/consulate
                        <ExternalLinkIcon className="w-4 h-4"/>
                    </a>
                ) : (
                    <p className="text-sm text-slate-600 dark:text-slate-400">{info.officeInfo}</p>
                )}
            </div>
             {info.documents && info.documents.length > 0 && (
                <div>
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-2">Common Documents:</h3>
                    <ul className="space-y-1.5">
                        {info.documents.map((item, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
             )}
            <div>
                 <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-1">Approval Timeline</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400">{info.timeline}</p>
            </div>
        </div>
    </div>
  );
};

export default VisaInfo;