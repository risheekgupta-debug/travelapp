
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-16 h-16 border-4 border-sky-200 dark:border-sky-800 border-t-sky-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium">Crafting your perfect itinerary...</p>
    </div>
  );
};

export default LoadingSpinner;