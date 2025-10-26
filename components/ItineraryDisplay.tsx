import React, { useState } from 'react';
import { ItineraryPlan } from '../types';
import { MapPinIcon } from './icons/MapPinIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { UsersIcon } from './icons/UsersIcon';
import { CurrencyIcon } from './icons/CurrencyIcon';
import { PieChartIcon } from './icons/PieChartIcon';
import { HomeIcon } from './icons/HomeIcon';
import { ForkKnifeIcon } from './icons/ForkKnifeIcon';
import { CameraIcon } from './icons/CameraIcon';
import { PaperPlaneIcon } from './icons/PaperPlaneIcon';
import { WalkIcon } from './icons/WalkIcon';
import { BuildingIcon } from './icons/BuildingIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { QuoteIcon } from './icons/QuoteIcon';
import { BookmarkIcon } from './icons/BookmarkIcon';
import { SaveIcon } from './icons/SaveIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { EditIcon } from './icons/EditIcon';
import { ShareIcon } from './icons/ShareIcon';
import NearbyAttractions from './NearbyAttractions';
import { DAY_COLORS } from '../constants';
import ShareModal from './ShareModal';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { MapIcon } from './icons/MapIcon';
import ActivityMap from './ActivityMap';

interface ItineraryDisplayProps {
  itinerary: ItineraryPlan;
  onSave: () => void;
  isSaved: boolean;
  onItineraryChange: (updatedItinerary: ItineraryPlan) => void;
  ratesLoading: boolean;
  inrRate: number | null;
  isDomestic: boolean;
  onExport: () => void;
  isExporting: boolean;
}

const getActivityIcon = (type: string) => {
    const lowerCaseType = type.toLowerCase();
    const iconProps = { className: "w-5 h-5 text-slate-500 dark:text-slate-400" };
    if (lowerCaseType.includes('accommodation') || lowerCaseType.includes('hotel')) return <HomeIcon {...iconProps} />;
    if (lowerCaseType.includes('food') || lowerCaseType.includes('dining') || lowerCaseType.includes('restaurant') || lowerCaseType.includes('meal')) return <ForkKnifeIcon {...iconProps} />;
    if (lowerCaseType.includes('activity') || lowerCaseType.includes('tour') || lowerCaseType.includes('sightseeing') || lowerCaseType.includes('museum') || lowerCaseType.includes('park')) return <CameraIcon {...iconProps} />;
    if (lowerCaseType.includes('travel') || lowerCaseType.includes('transport') || lowerCaseType.includes('flight')) return <PaperPlaneIcon {...iconProps} />;
    if (lowerCaseType.includes('walk') || lowerCaseType.includes('hike')) return <WalkIcon {...iconProps} />;
    return <BuildingIcon {...iconProps} />;
};

const costCategoryColors: { [key: string]: string } = {
    'Flights': 'bg-sky-500',
    'Accommodation': 'bg-emerald-500',
    'Food': 'bg-amber-500',
    'Activities': 'bg-rose-500',
    'Inter-destination Travel': 'bg-violet-500',
    'default': 'bg-slate-500',
};

const getCategoryColor = (category: string) => {
    return costCategoryColors[category] || costCategoryColors.default;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({
  itinerary,
  onSave,
  isSaved,
  onItineraryChange,
  ratesLoading,
  inrRate,
  isDomestic,
  onExport,
  isExporting,
}) => {
    const [editingTitle, setEditingTitle] = useState(false);
    const [title, setTitle] = useState(itinerary.tripTitle);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [expandedActivities, setExpandedActivities] = useState<string[]>([]);
    const [activeMapDay, setActiveMapDay] = useState<number | null>(null);

    const handleToggleActivityDetails = (dayIndex: number, activityIndex: number) => {
        const activityId = `${dayIndex}-${activityIndex}`;
        setExpandedActivities(prev => {
            if (prev.includes(activityId)) {
                return prev.filter(id => id !== activityId);
            } else {
                return [...prev, activityId];
            }
        });
    };

    const handleToggleMap = (dayIndex: number) => {
        setActiveMapDay(prev => (prev === dayIndex ? null : dayIndex));
    };

    const formatDualPrice = (localAmount: number) => {
        if (isDomestic) {
            return <>₹{Math.round(localAmount).toLocaleString()}</>;
        }
        
        const localFormatted = (
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {Math.round(localAmount).toLocaleString()}
                <span className="text-lg font-semibold ml-1">{itinerary.currencyLocal}</span>
            </span>
        );
        
        if (ratesLoading) {
            return <>{localFormatted} <span className="block text-sm font-medium text-slate-500">(...)</span></>;
        }
        if (inrRate) {
            const inrAmount = Math.round(localAmount * inrRate);
            return (
                <>
                    {localFormatted}
                    <span className="block text-sm font-medium text-slate-500 dark:text-slate-400">
                        ~ ₹{inrAmount.toLocaleString()}
                    </span>
                </>
            );
        }
        return localFormatted;
    };

    const formatDualPriceShort = (localAmount: number) => {
        if (isDomestic) {
             return (
                <span>
                    ₹{Math.round(localAmount).toLocaleString()}
                </span>
            );
        }
        
        const localFormatted = `${Math.round(localAmount).toLocaleString()} ${itinerary.currencyLocal}`;
        
        const inrContent = () => {
            if (ratesLoading) {
                return <span className="block text-xs text-slate-400">(...)</span>;
            }
            if (inrRate) {
                const inrAmount = Math.round(localAmount * inrRate);
                return <span className="block text-xs text-slate-500 dark:text-slate-400">(~₹{inrAmount.toLocaleString()})</span>;
            }
            return null;
        };

        return (
            <span>
                {localFormatted}
                {inrContent()}
            </span>
        );
    }
    
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };
    
    const handleTitleSave = () => {
        const updatedItinerary = { ...itinerary, tripTitle: title };
        onItineraryChange(updatedItinerary);
        setEditingTitle(false);
    };

    const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleTitleSave();
        if (e.key === 'Escape') {
            setTitle(itinerary.tripTitle);
            setEditingTitle(false);
        }
    };
    
  return (
    <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-lg animate-fade-in">
        <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} tripTitle={itinerary.tripTitle} />
        
        {/* Header Section */}
        <header className="border-b border-slate-200 dark:border-slate-700 pb-6 mb-6">
            <div className="flex justify-between items-start gap-4">
                {editingTitle ? (
                    <input
                        type="text"
                        value={title}
                        onChange={handleTitleChange}
                        onBlur={handleTitleSave}
                        onKeyDown={handleTitleKeyDown}
                        className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 bg-transparent border-b-2 border-sky-500 focus:outline-none w-full"
                        autoFocus
                    />
                ) : (
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight flex items-center gap-3">
                        {itinerary.tripTitle}
                        <button onClick={() => setEditingTitle(true)} className="p-1 text-slate-400 hover:text-sky-500">
                            <EditIcon className="w-5 h-5"/>
                        </button>
                    </h1>
                )}
                 <div className="flex items-center gap-2 shrink-0">
                    <button onClick={onSave} className={`px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 transition-colors ${isSaved ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'}`}>
                       {isSaved ? <BookmarkIcon className="w-4 h-4" /> : <SaveIcon className="w-4 h-4" />}
                       {isSaved ? 'Saved' : 'Save'}
                    </button>
                     <button onClick={() => setIsShareModalOpen(true)} className="p-2 text-sm font-semibold rounded-md flex items-center gap-2 transition-colors bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600">
                       <ShareIcon className="w-4 h-4" />
                    </button>
                    <button onClick={onExport} disabled={isExporting} className="px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 transition-colors bg-sky-600 text-white hover:bg-sky-700 disabled:bg-sky-400">
                       <DownloadIcon className="w-4 h-4" />
                       {isExporting ? 'Exporting...' : 'Export PDF'}
                    </button>
                </div>
            </div>
           
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <MapPinIcon className="w-5 h-5 text-sky-500" /> 
                    <span>{itinerary.destination.city}, {itinerary.destination.country}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <CalendarIcon className="w-5 h-5 text-sky-500" /> 
                    <span>{itinerary.durationDays} Days</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <UsersIcon className="w-5 h-5 text-sky-500" /> 
                    <span>{itinerary.numberOfTravelers} Travelers</span>
                </div>
                 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <CurrencyIcon className="w-5 h-5 text-sky-500" /> 
                    <span>{isDomestic ? 'INR' : `${itinerary.currencyLocal} / INR`}</span>
                </div>
            </div>
        </header>

        {/* Cost Breakdown */}
        <section className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
             <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-sky-500"/>
                Budget Overview
            </h2>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Total Estimated Cost (Activities)</p>
                </div>
                <div className="text-right">
                    <div className="leading-tight">
                        {formatDualPrice(itinerary.totalEstimatedCostLocal)}
                    </div>
                </div>
            </div>
            {itinerary.perPersonCosts && itinerary.perPersonCosts.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">Cost Breakdown (per person)</h3>
                    <div className="space-y-3">
                        {itinerary.perPersonCosts.map((cost, index) => {
                            const totalPerPerson = itinerary.perPersonCosts.reduce((acc, c) => acc + c.localCurrency, 0);
                            const percentage = totalPerPerson > 0 ? (cost.localCurrency / totalPerPerson) * 100 : 0;
                            return (
                                <div key={index}>
                                    <div className="flex justify-between items-center text-sm mb-1">
                                        <span className="text-slate-600 dark:text-slate-400">{cost.category}</span>
                                        <div className="font-semibold text-slate-700 dark:text-slate-300 text-right">
                                            {formatDualPriceShort(cost.localCurrency)}
                                        </div>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                        <div 
                                            className={`${getCategoryColor(cost.category)} h-2 rounded-full`} 
                                            style={{ width: `${percentage}%` }}
                                            title={`${Math.round(percentage)}%`}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>

        {/* Daily Plan */}
        <section>
             <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">Daily Itinerary</h2>
             <div className="space-y-8">
                {itinerary.days.map((day, dayIndex) => {
                    const hasCoords = day.activities.some(a => a.latitude && a.longitude);
                    return (
                        <div key={day.day}>
                            <div className={`flex items-center justify-between gap-4 p-4 rounded-t-lg bg-gradient-to-r ${DAY_COLORS[dayIndex % DAY_COLORS.length].light} dark:${DAY_COLORS[dayIndex % DAY_COLORS.length].dark}`}>
                                <div className="flex items-center gap-4">
                                    <div className="bg-white/50 dark:bg-black/20 w-12 h-12 flex items-center justify-center rounded-full font-bold text-slate-700 dark:text-slate-200 text-lg">
                                        {day.day}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 dark:text-slate-100 text-lg">Day {day.day}</p>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">{day.theme}</p>
                                    </div>
                                </div>
                                {hasCoords && (
                                     <button
                                        onClick={() => handleToggleMap(dayIndex)}
                                        className={`p-2 rounded-full transition-colors ${activeMapDay === dayIndex ? 'bg-sky-500 text-white' : 'bg-white/50 dark:bg-black/20 text-slate-600 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-black/40'}`}
                                        title={activeMapDay === dayIndex ? "Hide Map" : "View on Map"}
                                        aria-expanded={activeMapDay === dayIndex}
                                    >
                                        <MapIcon className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                            <div className="border-x border-b border-slate-200 dark:border-slate-700 rounded-b-lg p-4">
                                {activeMapDay === dayIndex && <ActivityMap activities={day.activities} />}
                                <div className={`space-y-4 ${activeMapDay === dayIndex ? 'mt-4 border-t border-slate-200 dark:border-slate-700 pt-4' : ''}`}>
                                    {day.activities.map((activity, activityIndex) => {
                                        const activityId = `${dayIndex}-${activityIndex}`;
                                        const isExpanded = expandedActivities.includes(activityId);
                                        const hasDetails = activity.address || activity.phone || activity.bookingLink || activity.insiderTip || (activity.userReviews && activity.userReviews.length > 0);

                                        return (
                                            <div key={activityIndex} className="flex gap-4 items-start">
                                                <div className="mt-1">{getActivityIcon(activity.type)}</div>
                                                <div className="flex-grow">
                                                    <div className="flex justify-between items-baseline">
                                                        <p className="font-bold text-slate-800 dark:text-slate-200">{activity.name}</p>
                                                        <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
                                                        {activity.estimatedCostLocal > 0 ? formatDualPriceShort(activity.estimatedCostLocal) : 'Free'}
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{activity.startTime} - {activity.endTime}</p>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{activity.description}</p>
                                                    
                                                    {hasDetails && (
                                                        <button
                                                            onClick={() => handleToggleActivityDetails(dayIndex, activityIndex)}
                                                            className="flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 mt-2 hover:underline"
                                                            aria-expanded={isExpanded}
                                                        >
                                                            <span>{isExpanded ? 'Hide Details' : 'Show Details'}</span>
                                                            <ChevronDownIcon className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                                        </button>
                                                    )}
                                                    
                                                    {isExpanded && (
                                                        <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg space-y-4">
                                                            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                                                                {activity.address && (
                                                                    <p className="flex items-start gap-2.5">
                                                                        <MapPinIcon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"/> 
                                                                        <span>{activity.address}</span>
                                                                    </p>
                                                                )}
                                                                {activity.phone && (
                                                                    <p className="flex items-start gap-2.5">
                                                                        <PhoneIcon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"/> 
                                                                        <span>{activity.phone}</span>
                                                                    </p>
                                                                )}
                                                                {activity.bookingLink && (
                                                                    <div className="flex items-start gap-2.5">
                                                                        <ExternalLinkIcon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"/>
                                                                        <a href={activity.bookingLink} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline dark:text-sky-400 font-medium">
                                                                            Book Online
                                                                        </a>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {activity.insiderTip && (
                                                                <div className="flex items-start gap-2.5 bg-amber-50 dark:bg-amber-900/40 p-3 rounded-md border-l-4 border-amber-400 dark:border-amber-500">
                                                                    <QuoteIcon className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0"/>
                                                                    <p className="text-sm text-amber-800 dark:text-amber-200"><span className="font-bold">Insider Tip:</span> {activity.insiderTip}</p>
                                                                </div>
                                                            )}

                                                            {activity.userReviews && activity.userReviews.length > 0 && (
                                                                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
                                                                    <h5 className="font-bold text-slate-600 dark:text-slate-300 mb-2 text-sm uppercase tracking-wider">User Reviews</h5>
                                                                    <div className="space-y-3">
                                                                        {activity.userReviews.slice(0, 2).map((review, rIndex) => (
                                                                            <div key={rIndex} className="flex items-start gap-2.5 text-sm italic text-slate-500 dark:text-slate-400">
                                                                                <QuoteIcon className="w-4 h-4 shrink-0 mt-0.5 text-slate-400"/>
                                                                                <p>"{review}"</p>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {itinerary.destination.latitude && itinerary.destination.longitude && day.day === 1 && (
                                        <NearbyAttractions 
                                            latitude={itinerary.destination.latitude}
                                            longitude={itinerary.destination.longitude}
                                            existingActivities={itinerary.days.flatMap(d => d.activities)}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
             </div>
        </section>
    </div>
  );
};

export default ItineraryDisplay;