import { ItineraryPlan } from '../types';

const STORAGE_KEY = 'ai_travel_planner_itineraries';

export const getSavedItineraries = (): ItineraryPlan[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading saved itineraries from localStorage', e);
    // On error, clear corrupted data to prevent future errors
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
};

export const persistSavedItineraries = (itineraries: ItineraryPlan[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itineraries));
  } catch (e) {
    console.error('Error saving itineraries to localStorage', e);
  }
};
