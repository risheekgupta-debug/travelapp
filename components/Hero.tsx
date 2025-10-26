import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center py-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
        SVNTISVN <span className="text-sky-600 dark:text-sky-400">TRAVEL PLANNER</span>
      </h1>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-600 dark:text-slate-400">
        TRAVEL WITH TRUST
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
        Plan your next adventure effortlessly. Tell us your travel preferences, and our AI will generate a personalized itinerary just for you.
      </p>
    </div>
  );
};

export default Hero;
