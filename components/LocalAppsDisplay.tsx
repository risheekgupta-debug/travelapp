import React from 'react';
import { LocalAppSuggestion } from '../types';
import { SmartphoneIcon } from './icons/SmartphoneIcon';
import { GooglePlayIcon } from './icons/GooglePlayIcon';
import { AppleIcon } from './icons/AppleIcon';


interface LocalAppsDisplayProps {
  suggestions: LocalAppSuggestion[];
}

const LocalAppsDisplay: React.FC<LocalAppsDisplayProps> = ({ suggestions }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <SmartphoneIcon className="w-6 h-6 mr-3 text-sky-500" />
            Helpful Local Apps
        </h2>
        <div className="space-y-4">
            {suggestions.map((app) => (
                <div key={app.appName} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-start">
                         <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{app.appName}</h3>
                         <span className="text-xs bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300 font-medium px-2 py-0.5 rounded-full">{app.category}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 mb-3">{app.description}</p>
                    <div className="flex items-center gap-2">
                        <a href={app.androidLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-slate-700 hover:bg-slate-900 dark:bg-slate-600 dark:hover:bg-slate-500 px-3 py-1.5 rounded-md transition-colors w-full">
                            <GooglePlayIcon className="w-4 h-4" />
                            <span>Play Store</span>
                        </a>
                         <a href={app.iosLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-slate-700 hover:bg-slate-900 dark:bg-slate-600 dark:hover:bg-slate-500 px-3 py-1.5 rounded-md transition-colors w-full">
                            <AppleIcon className="w-4 h-4" />
                            <span>App Store</span>
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default LocalAppsDisplay;