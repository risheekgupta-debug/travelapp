import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ItineraryForm from './components/ItineraryForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import Hero from './components/Hero';
import { TripInput, ItineraryPlan, Activity } from './types';
import { generateItinerary } from './services/geminiService';
import { getSavedItineraries, persistSavedItineraries } from './services/storageService';
import { fetchRates } from './services/currencyService';
import SavedItineraries from './components/SavedItineraries';
import SuggestedActivities from './components/SuggestedActivities';
import LocalAppsDisplay from './components/LocalAppsDisplay';
import LocalPhrases from './components/LocalPhrases';
import MustDo from './components/MustDo';
import MustBuy from './components/MustBuy';
import MustTry from './components/MustTry';
import LocalSimInfo from './components/LocalSimInfo';
import WeatherForecast from './components/WeatherForecast';
import FlightOptions from './components/FlightOptions';
import HotelOptions from './components/HotelOptions';
import AirportTransfers from './components/AirportTransfers';
import DosAndDonts from './components/DosAndDonts';
import CustomsInfo from './components/CustomsInfo';
import PresetCard from './components/PresetCard';
import { ClockIcon } from './components/icons/ClockIcon';
import { LuggageIcon } from './components/icons/LuggageIcon';
import { PaperPlaneIcon } from './components/icons/PaperPlaneIcon';
import PackingList from './components/PackingList';
import TravelInsuranceInfo from './components/TravelInsuranceInfo';
import VisaInfo from './components/VisaInfo';
import OfflineMapsInfo from './components/OfflineMapsInfo';
import PdfLayout from './components/PdfLayout';
import { exportToPdf } from './services/pdfService';
import { SparklesIcon } from './components/icons/SparklesIcon';

/**
 * Formats a numeric amount into a currency string based on the currency code.
 * Handles INR with a '₹' prefix and other currencies with a code suffix.
 * Gracefully handles null or undefined amounts by returning an empty string.
 * @param amount The numeric amount to format. Can be null or undefined.
 * @param currency The 3-letter currency code (e.g., 'INR', 'USD').
 * @returns A formatted currency string (e.g., "₹1,500", "1,500 USD"), or an empty string.
 */
const formatCurrency = (amount: number | null | undefined, currency: string): string => {
  if (amount === null || amount === undefined) {
    return '';
  }

  const roundedAmount = Math.round(amount);

  if (currency === 'INR') {
    return `₹${roundedAmount.toLocaleString('en-IN')}`;
  } else {
    return `${roundedAmount.toLocaleString()} ${currency}`;
  }
};


const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryPlan | null>(null);
  const [savedItineraries, setSavedItineraries] = useState<ItineraryPlan[]>([]);
  const [initialFormData, setInitialFormData] = useState<Partial<TripInput> | undefined>();
  
  const [inrRate, setInrRate] = useState<number | null>(null);
  const [ratesLoading, setRatesLoading] = useState(false);
  
  const [isExporting, setIsExporting] = useState(false);
  const [isAppEntered, setIsAppEntered] = useState(false);


  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
        const storedTheme = window.localStorage.getItem('theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            return storedTheme;
        }
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  useEffect(() => {
    setSavedItineraries(getSavedItineraries());
  }, []);

  const currencyLocal = itinerary?.currencyLocal;
  useEffect(() => {
    // Only fetch rates if the local currency is defined and is NOT INR (for international trips)
    if (currencyLocal && currencyLocal !== 'INR') {
        const loadRates = async () => {
            setRatesLoading(true);
            try {
                const fetchedRates = await fetchRates(currencyLocal);
                setInrRate(fetchedRates ? fetchedRates['INR'] : null);
            } catch (error) {
                console.error("Failed to fetch exchange rates:", error);
                setInrRate(null);
            } finally {
                setRatesLoading(false);
            }
        };
        loadRates();
    } else {
        // For domestic (INR) trips or when no itinerary is loaded, reset rates.
        setInrRate(null);
        setRatesLoading(false);
    }
  }, [currencyLocal]);
  
  useEffect(() => {
    if (isExporting && itinerary) {
      const performExport = async () => {
        // Wait for the DOM to update with the PdfLayout component
        await new Promise(resolve => setTimeout(resolve, 100));
        try {
          await exportToPdf(itinerary.tripTitle.replace(/ /g, '_'));
        } catch (error) {
          console.error("PDF export failed in App component", error);
        } finally {
          setIsExporting(false); // Reset exporting state
        }
      };
      performExport();
    }
  }, [isExporting, itinerary]);

  const handleGenerate = async (data: TripInput) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setInitialFormData(undefined);
    
    const totalDays = data.destinations.reduce((acc, dest) => acc + dest.days, 0);
    const updatedData: TripInput = {
      ...data,
      destination: data.destinations.map(d => d.name).join(', '),
      duration: totalDays,
      people: data.adults + data.children,
    };

    try {
      const result = await generateItinerary(updatedData);
      setItinerary(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveItinerary = () => {
    if (!itinerary) return;
    
    const isAlreadySaved = savedItineraries.some(saved => saved.id === itinerary.id);
    let newSavedItineraries;

    if (isAlreadySaved) {
        newSavedItineraries = savedItineraries.map(saved => 
            saved.id === itinerary.id ? itinerary : saved
        );
    } else {
        newSavedItineraries = [...savedItineraries, itinerary];
    }
    
    setSavedItineraries(newSavedItineraries);
    persistSavedItineraries(newSavedItineraries);
  };
  
  const handleLoadItinerary = (loadedItinerary: ItineraryPlan) => {
    setItinerary(loadedItinerary);
    window.scrollTo(0, 0);
  };

  const handleDeleteItinerary = (itineraryId: string) => {
      const updatedItineraries = savedItineraries.filter(it => it.id !== itineraryId);
      setSavedItineraries(updatedItineraries);
      persistSavedItineraries(updatedItineraries);
  };

  const handleUpdateTitle = (itineraryId: string, newTitle: string) => {
      const updatedItineraries = savedItineraries.map(it => 
          it.id === itineraryId ? { ...it, tripTitle: newTitle } : it
      );
      setSavedItineraries(updatedItineraries);
      persistSavedItineraries(updatedItineraries);

      if (itinerary?.id === itineraryId) {
          setItinerary(prev => prev ? { ...prev, tripTitle: newTitle } : null);
      }
  };
  
  const handleNewTrip = () => {
    setItinerary(null);
    setError(null);
    setInitialFormData(undefined);
  };
  
  const handleItineraryChange = (updatedItinerary: ItineraryPlan) => {
    setItinerary(updatedItinerary);
  };
  
  const handlePackingListChange = (categoryIndex: number, itemIndex: number, checked: boolean) => {
    if (!itinerary || !itinerary.packingList) return;

    // Create a deep copy to avoid direct state mutation
    const newItinerary = JSON.parse(JSON.stringify(itinerary));
    
    newItinerary.packingList[categoryIndex].items[itemIndex].checked = checked;
    
    setItinerary(newItinerary);
  };

  const handleAddActivity = (activity: Activity, dayNumber: number) => {
    if (!itinerary) return;

    const newItinerary = JSON.parse(JSON.stringify(itinerary));
    const dayIndex = newItinerary.days.findIndex((d: { day: number; }) => d.day === dayNumber);
    if (dayIndex !== -1) {
      newItinerary.days[dayIndex].activities.push({
        ...activity,
        startTime: 'N/A',
        endTime: 'N/A',
      });
    }
    
    newItinerary.suggestedActivities = newItinerary.suggestedActivities?.filter(
        (sa: Activity) => sa.name !== activity.name
    );
    
    const addedCost = activity.estimatedCostLocal || 0;
    newItinerary.totalEstimatedCostLocal += addedCost;

    setItinerary(newItinerary);
  };
  
  const isItinerarySaved = itinerary ? savedItineraries.some(saved => saved.id === itinerary.id) : false;
  const isDomestic = itinerary?.currencyLocal === 'INR';

  const presets: { [key: string]: Partial<TripInput> } = {
    family: {
        destinations: [{ name: 'Oahu, Hawaii, USA', days: 7 }],
        adults: 2, children: 2, interests: ['Beaches', 'Nature & Outdoors', 'Relaxation'], travelStyle: 'Relaxed Pace',
    },
    luxury: {
        destinations: [{ name: 'Taormina, Sicily, Italy', days: 5 }],
        adults: 2, children: 0, interests: ['Food', 'History', 'Relaxation', 'Wineries'], budget: 'luxury',
    },
    adventure: {
        destinations: [{ name: 'Patagonia, Chile', days: 10 }],
        adults: 2, children: 0, interests: ['Hiking', 'Adventure', 'Nature & Outdoors', 'Photography'], travelStyle: 'Action-Packed',
    }
  };
  
  const handleEnterApp = () => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
        element.requestFullscreen().catch(err => console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`));
    } else if ((element as any).mozRequestFullScreen) { // Firefox
        (element as any).mozRequestFullScreen();
    } else if ((element as any).webkitRequestFullscreen) { // Chrome, Safari and Opera
        (element as any).webkitRequestFullscreen();
    } else if ((element as any).msRequestFullscreen) { // IE/Edge
        (element as any).msRequestFullscreen();
    }
    setIsAppEntered(true);
  };

  if (!isAppEntered) {
    return (
        <div className="bg-slate-100 dark:bg-slate-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
            <div className="text-center">
                <SparklesIcon className="w-16 h-16 text-sky-500 mx-auto mb-4" />
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                    SVNTISVN <span className="text-sky-600 dark:text-sky-400">TRAVEL PLANNER</span>
                </h1>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-600 dark:text-slate-400">
                    TRAVEL WITH TRUST
                </h2>
                <p className="mt-4 max-w-xl mx-auto text-md text-slate-600 dark:text-slate-400">
                    For the best experience, this planner uses fullscreen mode.
                </p>
                <button
                    onClick={handleEnterApp}
                    className="mt-8 px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-300 dark:focus:ring-sky-800"
                >
                    Enter Planner
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen font-sans text-slate-800 dark:text-slate-200">
        {isExporting && itinerary && <PdfLayout itinerary={itinerary} inrRate={inrRate} />}

        <Header onNewTrip={handleNewTrip} hasItinerary={!!itinerary} theme={theme} onToggleTheme={handleToggleTheme} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {!itinerary && !isLoading && (
              <div className="space-y-12">
                <Hero />
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <PresetCard icon={<ClockIcon className="w-6 h-6 text-slate-500"/>} title="Family Vacation" description="Best of Hawaii for a family." onClick={() => setInitialFormData(presets.family)} />
                    <PresetCard icon={<LuggageIcon className="w-6 h-6 text-slate-500"/>} title="Luxury Escape" description="Five-star hotels in Taormina." onClick={() => setInitialFormData(presets.luxury)} />
                    <PresetCard icon={<PaperPlaneIcon className="w-6 h-6 text-slate-500"/>} title="Adventure Trip" description="10-day trek in Patagonia." onClick={() => setInitialFormData(presets.adventure)} />
                </div>
                <ItineraryForm onGenerate={handleGenerate} isLoading={isLoading} initialData={initialFormData} />
                {savedItineraries.length > 0 && (
                    <SavedItineraries 
                        itineraries={savedItineraries}
                        onLoad={handleLoadItinerary}
                        onDelete={handleDeleteItinerary}
                        onUpdateTitle={handleUpdateTitle}
                    />
                )}
              </div>
            )}
            
            {isLoading && <div className="pt-24"><LoadingSpinner /></div>}
            
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative max-w-2xl mx-auto" role="alert">
                    <strong className="font-bold">Oh no! </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
            
            {itinerary && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 space-y-8">
                        <ItineraryDisplay 
                            itinerary={itinerary} 
                            onSave={handleSaveItinerary}
                            isSaved={isItinerarySaved}
                            onItineraryChange={handleItineraryChange}
                            ratesLoading={ratesLoading}
                            inrRate={inrRate}
                            isDomestic={isDomestic}
                            onExport={() => setIsExporting(true)}
                            isExporting={isExporting}
                        />
                         {itinerary.flightOptions && <FlightOptions options={itinerary.flightOptions} localCurrency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                         {itinerary.accommodationOptions && <HotelOptions options={itinerary.accommodationOptions} localCurrency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                    </div>
                    <aside className="space-y-8 lg:sticky lg:top-24">
                        {itinerary.destination.latitude && itinerary.destination.longitude && (
                            <WeatherForecast 
                                latitude={itinerary.destination.latitude}
                                longitude={itinerary.destination.longitude}
                                city={itinerary.destination.city}
                            />
                        )}
                        {itinerary.packingList && itinerary.packingList.length > 0 && (
                            <PackingList 
                                items={itinerary.packingList} 
                                onPackingListChange={handlePackingListChange} 
                            />
                        )}
                        {itinerary.mustDo && <MustDo items={itinerary.mustDo} />}
                        {itinerary.suggestedActivities && itinerary.suggestedActivities.length > 0 && (
                            <SuggestedActivities 
                                activities={itinerary.suggestedActivities}
                                currency={itinerary.currencyLocal}
                                daysCount={itinerary.durationDays}
                                onAddActivity={handleAddActivity}
                            />
                        )}
                        {itinerary.mustBuy && <MustBuy items={itinerary.mustBuy} currency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                        {itinerary.mustTry && <MustTry items={itinerary.mustTry} currency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                        {itinerary.localApps && <LocalAppsDisplay suggestions={itinerary.localApps} />}
                        {itinerary.localPhrases && <LocalPhrases phrases={itinerary.localPhrases} />}
                        {itinerary.airportTransferOptions && <AirportTransfers options={itinerary.airportTransferOptions} localCurrency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                        {itinerary.localSimInfo && <LocalSimInfo info={itinerary.localSimInfo} localCurrency={itinerary.currencyLocal} inrRate={inrRate} ratesLoading={ratesLoading} isDomestic={isDomestic} />}
                        {itinerary.dosAndDonts && <DosAndDonts info={itinerary.dosAndDonts} />}
                        {itinerary.customsInfo && <CustomsInfo info={itinerary.customsInfo} />}
                        {itinerary.travelInsurance && <TravelInsuranceInfo info={itinerary.travelInsurance} />}
                        {itinerary.visaInfo && <VisaInfo info={itinerary.visaInfo} />}
                        {itinerary.offlineMapInstructions && <OfflineMapsInfo instructions={itinerary.offlineMapInstructions} />}
                    </aside>
                </div>
            )}
        </main>
    </div>
  );
};

export default App;