
import React, { useState, useEffect } from 'react';
import { generateTripPlan } from './services/gemini';
import { TripPlan, TripRequest } from './types';
import TripForm from './components/TripForm';
import PlannerDisplay from './components/PlannerDisplay';
import LoadingState from './components/LoadingState';

const App: React.FC = () => {
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [lastRequest, setLastRequest] = useState<TripRequest | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleGenerate = async (request: TripRequest) => {
    setIsLoading(true);
    setError(null);
    setLastRequest(request);
    try {
      const generatedPlan = await generateTripPlan(request);
      setPlan(generatedPlan);
    } catch (err) {
      console.error("Plan Architecting Failed:", err);
      setError("Production engine encountered a logistics failure. Please retry.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (feedback: string) => {
    if (!plan || !lastRequest) return;
    setIsRefining(true);
    try {
      const refinedPlan = await generateTripPlan(lastRequest, plan, feedback);
      setPlan(refinedPlan);
    } catch (err) {
      console.error("Refinement failed:", err);
      // Silent error or toast preferred, but for now we keep state
    } finally {
      setIsRefining(false);
    }
  };

  // Fixed error on line 58: Property 'locations' does not exist on type 'DailyItinerary'.
  // Using 'timeline' as defined in types.ts
  const handleRemoveLocation = (id: string) => {
    if (!plan) return;
    const updatedItinerary = plan.itinerary.map(day => ({
      ...day,
      timeline: day.timeline.filter(loc => loc.id !== id)
    }));
    setPlan({ ...plan, itinerary: updatedItinerary });
  };

  return (
    <div className="min-h-screen bg-[#fdf8f4] dark:bg-[#0a0c0c] text-[#3d4444] dark:text-slate-200 selection:bg-[#99d5ca] selection:text-[#0f1111]">
      <nav className="border-b border-[#3d4444]/10 dark:border-white/5 bg-white/80 dark:bg-black/80 backdrop-blur-3xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#f7e79c] to-[#99d5ca] rounded-2xl rotate-12 blur-[1px]"></div>
                 <span className="relative z-10 font-script font-black text-3xl text-[#0f1111]">TP</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-script font-bold tracking-tight text-[#3d4444] dark:text-white">Travel Planner</span>
                <span className="text-[8px] font-black uppercase tracking-[0.4em] opacity-30">Production Studio</span>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="hidden md:flex gap-8 items-center">
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="text-white/30 hover:text-[#99d5ca] transition-colors">YouTube</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-white/30 hover:text-[#f7e79c] transition-colors">Instagram</a>
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-3.5 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10"
              >
                {isDarkMode ? '🌞' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="sticky top-40 space-y-8">
              <TripForm onSubmit={handleGenerate} isLoading={isLoading} />
              <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-2.5 h-2.5 bg-[#99d5ca] rounded-full animate-pulse shadow-[0_0_10px_#99d5ca]"></div>
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Production Studio Sync</span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed font-bold italic">
                  "Architecture is the foundation of cinematic storytelling. Our engine ensures your logistics match your creative vision."
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {isLoading ? (
              <LoadingState />
            ) : error ? (
              <div className="bg-rose-500/5 border border-rose-500/20 p-16 rounded-[4rem] text-center shadow-2xl">
                <div className="w-20 h-20 bg-rose-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 text-4xl">⚠️</div>
                <h3 className="text-3xl font-space font-bold text-white mb-4">Brief Construction Error</h3>
                <p className="text-white/40 mb-10 max-w-sm mx-auto font-medium">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/10"
                >
                  Retry Interface
                </button>
              </div>
            ) : plan ? (
              <PlannerDisplay 
                plan={plan} 
                onRemoveLocation={handleRemoveLocation} 
                onRefine={handleRefine}
                isRefining={isRefining}
              />
            ) : (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-center bg-white/5 border border-dashed border-white/10 rounded-[4rem] p-16 group transition-all hover:border-[#99d5ca]/40">
                <div className="relative w-32 h-32 mb-10 group-hover:scale-110 transition-transform duration-700 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#f7e79c] rounded-full rotate-45 blur-2xl opacity-20 animate-pulse"></div>
                    <div className="absolute inset-0 bg-[#99d5ca] rounded-full -rotate-12 blur-2xl opacity-20"></div>
                    <span className="text-6xl relative z-10">🧭</span>
                </div>
                <h2 className="text-5xl font-script font-bold text-white mb-6">Initiate Production</h2>
                <p className="text-white/40 max-w-sm mx-auto mb-12 text-lg leading-relaxed font-medium">
                  Enter your mission parameters to the left. We'll crawl the lifestyle circuits to build your cinematic roadmap.
                </p>
                <div className="flex gap-4">
                  <div className="px-8 py-3 bg-white/5 rounded-full text-[9px] font-black text-white/30 uppercase tracking-[0.3em] border border-white/5">Logistics Optimized</div>
                  <div className="px-8 py-3 bg-white/5 rounded-full text-[9px] font-black text-white/30 uppercase tracking-[0.3em] border border-white/5">SEO Grounded</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-white/5 py-24 mt-32 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 text-center space-y-8">
          <div className="text-4xl font-script font-bold text-white">Travel Planner</div>
          <div className="flex justify-center gap-10">
             <a href="#" className="text-white/20 hover:text-[#99d5ca] transition-colors uppercase text-[9px] font-black tracking-[0.4em]">Privacy Brief</a>
             <a href="#" className="text-white/20 hover:text-[#f7e79c] transition-colors uppercase text-[9px] font-black tracking-[0.4em]">Production TOS</a>
             <a href="#" className="text-white/20 hover:text-rose-500 transition-colors uppercase text-[9px] font-black tracking-[0.4em]">Media Kit</a>
          </div>
          <p className="text-white/10 text-[9px] font-black tracking-[0.5em] uppercase">
            © 2024 Travel Planner Global Production Network
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;