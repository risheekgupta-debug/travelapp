

import React, { useState, useEffect, useRef, useId } from 'react';
import { TripInput, DestinationInput } from '../types';
import { FOOD_PREFERENCES, INTERESTS, BUDGET_OPTIONS, TRAVEL_STYLES, CURRENCIES, HOTEL_STAR_RATINGS, HOTEL_AMENITIES } from '../constants';
import { XIcon } from './icons/XIcon';
import { TagIcon } from './icons/TagIcon';
import { ColanderIcon } from './icons/ColanderIcon';
import { HotelStarIcon } from './icons/HotelStarIcon';
import AutocompleteInput from './AutocompleteInput';
import { SparklesIcon } from './icons/SparklesIcon';

interface ItineraryFormProps {
  onGenerate: (data: TripInput) => void;
  isLoading: boolean;
  initialData?: Partial<TripInput>;
}

interface TagSelectorProps {
    title: string;
    icon: React.ReactNode;
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
}

const TagSelector: React.FC<TagSelectorProps> = ({ title, icon, options, selected, onChange }) => {
    const id = useId();
    const handleToggle = (item: string) => {
        const newSelected = selected.includes(item)
            ? selected.filter(i => i !== item)
            : [...selected, item];
        onChange(newSelected);
    };

    return (
        <div>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                {icon} {title}
            </label>
            <div className="flex flex-wrap gap-2">
                {options.map(item => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => handleToggle(item)}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                            selected.includes(item)
                                ? 'bg-sky-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
                        }`}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
};

const ItineraryForm: React.FC<ItineraryFormProps> = ({ onGenerate, isLoading, initialData }) => {
  const defaultFormState: Omit<TripInput, 'endDate' | 'people' | 'destination' | 'duration'> = {
    origin: 'San Francisco, USA',
    destinations: [{ name: 'Tokyo, Japan', days: 5 }],
    startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    adults: 1,
    children: 0,
    budget: 'mid-range',
    travelStyle: 'Moderately Paced',
    currency: 'USD',
    interests: ['History', 'Art & Culture', 'Food'],
    foodPreferences: [],
    constraints: '',
    preferredTransport: ['Public Transport', 'Walking'],
    hotelStarRating: '4',
    hotelAmenities: [],
    optimizeRoute: true,
  };

  const [formData, setFormData] = useState(defaultFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...defaultFormState,
        destinations: initialData.destinations || prev.destinations,
        adults: initialData.adults ?? prev.adults,
        children: initialData.children ?? prev.children,
        budget: initialData.budget || prev.budget,
        travelStyle: initialData.travelStyle || prev.travelStyle,
        interests: initialData.interests || prev.interests,
      }));
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseInt(value, 10) || 0 }));
  };

  const handleDestinationChange = (index: number, field: keyof DestinationInput, value: string | number) => {
    const newDestinations = [...formData.destinations];
    (newDestinations[index] as any)[field] = value;
    setFormData(prev => ({ ...prev, destinations: newDestinations }));
  };

  const addDestination = () => {
    setFormData(prev => ({ ...prev, destinations: [...prev.destinations, { name: '', days: 3 }] }));
  };

  const removeDestination = (index: number) => {
    const newDestinations = formData.destinations.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, destinations: newDestinations }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData as TripInput);
  };
  
  const labelStyles = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";
  const inputStyles = "block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm";

  return (
    <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-xl shadow">
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AutocompleteInput
                id="origin"
                label="Starting From"
                value={formData.origin}
                onChange={(value) => setFormData(prev => ({ ...prev, origin: value }))}
                placeholder="e.g., San Francisco, USA"
            />
            <div className="flex items-end gap-2">
                <div className="flex-grow">
                     <AutocompleteInput
                        id="destination-0"
                        label="Going To"
                        value={formData.destinations[0].name}
                        onChange={(value) => handleDestinationChange(0, 'name', value)}
                        placeholder="e.g., Tokyo, Japan"
                    />
                </div>
                <div className="w-24">
                    <label htmlFor="days-0" className={labelStyles}>Days</label>
                    <input
                        type="number"
                        id="days-0"
                        min="1"
                        value={formData.destinations[0].days}
                        onChange={(e) => handleDestinationChange(0, 'days', parseInt(e.target.value, 10) || 1)}
                        className={inputStyles}
                        required
                    />
                </div>
            </div>
        </div>

        {formData.destinations.slice(1).map((dest, index) => (
            <div key={index + 1} className="flex items-end gap-2">
              <div className="flex-grow">
                  <AutocompleteInput
                      id={`destination-${index + 1}`}
                      label="Then Go To... (Optional)"
                      value={dest.name}
                      onChange={(value) => handleDestinationChange(index + 1, 'name', value)}
                      placeholder="e.g., Kyoto, Japan"
                  />
              </div>
              <div className="w-24">
                   <label htmlFor={`days-${index + 1}`} className={labelStyles}>Days</label>
                    <input
                      type="number"
                      id={`days-${index + 1}`}
                      min="1"
                      value={dest.days}
                      onChange={(e) => handleDestinationChange(index + 1, 'days', parseInt(e.target.value, 10) || 1)}
                      className={inputStyles}
                      required
                    />
              </div>
              <button type="button" onClick={() => removeDestination(index + 1)} className="p-2 mb-1 text-slate-400 hover:text-red-500"><XIcon className="w-5 h-5"/></button>
            </div>
        ))}

        <div>
            <button type="button" onClick={addDestination} className="text-sm font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300">
                + Add Another Destination
            </button>
        </div>
      
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
                <label htmlFor="startDate" className={labelStyles}>Start Date</label>
                <input type="date" id="startDate" name="startDate" value={formData.startDate} onChange={handleChange} className={inputStyles} required />
            </div>
            <div>
                <label htmlFor="adults" className={labelStyles}>Adults</label>
                <input type="number" id="adults" name="adults" min="1" value={formData.adults} onChange={handleNumericChange} className={inputStyles} />
            </div>
            <div>
                <label htmlFor="children" className={labelStyles}>Children</label>
                <input type="number" id="children" name="children" min="0" value={formData.children} onChange={handleNumericChange} className={inputStyles} />
            </div>
        </div>
        
        {formData.destinations.length > 1 && (
             <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between bg-sky-50 dark:bg-sky-900/40 p-4 rounded-lg">
                    <div className="flex items-start gap-3 pr-4">
                        <SparklesIcon className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                        <div>
                            <label htmlFor="optimizeRoute" className="font-bold text-slate-800 dark:text-slate-200">
                                AI Trip Optimization
                            </label>
                            <p className="text-xs text-slate-600 dark:text-slate-400">Let AI find the smartest route and travel options between your destinations.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                            type="checkbox" 
                            id="optimizeRoute"
                            name="optimizeRoute"
                            checked={formData.optimizeRoute} 
                            onChange={handleChange}
                            className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
                    </label>
                </div>
            </div>
        )}

        {/* --- Advanced Options Separator --- */}
        <div className="border-t border-slate-200 dark:border-slate-700 pt-6 space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="budget" className={labelStyles}>Budget</label>
                  <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={inputStyles}>
                    {BUDGET_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                  </select>
                </div>
                <div>
                    <label htmlFor="travelStyle" className={labelStyles}>Travel Style</label>
                    <select id="travelStyle" name="travelStyle" value={formData.travelStyle} onChange={handleChange} className={inputStyles}>
                      {TRAVEL_STYLES.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="currency" className={labelStyles}>Currency</label>
                    <select id="currency" name="currency" value={formData.currency} onChange={handleChange} className={inputStyles}>
                        {CURRENCIES.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-800 dark:text-slate-200 mb-4">
                    <HotelStarIcon className="w-5 h-5 text-slate-500"/>
                    Hotel Preferences
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                    <div>
                        <label htmlFor="hotelStarRating" className={labelStyles}>Hotel Star Rating</label>
                        <select id="hotelStarRating" name="hotelStarRating" value={formData.hotelStarRating} onChange={handleChange} className={inputStyles}>
                            {HOTEL_STAR_RATINGS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-2">
                         <TagSelector 
                            title="Hotel Amenities" icon={<></>} options={HOTEL_AMENITIES} selected={formData.hotelAmenities || []}
                            onChange={(selected) => setFormData(p => ({...p, hotelAmenities: selected}))}
                        />
                    </div>
                </div>
            </div>

            <TagSelector 
                title="Interests"
                icon={<TagIcon className="w-4 h-4 text-slate-500" />}
                options={INTERESTS}
                selected={formData.interests}
                onChange={(selected) => setFormData(p => ({...p, interests: selected}))}
            />
            
            <TagSelector 
                title="Food Preferences"
                icon={<ColanderIcon className="w-4 h-4 text-slate-500" />}
                options={FOOD_PREFERENCES}
                selected={formData.foodPreferences}
                onChange={(selected) => setFormData(p => ({...p, foodPreferences: selected}))}
            />

            <div>
                <label htmlFor="constraints" className={labelStyles}>Allergies, Constraints, or Other Notes</label>
                <textarea id="constraints" name="constraints" value={formData.constraints} onChange={handleChange} className={inputStyles} rows={3} placeholder="e.g., Peanut allergy, need wheelchair access..."></textarea>
            </div>
        </div>


        <div className="pt-4">
            <button type="submit" disabled={isLoading} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors text-lg">
            {isLoading ? 'Generating...' : 'Generate My Itinerary'}
            </button>
        </div>
        </form>
    </div>
  );
};

export default ItineraryForm;