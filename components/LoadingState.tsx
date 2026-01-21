
import React, { useEffect, useState } from 'react';

const messages = [
  "Mapping the lifestyle circuit...",
  "Calibrating cinematic perspectives...",
  "Consulting the search archives...",
  "Sketching the visual roadmap...",
  "Finalizing your travel brief...",
];

const LoadingState: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-32 text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 border-4 border-[#3d4444]/5 rounded-[2rem]"></div>
        <div className="absolute inset-0 border-t-4 border-[#99d5ca] rounded-[2rem] animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl">🖌️</span>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-space font-bold text-[#3d4444]">Curating Experience</h3>
        <p className="text-[#3d4444]/40 animate-pulse text-[10px] uppercase font-black tracking-[0.3em]">
          {messages[msgIdx]}
        </p>
      </div>
    </div>
  );
};

export default LoadingState;