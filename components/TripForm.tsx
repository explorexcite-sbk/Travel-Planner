
import React, { useState } from 'react';
import { TripRequest, LocationCategory, TravelPurpose, TransportMode } from '../types';

interface TripFormProps {
  onSubmit: (request: TripRequest) => void;
  isLoading: boolean;
}

const CATEGORIES: LocationCategory[] = [
  'Religious & Heritage', 'Family & Kids', 'Urban & Modern', 
  'Historical', 'Nature & Wildlife', 'Shopping & Local Markets', 
  'Food & Nightlife', 'Art & Culture'
];

const SUGGESTED_DESTINATIONS = [
  'Mysuru', 'Bengaluru', 'Hampi', 'Gokarna', 'Coorg', 'Ooty', 'Shimla', 'Manali', 'Leh', 'Jaipur', 'Udaipur', 'Varanasi', 'Goa'
];

const TripForm: React.FC<TripFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<TripRequest>({
    origin: 'Bengaluru',
    destination: 'Mysuru',
    startDateTime: '',
    endDateTime: '',
    categories: ['Nature & Wildlife'],
    purposes: ['Content Creation'],
    travelStyle: 'Cinematic',
    isRoundTrip: true,
    modeOfTransport: 'Cab'
  });

  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false);
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDateTime || !formData.endDateTime) {
      alert("Please define the production window.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="bg-white dark:bg-[#111313] border border-[#3d4444]/10 dark:border-white/5 p-8 rounded-[2.5rem] shadow-2xl space-y-8 transition-all">
      <div className="flex items-center gap-4 border-b border-[#3d4444]/5 dark:border-white/5 pb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-[#99d5ca] to-[#f7e79c] rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-[#99d5ca]/20 rotate-3">📋</div>
        <div>
          <h2 className="text-xl font-space font-bold text-[#3d4444] dark:text-white tracking-tight">Travel Planner</h2>
          <p className="text-[10px] text-[#3d4444]/40 dark:text-white/40 font-black uppercase tracking-widest">Grounding Engine v2.5</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="text-[10px] font-black text-[#3d4444]/40 dark:text-white/40 uppercase tracking-widest ml-1 mb-1 block">Start Location</label>
            <input
              type="text"
              onFocus={() => setShowOriginSuggestions(true)}
              onBlur={() => setTimeout(() => setShowOriginSuggestions(false), 200)}
              className="w-full bg-[#fdf8f4]/50 dark:bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#99d5ca]/50 text-white font-bold"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
            />
            {showOriginSuggestions && (
              <div className="absolute z-50 top-full mt-2 w-full bg-[#1a1c1c] border border-white/5 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2">
                {SUGGESTED_DESTINATIONS.map(city => (
                  <button key={city} type="button" onClick={() => setFormData({...formData, origin: city})} className="w-full text-left px-4 py-2 hover:bg-[#99d5ca]/10 rounded-xl text-xs font-bold text-white/60">{city}</button>
                ))}
              </div>
            )}
          </div>
          <div className="relative">
            <label className="text-[10px] font-black text-[#3d4444]/40 dark:text-white/40 uppercase tracking-widest ml-1 mb-1 block">Destination</label>
            <input
              type="text"
              onFocus={() => setShowDestSuggestions(true)}
              onBlur={() => setTimeout(() => setShowDestSuggestions(false), 200)}
              className="w-full bg-[#fdf8f4]/50 dark:bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#99d5ca]/50 text-white font-bold"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            />
             {showDestSuggestions && (
              <div className="absolute z-50 top-full mt-2 w-full bg-[#1a1c1c] border border-white/5 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2">
                {SUGGESTED_DESTINATIONS.map(city => (
                  <button key={city} type="button" onClick={() => setFormData({...formData, destination: city})} className="w-full text-left px-4 py-2 hover:bg-[#99d5ca]/10 rounded-xl text-xs font-bold text-white/60">{city}</button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Arrival</label>
            <input
              type="datetime-local"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none text-white font-bold"
              value={formData.startDateTime}
              onChange={(e) => setFormData({ ...formData, startDateTime: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Departure</label>
            <input
              type="datetime-local"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none text-white font-bold"
              value={formData.endDateTime}
              onChange={(e) => setFormData({ ...formData, endDateTime: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Mode of Transport</label>
          <div className="grid grid-cols-3 gap-2">
            {(['Cab', 'Bike', 'Self-Driven Car'] as TransportMode[]).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => setFormData({...formData, modeOfTransport: mode})}
                className={`py-3 rounded-xl text-[10px] font-black uppercase transition-all border ${
                  formData.modeOfTransport === mode 
                  ? 'bg-[#99d5ca] text-black border-[#99d5ca]' 
                  : 'bg-white/5 border-white/10 text-white/40'
                }`}
              >
                {mode === 'Cab' ? '🚕' : mode === 'Bike' ? '🏍️' : '🚘'}
                <span className="block mt-1">{mode}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Focus Areas</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setFormData(prev => ({
                  ...prev,
                  categories: prev.categories.includes(cat) ? prev.categories.filter(c => c !== cat) : [...prev.categories, cat]
                }))}
                className={`px-3 py-2 rounded-xl text-[9px] font-black border transition-all ${
                  formData.categories.includes(cat) ? 'bg-[#f7e79c] text-black' : 'bg-white/5 border-white/10 text-white/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-5 rounded-3xl font-space font-black text-xs tracking-[0.3em] uppercase transition-all shadow-2xl flex items-center justify-center gap-3 ${
            isLoading ? 'bg-slate-800 text-slate-500' : 'bg-[#99d5ca] text-black hover:scale-[1.02]'
          }`}
        >
          {isLoading ? 'Architecting...' : 'Build Production Map'}
        </button>
      </form>
    </div>
  );
};

export default TripForm;