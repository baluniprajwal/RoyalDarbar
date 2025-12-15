import React from 'react';
import { useActiveSection } from './useActiveSection';

const Section: React.FC<{
  children?: React.ReactNode;
  align?: 'left' | 'right' | 'center';
  mobileAlign?: 'top' | 'bottom' | 'center';
  className?: string;
  index: number;
  active: number;
}> = ({ children, align = 'center', mobileAlign = 'center', className = '', index, active }) => {
  const isActive = active === index;

  // Desktop alignment (md: and up)
  const alignClasses = {
    left: 'md:items-start md:text-left',
    right: 'md:items-end md:text-right',
    center: 'md:items-center md:text-center',
  };

  // Mobile alignment (default)
  const mobileAlignClasses = {
    top: 'justify-start items-center text-center pt-24',
    bottom: 'justify-end items-center text-center pb-24',
    center: 'justify-center items-center text-center',
  };

  return (
    <section
      className={`h-screen w-screen relative p-6 md:p-12 pointer-events-none ${className}`}
    >
      <div 
        className={`sectionContent ${isActive ? 'isActive' : 'isInactive'} flex flex-col w-full h-full relative ${mobileAlignClasses[mobileAlign]} ${alignClasses[align]}`}
      >
        {children}
      </div>
    </section>
  );
};

const StaggerReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  order?: number;
}> = ({ children, className = '', order = 0 }) => {
  return <div className={`stagger stagger-${order} ${className}`}>{children}</div>;
};

export const Interface: React.FC = () => {
  const active = useActiveSection(4);

  return (
    <div className="flex flex-col w-full overflow-hidden select-none">
      
      {/* 01: HERO */}
      <Section className="relative" index={0} mobileAlign="top" active={active}>
        
        {/* Floating Side Note */}
        <div className="absolute left-0 bottom-48 hidden md:block rotate-[-90deg] origin-bottom-left z-10">
           <div className="flex items-center gap-4">
              <div className="w-8 h-px bg-vintage-dark/40"></div>
              <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-vintage-dark/60 font-bold whitespace-nowrap">0.0% Vol. Indian Soda</p>
           </div>
        </div>
        
        {/* Hero Text - Responsive */}
        <div className="relative md:absolute md:top-[20%] md:right-0 w-full md:w-auto text-center md:text-right block pointer-events-auto mt-12 md:mt-0">
             <div className="flex flex-col items-center md:items-end">
                 <div className="inline-block border border-vintage-dark/30 px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6 transform -rotate-2 bg-paper/80 backdrop-blur-sm">
                    <span className="font-sans font-bold text-[10px] md:text-xs uppercase tracking-[0.25em] text-vintage-dark block">Est. Jaipur 1924</span>
                 </div>
                 <h1 className="font-display text-[3.5rem] md:text-[4rem] lg:text-[7.5rem] leading-[0.8] text-vintage-dark uppercase mb-4">
                    Royal<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-vintage-orange to-[#A03D1A]">Darbar</span>
                 </h1>
                 <div className="h-1 md:h-1.5 w-20 md:w-32 bg-vintage-dark mt-2 mb-4 md:mb-6"></div>
                 <p className="font-serif italic text-base md:text-2xl text-vintage-dark/80 max-w-[280px] md:max-w-[300px] leading-tight">
                    "The Maharaja's choice for a sparkling refreshment."
                 </p>
             </div>
        </div>
        
        {/* Right side arrow */}
        <div className="absolute right-0 bottom-0 hidden md:flex flex-col items-center gap-4">
            <div className="h-24 w-px bg-vintage-dark/30"></div>
            <span className="rotate-90 text-2xl text-vintage-dark/30">↓</span>
        </div>

        {/* About Card - Aligned Bottom Left */}
        <div className="absolute bottom-4 left-4 md:bottom-0 md:left-0 w-[calc(100%-2rem)] md:w-[360px] pointer-events-auto text-left z-20 md:scale-100 scale-90 origin-bottom-left">
             <h3 className="font-display text-3xl md:text-4xl text-vintage-dark mb-2 md:mb-4 opacity-90 pl-1 tracking-tight">About RD.</h3>
             <div className="border border-vintage-orange p-4 md:p-6 bg-paper/80 backdrop-blur-md relative shadow-[4px_4px_0px_0px_rgba(200,76,33,0.1)]">
                <div className="flex justify-between items-start mb-4 md:mb-6">
                    <div>
                        <span className="block text-[10px] md:text-xs tracking-widest uppercase text-vintage-dark/60 mb-1">Batch No:</span>
                        <span className="font-sans font-bold text-lg md:text-xl text-vintage-dark">JP-24</span>
                    </div>
                    <span className="font-sans font-bold text-lg md:text-xl text-vintage-orange">330 ML</span>
                </div>
                <div className="h-px w-full bg-vintage-dark/10 mb-4 md:mb-6"></div>
                <div>
                    <span className="block text-[10px] md:text-xs tracking-widest uppercase text-vintage-dark/60 mb-2">Taste Profile:</span>
                    <p className="font-sans font-bold text-xs md:text-sm leading-relaxed uppercase text-vintage-dark">
                        Kashmiri Saffron, Green Cardamom, Mango Pulp, and Rose Water.
                    </p>
                </div>
                {/* Decorative corner */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-vintage-orange"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-vintage-orange"></div>
             </div>
        </div>
      </Section>

      {/* 02: DETAILS CARD - LEFT ALIGN (Desktop) / BOTTOM ALIGN (Mobile) */}
      <Section align="left" mobileAlign="bottom" index={1} active={active}>
        {/* Main Content */}
        <div className="w-full md:w-[60%] pointer-events-auto relative z-10 max-w-[1800px]">
             <StaggerReveal order={0}>
                <span className="font-sans font-bold tracking-[0.25em] text-vintage-orange uppercase mb-2 md:mb-4 block text-sm md:text-lg">Flavor Profile</span>
             </StaggerReveal>
             
             <StaggerReveal order={1}>
                <h2 className="text-4xl md:text-8xl font-display uppercase text-vintage-dark mb-4 md:mb-8 leading-[0.85]">
                  Golden<br/>Spice
                </h2>
             </StaggerReveal>

             <StaggerReveal order={2}>
                <p className="font-serif text-lg md:text-3xl leading-relaxed text-vintage-dark/80 mb-6 md:mb-10 max-w-2xl mx-auto md:mx-0">
                    Pure saffron threads steeped with crushed cardamom and a hint of Alfonso mango. A royal, non-alcoholic fizz with a warm finish.
                </p>
             </StaggerReveal>
             
             <StaggerReveal order={3}>
                <div className="grid grid-cols-3 gap-4 md:gap-12 max-w-xl mx-auto md:mx-0 border-t border-vintage-dark/20 pt-6 md:pt-10">
                    <div>
                    <span className="block text-[10px] md:text-sm font-bold tracking-widest uppercase text-vintage-dark/50 mb-1 md:mb-2">SPICE</span>
                    <span className="font-display text-2xl md:text-5xl text-vintage-dark">MED</span>
                    </div>
                    <div>
                    <span className="block text-[10px] md:text-sm font-bold tracking-widest uppercase text-vintage-dark/50 mb-1 md:mb-2">SWEET</span>
                    <span className="font-display text-2xl md:text-5xl text-vintage-dark">LOW</span>
                    </div>
                    <div>
                    <span className="block text-[10px] md:text-sm font-bold tracking-widest uppercase text-vintage-dark/50 mb-1 md:mb-2">FIZZ</span>
                    <span className="font-display text-2xl md:text-5xl text-vintage-dark">HIGH</span>
                    </div>
                </div>
             </StaggerReveal>
        </div>

        {/* Decorative Annotations (Right Side - Desktop Only) */}
        <div className="absolute top-32 right-0 text-right hidden md:block opacity-60">
            <span className="block text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold text-vintage-dark mb-1">Recipe</span>
            <span className="font-display text-4xl md:text-6xl text-vintage-dark">#Veda</span>
        </div>

        <div className="absolute bottom-16 right-0 text-right hidden md:block max-w-[250px]">
            <h4 className="font-display text-xl md:text-2xl text-vintage-orange mb-4 uppercase">Ingredients</h4>
            <ul className="font-sans text-xs md:text-sm font-bold uppercase leading-7 text-vintage-dark/70 tracking-wider">
                <li>• Sparkling Water</li>
                <li>• Saffron Extract</li>
                <li>• Cardamom Pods</li>
                <li>• Mango Essence</li>
                <li>• Cane Sugar</li>
            </ul>
        </div>
      </Section>

      {/* 03: STORY - RIGHT ALIGN (Desktop) / TOP ALIGN (Mobile) */}
      <Section align="right" mobileAlign="top" index={2} active={active}>
         {/* Main Content */}
         <div className="w-full md:w-[60%] text-center md:text-right pointer-events-auto relative z-10 max-w-[1800px] md:ml-auto">
            <h2 className="text-4xl md:text-8xl font-display uppercase text-vintage-orange mb-4 md:mb-8 mix-blend-multiply leading-[0.85]">
               Vedic<br/>Roots
            </h2>
            <p className="font-serif italic text-xl md:text-4xl leading-relaxed text-vintage-dark mb-8 md:mb-12 max-w-3xl mx-auto md:ml-auto">
               "Crafted in the palaces of Rajasthan using ancient cooling recipes to beat the desert heat."
            </p>
            <div className="flex justify-center md:justify-end gap-4 md:gap-6">
               <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-vintage-dark flex items-center justify-center hover:bg-vintage-dark hover:text-paper transition-colors cursor-pointer text-vintage-dark">
                  <span className="font-sans font-bold text-xs md:text-sm">1924</span>
               </div>
               <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-vintage-dark text-paper flex items-center justify-center hover:bg-vintage-orange hover:text-white transition-colors cursor-pointer">
                  <span className="font-sans font-bold text-xs md:text-sm">IND</span>
               </div>
            </div>
         </div>

         {/* Decorative Annotations (Left Side - Desktop Only) */}
         <div className="absolute top-32 left-0 text-left hidden md:block">
            <div className="flex items-center gap-6">
                <div className="w-12 h-12 md:w-20 md:h-20 border border-vintage-dark rounded-full flex items-center justify-center">
                    <span className="font-display text-lg md:text-2xl text-vintage-dark">RJ</span>
                </div>
                <div>
                    <span className="block text-[10px] md:text-xs tracking-[0.25em] uppercase font-bold text-vintage-dark/60 mb-1">Origin</span>
                    <span className="font-sans text-sm md:text-lg font-bold uppercase text-vintage-dark">Jaipur, India</span>
                </div>
            </div>
         </div>
      </Section>

      {/* 04: FOOTER / SHELF - CENTER */}
      <Section align="center" mobileAlign="bottom" className="justify-end pb-24 md:pb-12" index={3} active={active}>
         <div className="text-center space-y-4 md:space-y-6 relative pointer-events-auto mb-12 md:mb-0">
            <h2 className="font-display text-5xl md:text-9xl uppercase tracking-widest text-vintage-dark opacity-90 leading-none">Royal Darbar</h2>
            <p className="font-sans text-xs md:text-lg tracking-[0.2em] uppercase text-vintage-dark/60">Serve Chilled • Est. 1924 • Jaipur, India</p>
            
            <div className="pt-4 md:pt-10 flex flex-col items-center gap-4">
                <button className="bg-vintage-dark text-white font-sans font-bold uppercase px-12 py-4 md:px-24 md:py-6 rounded-sm hover:bg-vintage-orange hover:text-white transition-all duration-300 text-lg md:text-2xl shadow-[5px_5px_0px_0px_rgba(200,76,33,1)] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(200,76,33,1)] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_rgba(200,76,33,1)]">
                   Add to Cart — ₹1,499 (6pk)
                </button>
                 <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-vintage-dark/40">Alcohol Free • Free Shipping in India</span>
            </div>
         </div>
      </Section>

    </div>
  );
};
