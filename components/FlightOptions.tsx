import React from 'react';
import { FlightOption } from '../types';
import { AirplaneIcon } from './icons/AirplaneIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';


interface FlightOptionsProps {
  options: FlightOption[];
  localCurrency: string;
  inrRate: number | null;
  ratesLoading: boolean;
  isDomestic: boolean;
}

const formatDateTime = (isoString: string) => {
    try {
        const date = new Date(isoString);
        if (isNaN(date.getTime())) {
            // Return fallback if date is invalid
            return { time: 'N/A', day: 'Invalid Date' };
        }
        const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
        const day = date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
        return { time, day };
    } catch (e) {
        return { time: 'N/A', day: 'Invalid Date' };
    }
};

const FlightOptions: React.FC<FlightOptionsProps> = ({ options, localCurrency, inrRate, ratesLoading, isDomestic }) => {
  if (!options || options.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <AirplaneIcon className="w-6 h-6 mr-3 text-sky-500" />
            Flight Options
        </h2>
        <div className="space-y-4">
            {options.map((flight, index) => {
                const departure = formatDateTime(flight.departureTime);
                const arrival = formatDateTime(flight.arrivalTime);
                
                return (
                    <div 
                        key={index} 
                        className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 hover:shadow-md transition-all group"
                    >
                        <div className="grid grid-cols-3 items-center gap-4">
                            {/* Flight Info */}
                            <div className="col-span-2">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{flight.airline}</span>
                                    <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full font-mono">{flight.flightNumber}</span>
                                </div>
                                
                                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                    {/* Departure */}
                                    <div className="text-center">
                                        <p className="font-bold text-lg">{departure.time}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{flight.originAirport.split('(')[1].replace(')','')}</p>
                                    </div>

                                    {/* Line */}
                                    <div className="flex-grow text-center">
                                        <div className="relative">
                                            <hr className="border-slate-300 dark:border-slate-600 border-dashed" />
                                            <ArrowRightIcon className="w-4 h-4 text-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-50 dark:bg-slate-800/50 px-0.5" />
                                        </div>
                                        <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">{flight.duration}</p>
                                    </div>
                                    
                                    {/* Arrival */}
                                    <div className="text-center">
                                         <p className="font-bold text-lg">{arrival.time}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{flight.destinationAirport.split('(')[1].replace(')','')}</p>
                                    </div>
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
                                     <span>{departure.day} &rarr; {arrival.day}</span>
                                     <span>{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}</span>
                                </div>
                                {flight.layoverInfo && <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">Layover: {flight.layoverInfo}</p>}
                            </div>
                            
                            {/* Price and Booking */}
                            <div className="text-right">
                                {isDomestic ? (
                                    <>
                                        <p className="font-extrabold text-xl text-slate-800 dark:text-slate-200">
                                            ₹{Math.round(flight.price).toLocaleString()}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="font-extrabold text-xl text-slate-800 dark:text-slate-200">
                                            {Math.round(flight.price).toLocaleString()}
                                            <span className="text-sm font-semibold ml-1">{localCurrency}</span>
                                        </p>
                                        <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                                            {ratesLoading && (
                                                <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                                                    (...)
                                                </span>
                                            )}
                                            {!ratesLoading && inrRate && (
                                                <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                                                    (~₹{Math.round(flight.price * inrRate).toLocaleString()})
                                                </span>
                                            )}
                                        </div>
                                    </>
                                )}
                                <a 
                                    href={flight.bookingLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded-md transition-colors w-full mt-2"
                                >
                                    <span>Book</span>
                                    <ExternalLinkIcon className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  )
}

export default FlightOptions;