import React from 'react';
import { CustomsInfo as CustomsInfoType } from '../types';
import { SuitcaseCrossIcon } from './icons/SuitcaseCrossIcon';
import { LightbulbIcon } from './icons/LightbulbIcon';

interface CustomsInfoProps {
  info: CustomsInfoType;
}

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="border-t border-slate-200 dark:border-slate-700/50 py-2">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{value}</p>
    </div>
);

const CustomsInfo: React.FC<CustomsInfoProps> = ({ info }) => {
  if (!info) return null;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <SuitcaseCrossIcon className="w-6 h-6 mr-3 text-sky-500" />
            Customs Information
        </h2>
        <div className="space-y-2">
            <InfoRow label="Allowance" value={info.allowance} />
            <InfoRow label="Restrictions" value={info.restrictions} />
            {info.tip && (
                <div className="bg-sky-50 dark:bg-sky-900/50 p-3 rounded-lg mt-2 flex items-start gap-2 text-xs">
                    <LightbulbIcon className="w-4 h-4 text-sky-500 shrink-0 mt-0.5"/>
                    <div>
                        <span className="font-bold text-sky-800 dark:text-sky-300">Tip: </span>
                        <span className="text-sky-700 dark:text-sky-400">{info.tip}</span>
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};

export default CustomsInfo;
