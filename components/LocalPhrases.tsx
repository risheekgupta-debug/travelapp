import React from 'react';
import { LocalPhrase } from '../types';
import { MessageCircleIcon } from './icons/MessageCircleIcon';

interface LocalPhrasesProps {
  phrases: LocalPhrase[];
}

const LocalPhrases: React.FC<LocalPhrasesProps> = ({ phrases }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <MessageCircleIcon className="w-6 h-6 mr-3 text-sky-500" />
            Helpful Local Phrases
        </h2>
        <div className="space-y-2 text-sm max-h-80 overflow-y-auto pr-2">
            {phrases.map((item, index) => (
                <div key={index} className="grid grid-cols-2 gap-2 items-center border-b border-slate-100 dark:border-slate-700/50 py-2">
                    <p className="font-medium text-slate-700 dark:text-slate-300">{item.translation}</p>
                    <p className="text-right text-slate-800 dark:text-slate-200 font-semibold">{item.phrase}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default LocalPhrases;