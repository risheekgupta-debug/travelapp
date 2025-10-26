import React, { useState, useEffect } from 'react';
import { Activity, NearbyAttraction } from '../types';
import { fetchNearbyAttractions } from '../services/locationService';
import { CompassIcon } from './icons/CompassIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

interface NearbyAttractionsProps {
  latitude: number;
  longitude: number;
  existingActivities: Activity[];
}

const NearbyAttractions: React.FC<NearbyAttractionsProps> = ({ latitude, longitude, existingActivities }) => {
  const [attractions, setAttractions] = useState<NearbyAttraction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAttractions = async () => {
      setLoading(true);
      const data = await fetchNearbyAttractions(latitude, longitude);
      
      const existingNames = new Set(existingActivities.map(a => a.name.toLowerCase()));
      
      const uniqueAttractions: NearbyAttraction[] = [];
      const seenNames = new Set<string>();

      for (const item of data) {
        const itemNameLower = item.name.toLowerCase();
        // Avoid duplicates from the API and from the existing itinerary
        if (!seenNames.has(itemNameLower) && !existingNames.has(itemNameLower)) {
          uniqueAttractions.push(item);
          seenNames.add(itemNameLower);
        }
      }

      setAttractions(uniqueAttractions.slice(0, 3)); // Take the top 3 unique attractions
      setLoading(false);
    };

    loadAttractions();
  }, [latitude, longitude, existingActivities]);

  if (loading) {
    return (
        <div className="text-xs text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">Finding nearby spots...</p>
        </div>
    );
  }

  if (attractions.length === 0) {
    return null; // Don't render anything if no attractions were found
  }

  return (
    <div className="mt-6">
        <h4 className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
            <CompassIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            Explore Nearby
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {attractions.map((attraction, index) => (
                <a 
                    key={index} 
                    href={`https://www.google.com/maps?q=${attraction.latitude},${attraction.longitude}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors group"
                >
                    <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 truncate">{attraction.name}</p>
                    <div className="flex items-center justify-between mt-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{attraction.type}</p>
                        <ExternalLinkIcon className="w-3 h-3 text-slate-400 dark:text-slate-500 group-hover:text-sky-500 transition-colors" />
                    </div>
                </a>
            ))}
        </div>
    </div>
  );
};

export default NearbyAttractions;
