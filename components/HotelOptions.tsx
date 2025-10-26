import React from 'react';
import { AccommodationOption } from '../types';
import { BedIcon } from './icons/BedIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { StarIcon } from './icons/StarIcon';
import { WifiIcon } from './icons/WifiIcon';
import { ParkingIcon } from './icons/ParkingIcon';
import { PoolIcon } from './icons/PoolIcon';
import { AirConditionerIcon } from './icons/AirConditionerIcon';
import { BuildingIcon } from './icons/BuildingIcon';


interface HotelOptionsProps {
  options: AccommodationOption[];
  localCurrency: string;
  inrRate: number | null;
  ratesLoading: boolean;
  isDomestic: boolean;
}

const amenityIcons: { [key: string]: React.ReactNode } = {
  'Free Wi-Fi': <WifiIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" title="Free Wi-Fi" />,
  'Parking': <ParkingIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" title="Parking" />,
  'Swimming Pool': <PoolIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" title="Swimming Pool" />,
  'Air Conditioning': <AirConditionerIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" title="Air Conditioning"/>,
  'Restaurant': <BuildingIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" title="Restaurant" />, // Placeholder
};

const HotelOptions: React.FC<HotelOptionsProps> = ({ options, localCurrency, inrRate, ratesLoading, isDomestic }) => {
  if (!options || options.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <BedIcon className="w-6 h-6 mr-3 text-sky-500" />
            Accommodation Options
        </h2>
        <div className="space-y-4">
            {options.map((option, index) => (
                <div 
                    key={index} 
                    className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                        {/* Left Side: Info */}
                        <div className="flex-grow">
                            <div className="flex items-center gap-2">
                                <span className="text-xs bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300 font-medium px-2 py-0.5 rounded-full">{option.type}</span>
                                <div className="flex items-center">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <StarIcon key={i} className={`w-4 h-4 ${i < Math.round(option.rating) ? 'text-yellow-400 fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                                    ))}
                                    <span className="text-xs ml-1 text-slate-500 dark:text-slate-400">({option.rating})</span>
                                </div>
                            </div>
                            <h3 className="font-bold text-slate-800 dark:text-slate-200 mt-1">{option.name}</h3>
                             {option.amenities.length > 0 && (
                                <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                                    {option.amenities.slice(0, 5).map(amenity => (
                                        <div key={amenity} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                                            {amenityIcons[amenity] || <div className="w-4 h-4"/>}
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                             )}
                        </div>
                        {/* Right Side: Price & Booking */}
                        <div className="text-left sm:text-right shrink-0">
                             <p className="font-extrabold text-xl text-slate-800 dark:text-slate-200">
                                {isDomestic ? `₹${Math.round(option.pricePerNight).toLocaleString()}` : Math.round(option.pricePerNight).toLocaleString()}
                                {!isDomestic && <span className="text-sm font-semibold ml-1">{localCurrency}</span>}
                            </p>
                             <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                                <span className="font-normal text-xs text-slate-500 dark:text-slate-400">/ night</span>
                                {!isDomestic && ratesLoading && (
                                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                                        (...)
                                    </span>
                                )}
                                {!isDomestic && !ratesLoading && inrRate && (
                                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                                        (~₹{Math.round(option.pricePerNight * inrRate).toLocaleString()})
                                    </span>
                                )}
                            </p>
                            <a 
                                href={option.bookingLink} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded-md transition-colors w-full sm:w-auto"
                            >
                                <span>Book on {option.provider}</span>
                                <ExternalLinkIcon className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default HotelOptions;