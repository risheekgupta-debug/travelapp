import React from 'react';
import { OfflineMapInstructions } from '../types';
import { MapDownloadIcon } from './icons/MapDownloadIcon';
import { GooglePlayIcon } from './icons/GooglePlayIcon';
import { AppleIcon } from './icons/AppleIcon';

interface OfflineMapsInfoProps {
  instructions: OfflineMapInstructions;
}

const InstructionSet: React.FC<{ title: string, steps: string[], icon: React.ReactNode }> = ({ title, steps, icon }) => (
    <div>
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
            {icon}
            {title}
        </h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600 dark:text-slate-400">
            {steps.map((step, index) => <li key={index}>{step}</li>)}
        </ol>
    </div>
);


const OfflineMapsInfo: React.FC<OfflineMapsInfoProps> = ({ instructions }) => {
  if (!instructions) return null;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <MapDownloadIcon className="w-6 h-6 mr-3 text-sky-500" />
            Offline Maps Guide
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Navigate without using data by downloading maps ahead of time. Here’s how to do it in Google Maps:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InstructionSet 
                title="For Android"
                steps={instructions.androidSteps}
                icon={<GooglePlayIcon className="w-5 h-5" />}
            />
            <InstructionSet 
                title="For iOS"
                steps={instructions.iosSteps}
                icon={<AppleIcon className="w-5 h-5" />}
            />
        </div>
    </div>
  );
};

export default OfflineMapsInfo;