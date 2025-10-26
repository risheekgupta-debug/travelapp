import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
    onNewTrip: () => void;
    hasItinerary: boolean;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNewTrip, hasItinerary, theme, onToggleTheme }) => {
    return (
        <header className="bg-white dark:bg-slate-800 sticky top-0 z-20 border-b border-slate-200 dark:border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <SparklesIcon className="w-7 h-7 text-sky-500" />
                        <span className="font-bold text-lg text-slate-800 dark:text-slate-200">SVNTISVN TRAVEL PLANNER</span>
                    </div>
                    <div className="flex items-center gap-4">
                       {hasItinerary && (
                            <button 
                                onClick={onNewTrip}
                                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-700 transition-colors"
                            >
                                New Trip
                            </button>
                        )}
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;