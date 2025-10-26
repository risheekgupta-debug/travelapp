import React, { useState, useRef, useEffect } from 'react';
import { ItineraryPlan } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { EyeIcon } from './icons/EyeIcon';
import { FolderIcon } from './icons/FolderIcon';

interface SavedItinerariesProps {
  itineraries: ItineraryPlan[];
  onLoad: (itinerary: ItineraryPlan) => void;
  onDelete: (itineraryId: string) => void;
  onUpdateTitle: (itineraryId: string, newTitle: string) => void;
}

const SavedItineraries: React.FC<SavedItinerariesProps> = ({ itineraries, onLoad, onDelete, onUpdateTitle }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingId]);

  if (itineraries.length === 0) {
    return null;
  }
  
  const handleStartEditing = (itinerary: ItineraryPlan) => {
    setEditingId(itinerary.id!);
    setEditingTitle(itinerary.tripTitle);
  };

  const handleCancelEditing = () => {
    setEditingId(null);
    setEditingTitle('');
  };

  const handleSaveEditing = () => {
    if (editingId && editingTitle.trim()) {
      const originalItinerary = itineraries.find(it => it.id === editingId);
      if (originalItinerary && originalItinerary.tripTitle !== editingTitle.trim()) {
        onUpdateTitle(editingId, editingTitle.trim());
      }
    }
    handleCancelEditing();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSaveEditing();
    } else if (e.key === 'Escape') {
      handleCancelEditing();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
        <FolderIcon className="w-6 h-6 mr-3 text-sky-500" />
        Saved Trips
      </h2>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {[...itineraries].reverse().map((it) => (
          <div key={it.id} className="bg-slate-50 dark:bg-slate-700/50 p-3 rounded-lg flex items-center justify-between group hover:bg-sky-50 dark:hover:bg-sky-900/50 transition-colors">
            <div className="overflow-hidden mr-2 flex-grow">
              {editingId === it.id ? (
                <input
                  ref={inputRef}
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  onBlur={handleSaveEditing}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-white dark:bg-slate-600 text-sm font-semibold text-slate-800 dark:text-slate-200 border border-sky-300 dark:border-sky-500 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              ) : (
                <p 
                  className="font-semibold text-slate-800 dark:text-slate-200 text-sm truncate cursor-pointer hover:text-sky-600 dark:hover:text-sky-400" 
                  title={it.tripTitle}
                  onClick={() => handleStartEditing(it)}
                >
                  {it.tripTitle}
                </p>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400">{it.destination.city}, {it.destination.country}</p>
            </div>
            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button onClick={() => onLoad(it)} title="View Itinerary" className="p-1 text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400">
                <EyeIcon className="w-5 h-5" />
              </button>
              <button onClick={() => onDelete(it.id!)} title="Delete Itinerary" className="p-1 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-500">
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedItineraries;