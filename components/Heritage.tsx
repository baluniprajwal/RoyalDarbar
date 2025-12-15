import React from 'react';

interface HeritageProps {
  onClose: () => void;
}

export const Heritage: React.FC<HeritageProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-paper overflow-y-auto w-full h-full text-vintage-dark animate-[fadeIn_0.5s_ease-out]">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none noise-overlay mix-blend-multiply opacity-10"></div>
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 z-50 group flex items-center gap-2"
      >
        <span className="font-sans font-bold text-xs tracking-widest uppercase group-hover:text-vintage-orange transition-colors">Close Archives</span>
        <div className="w-10 h-10 border border-vintage-dark rounded-full flex items-center justify-center group-hover:bg-vintage-dark group-hover:text-paper transition-all">
           ✕
        </div>
      </button>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-32 relative">
        
        {/* Header */}
        <header className="mb-24 text-center">
            <span className="font-sans font-bold text-vintage-orange tracking-[0.4em] uppercase text-sm md:text-base block mb-6">Est. Jaipur 1924</span>
            <h1 className="font-display text-6xl md:text-9xl uppercase leading-[0.8] mb-8">
                The Royal<br/>Legacy
            </h1>
            <div className="w-1 bg-vintage-dark h-24 mx-auto mb-8"></div>
            <p className="font-serif italic text-2xl md:text-3xl max-w-2xl mx-auto text-vintage-dark/80">
                "From the dusty streets of the Pink City to the crystal glasses of the Maharaja."
            </p>
        </header>

        {/* Timeline Section */}
        <div className="space-y-24 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:h-full before:w-px before:bg-vintage-dark/20 before:-ml-px">
            
            {/* 1924 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 group">
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                     <h3 className="font-display text-4xl md:text-5xl mb-4">The Beginning</h3>
                     <p className="font-serif text-lg text-vintage-dark/70 leading-relaxed">
                        Founder Raja Singh discovers a unique blend of saffron and cardamom while experimenting in his small spice shop near Hawa Mahal. The first batch is sold in glass bottles sealed with cork.
                     </p>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-vintage-orange border-4 border-paper rounded-full transform -translate-x-1.5 md:-translate-x-2 mt-1.5 md:mt-0 z-10"></div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2">
                     <span className="font-display text-8xl text-vintage-dark/10 group-hover:text-vintage-orange/20 transition-colors">1924</span>
                </div>
            </div>

            {/* 1950 */}
             <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 group">
                <div className="md:w-1/2 md:pr-12 md:text-right order-1">
                     <span className="font-display text-8xl text-vintage-dark/10 group-hover:text-vintage-orange/20 transition-colors">1950</span>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-vintage-dark border-4 border-paper rounded-full transform -translate-x-1.5 md:-translate-x-2 mt-1.5 md:mt-0 z-10"></div>
                <div className="md:w-1/2 md:pl-12 order-2">
                     <h3 className="font-display text-4xl md:text-5xl mb-4">Royal Warrant</h3>
                     <p className="font-serif text-lg text-vintage-dark/70 leading-relaxed">
                        Royal Darbar becomes the official beverage of the Jaipur Polo Club. The "Golden Spice" recipe is locked in a vault, known only to three family members.
                     </p>
                </div>
            </div>

             {/* 1980 */}
             <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 group">
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                     <h3 className="font-display text-4xl md:text-5xl mb-4">Global Taste</h3>
                     <p className="font-serif text-lg text-vintage-dark/70 leading-relaxed">
                        The third generation takes the brand beyond India. Sourcing Kashmiri saffron becomes exclusive, ensuring the signature golden hue remains authentic.
                     </p>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-vintage-dark border-4 border-paper rounded-full transform -translate-x-1.5 md:-translate-x-2 mt-1.5 md:mt-0 z-10"></div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2">
                     <span className="font-display text-8xl text-vintage-dark/10 group-hover:text-vintage-orange/20 transition-colors">1980</span>
                </div>
            </div>

             {/* Today */}
             <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 group">
                <div className="md:w-1/2 md:pr-12 md:text-right order-1">
                     <span className="font-display text-8xl text-vintage-dark/10 group-hover:text-vintage-orange/20 transition-colors">2024</span>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-vintage-orange border-4 border-paper rounded-full transform -translate-x-1.5 md:-translate-x-2 mt-1.5 md:mt-0 z-10"></div>
                <div className="md:w-1/2 md:pl-12 order-2">
                     <h3 className="font-display text-4xl md:text-5xl mb-4">The Rebirth</h3>
                     <p className="font-serif text-lg text-vintage-dark/70 leading-relaxed">
                        Celebrating 100 years of refreshment. We bring back the original 1924 glass bottle design and the unaltered recipe for a new generation.
                     </p>
                </div>
            </div>

        </div>

        {/* Footer */}
        <div className="mt-32 border-t border-vintage-dark/20 pt-12 text-center pb-12">
            <p className="font-sans uppercase text-sm tracking-widest text-vintage-dark/50">
                Royal Darbar • Jaipur, India
            </p>
        </div>

      </div>
    </div>
  );
};