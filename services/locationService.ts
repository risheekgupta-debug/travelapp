import { NearbyAttraction } from '../types';

interface NominatimResult {
    place_id: number;
    display_name: string;
    type: string;
    lat: string;
    lon: string;
}

export const fetchNearbyAttractions = async (latitude: number, longitude: number): Promise<NearbyAttraction[]> => {
    // Search for tourist attractions within a bounding box of roughly 5km x 5km
    const radiusDegrees = 0.05; 
    const viewBox = `${longitude - radiusDegrees},${latitude + radiusDegrees},${longitude + radiusDegrees},${latitude - radiusDegrees}`;

    const url = `https://nominatim.openstreetmap.org/search?q=tourist+attraction&format=jsonv2&viewbox=${viewBox}&bounded=1&limit=20`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Nominatim API request failed with status ${response.status}`);
        }
        const data: NominatimResult[] = await response.json();
        
        // Map to our simplified type
        return data.map(item => ({
            name: item.display_name.split(',')[0], // Get the primary name from the display_name
            type: item.type,
            latitude: parseFloat(item.lat),
            longitude: parseFloat(item.lon),
        }));
    } catch (error) {
        console.error("Failed to fetch nearby attractions:", error);
        return [];
    }
};
