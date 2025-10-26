import React from 'react';
import { Activity } from '../types';

interface ActivityMapProps {
  activities: Activity[];
}

const ActivityMap: React.FC<ActivityMapProps> = ({ activities }) => {
  const activitiesWithCoords = activities.filter(a => a.latitude && a.longitude);

  if (activitiesWithCoords.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
        No location data available for this day's activities.
      </div>
    );
  }

  // Calculate bounding box
  const latitudes = activitiesWithCoords.map(a => a.latitude!);
  const longitudes = activitiesWithCoords.map(a => a.longitude!);
  
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);

  // Add some padding to the bounding box
  const latPadding = (maxLat - minLat) * 0.1 || 0.01;
  const lonPadding = (maxLon - minLon) * 0.1 || 0.01;

  const bbox = [
    minLon - lonPadding,
    minLat - latPadding,
    maxLon + lonPadding,
    maxLat + latPadding,
  ].join(',');

  const markers = activitiesWithCoords.map(a => `marker=${a.latitude},${a.longitude}`).join('&');

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&${markers}`;

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden aspect-video animate-fade-in">
      <iframe
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapUrl}
        title="Activity Map"
        style={{ border: 0 }}
      ></iframe>
    </div>
  );
};

export default ActivityMap;