
import React, { useState } from 'react';
import { TripPlan, LocationDetail } from '../types';

interface PlannerDisplayProps {
  plan: TripPlan;
  onRemoveLocation: (id: string) => void;
  onRefine: (feedback: string) => void;
  isRefining: boolean;
}

const PlannerDisplay: React.FC<PlannerDisplayProps> = ({ plan, onRemoveLocation, onRefine, isRefining }) => {
  const [showGroundingHub, setShowGroundingHub] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim()) {
      onRefine(feedback);
      setFeedback('');
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Budget': return 'text-slate-400 border-slate-400/20';
      case 'Moderate': return 'text-blue-400 border-blue-400/20';
      case 'Luxury': return 'text-brand-yellow border-brand-yellow/20';
      default: return 'text-white/40 border-white/10';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'Budget': return '🪙';
      case 'Moderate': return '🛋️';
      case 'Luxury': return '💎';
      default: return '🏨';
    }
  };

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="bg-[#111313] p-10 rounded-[3.5rem] border border-white/5 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[#f7e79c]/10 rounded-full -mr-80 -mt-80 blur-[100px] animate-pulse-slow"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex gap-3 mb-6">
              <span className="bg-[#99d5ca]/10 text-[#99d5ca] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-[#99d5ca]/20">Studio Master Brief</span>
              <span className="bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-white/10">{plan.modeOfTransport} Profile</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-script font-bold text-white mb-6 leading-none">
              {plan.destination} <span className="text-white/10">Timeline</span>
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/40 text-xs font-bold uppercase tracking-[0.2em]">
               <div className="flex items-center gap-2">🛫 {plan.origin}</div>
               <div className="flex items-center gap-2">⏱️ Call: {plan.startTime}</div>
            </div>
          </div>
          <button onClick={() => setShowGroundingHub(!showGroundingHub)} className="p-4 bg-white/5 rounded-2xl hover:bg-[#99d5ca]/10 text-white transition-all border border-white/10">
            📡 Resources
          </button>
        </div>
      </div>

      {showGroundingHub && (
        <div className="bg-[#1a1c1c] rounded-[3rem] p-10 border border-[#99d5ca]/30 animate-in zoom-in">
           <h3 className="text-xl font-space font-bold text-white mb-6">Production Assets</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {(plan.searchGroundingLinks || []).map((link, i) => (
               <a key={i} href={link.uri} target="_blank" rel="noreferrer" className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-[#99d5ca] transition-all">
                 <p className="text-xs font-bold text-white/80 line-clamp-1">{link.title}</p>
                 <span className="text-[9px] text-[#99d5ca] uppercase font-black">Open Resource</span>
               </a>
             ))}
           </div>
        </div>
      )}

      {/* Unified Timeline View */}
      <div className="space-y-24 relative">
        <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#99d5ca] via-[#f7e79c] to-[#99d5ca] opacity-20 hidden md:block"></div>
        
        {(plan.itinerary || []).map((day) => (
          <div key={day.day} className="space-y-12">
            <div className="md:pl-24 relative">
              <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10 inline-flex items-center gap-3 mb-10">
                <span className="text-[10px] font-black text-[#99d5ca] uppercase tracking-[0.4em]">Day {day.day}</span>
                <span className="text-white font-space font-bold">{day.theme}</span>
              </div>

              {/* Enhanced Hotel Options Section */}
              <div className="mb-12">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Base Camp Options</span>
                  <div className="h-px bg-white/5 flex-1"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(day.hotels || []).map((h, i) => (
                    <div key={i} className={`bg-[#111313] border p-6 rounded-[2rem] hover:scale-[1.02] transition-all cursor-pointer group ${h.level === 'Luxury' ? 'border-brand-yellow/10' : 'border-white/5'}`}>
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${getLevelColor(h.level)}`}>
                          {getLevelIcon(h.level)} {h.level === 'Moderate' ? 'Comfort' : h.level}
                        </span>
                        <span className="text-[10px] font-bold text-white/20 group-hover:text-[#99d5ca] transition-colors">Select Base</span>
                      </div>
                      <h5 className="text-lg font-bold text-white mb-2 group-hover:text-brand-yellow transition-colors">{h.name}</h5>
                      <div className="flex items-center gap-3 mb-4 text-[10px] font-bold">
                        <span className="text-white/40">{h.rating} ★</span>
                        <span className="text-[#99d5ca]">{h.priceRange}</span>
                      </div>
                      <p className="text-xs text-white/50 mb-6 leading-relaxed line-clamp-2">{h.notes}</p>
                      <div className="flex flex-wrap gap-2">
                        {h.parkingAvailable && (
                          <span className="text-[8px] bg-[#99d5ca]/10 text-[#99d5ca] px-2 py-1 rounded-full font-black">🅿️ SECURE PARKING</span>
                        )}
                        <span className="text-[8px] bg-white/5 text-white/40 px-2 py-1 rounded-full font-black uppercase">Load-out Ready</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-12">
                {(day.timeline || []).map((item, idx) => {
                  const isMeal = item.category === 'Catering/Meal Break';
                  return (
                    <div key={item.id} className="relative group">
                      <div className="absolute -left-12 top-10 w-2.5 h-2.5 bg-white/20 rounded-full hidden md:block group-hover:bg-[#99d5ca] transition-colors"></div>
                      
                      <div className={`${isMeal ? 'bg-white/5 opacity-80 py-6 px-10' : 'bg-[#111313] p-10'} border border-white/5 rounded-[3rem] shadow-2xl hover:border-[#99d5ca]/20 transition-all`}>
                        <div className="flex flex-col md:flex-row gap-8">
                          {/* Visual Brief Section */}
                          {!isMeal && (
                            <div className="w-full md:w-48 h-48 rounded-[2rem] bg-white/5 border border-white/10 flex-shrink-0 relative overflow-hidden group/image">
                               <img 
                                 src={`https://source.unsplash.com/featured/800x800?${encodeURIComponent(item.imageSearchQuery || item.name)}`} 
                                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                 alt={item.name}
                                 onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                               />
                               <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity">
                                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Visual Ref</span>
                               </div>
                            </div>
                          )}

                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-4">
                                <span className="font-space font-black text-3xl text-[#99d5ca]">{item.startTime}</span>
                                <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{item.category}</span>
                              </div>
                              <button onClick={() => onRemoveLocation(item.id)} className="p-3 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">🗑️</button>
                            </div>

                            <h4 className="text-3xl font-space font-bold text-white mb-3 group-hover:text-[#99d5ca] transition-colors">{item.name}</h4>
                            <p className="text-sm text-white/50 leading-relaxed italic mb-8 border-l-2 border-white/10 pl-4">"{item.storyAngle}"</p>

                            {!isMeal && (
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 border-t border-white/5">
                                <div className="space-y-3">
                                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest block">Shot List</span>
                                  {(item.shots || []).map((s, i) => (
                                    <div key={i} className="text-[10px] text-white/60 font-bold flex gap-2">
                                      <span className="text-[#f7e79c]">[{s.type}]</span> {s.description}
                                    </div>
                                  ))}
                                </div>
                                <div className="space-y-3">
                                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest block">Shorts Ops</span>
                                  {(item.shortsIdeas || []).map((idea, i) => (
                                    <div key={i} className="text-[10px] text-white/40 font-bold"># {idea}</div>
                                  ))}
                                </div>
                                <div className="bg-white/5 p-4 rounded-2xl">
                                   <span className="text-[9px] font-black text-[#99d5ca] uppercase mb-2 block">Drone Protocol</span>
                                   <p className="text-[10px] text-white/40 font-bold">{item.droneLegalStatus}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Transit Connection */}
                      {item.travelTimeToNext && (
                        <div className="h-16 flex items-center md:pl-2 relative">
                           <div className="absolute left-[-11px] top-1/2 -translate-y-1/2 w-2 h-2 border border-[#99d5ca] rounded-full hidden md:block"></div>
                           <div className="bg-white/5 px-4 py-2 rounded-full text-[9px] font-black text-white/40 uppercase tracking-widest ml-6 border border-white/10">
                             {plan.modeOfTransport} Transit: {item.travelTimeToNext}
                           </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Refine Assistant */}
      <div className="sticky bottom-8 z-50 max-w-4xl mx-auto w-full px-4">
        <form onSubmit={handleRefineSubmit} className="bg-[#1a1c1c] border border-white/10 p-4 rounded-[2.5rem] shadow-2xl flex gap-4">
          <input 
            type="text" 
            placeholder="Tweak timeline: 'Add breakfast on Day 2 near Palace' or 'Make it more adventurous'..."
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <button type="submit" className="bg-[#99d5ca] text-black px-8 py-4 rounded-2xl font-black text-xs uppercase hover:scale-105 transition-all">
            {isRefining ? 'Architecting...' : 'Refine Brief'}
          </button>
        </form>
      </div>

      {/* SEO & Gears Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-[#111313] p-10 rounded-[3rem] border border-white/5">
            <h3 className="text-xl font-space font-bold text-white mb-8">SEO Production Hooks</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {(plan.seo?.trendingKeywords || []).map(kw => <span key={kw} className="px-3 py-1 bg-white/5 rounded-lg text-[10px] text-white/50 border border-white/10 uppercase font-black">{kw}</span>)}
            </div>
            <div className="space-y-4">
              {(plan.seo?.suggestedTitles || []).map(t => <p key={t} className="text-xs text-[#99d5ca] font-bold border-l-2 border-[#99d5ca] pl-4 italic">"{t}"</p>)}
            </div>
         </div>
         <div className="bg-[#111313] p-10 rounded-[3rem] border border-white/5">
            <h3 className="text-xl font-space font-bold text-white mb-8">Studio Prep</h3>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-4">
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Gear Loadout</span>
                  {(plan.preProduction?.gear || []).map(g => <div key={g} className="text-[10px] text-white/60 font-bold">• {g}</div>)}
               </div>
               <div className="space-y-4">
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Logistics</span>
                  {(plan.preProduction?.permits || []).map(p => <div key={p} className="text-[10px] text-white/60 font-bold">• {p}</div>)}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default PlannerDisplay;
