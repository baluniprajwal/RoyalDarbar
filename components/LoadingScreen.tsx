import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F2EEE5] text-vintage-dark">
      <div className="text-center">
        <h2 className="text-4xl font-display uppercase tracking-wider mb-6 animate-pulse text-vintage-orange">
          Infusing Spices...
        </h2>
        <div className="w-48 h-1 bg-gray-300 mx-auto overflow-hidden">
          <div className="w-full h-full bg-vintage-dark origin-left animate-[grow_2s_ease-in-out_infinite]"></div>
        </div>
        <div className="mt-4 text-xs font-sans font-bold tracking-[0.2em] uppercase opacity-60">
           Est. 1924
        </div>
      </div>
    </div>
  );
};