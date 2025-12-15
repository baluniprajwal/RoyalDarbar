import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, Loader, Preload } from '@react-three/drei';
import { Experience } from './components/Experience';
import { Interface } from './components/Interface';
import { Heritage } from './components/Heritage';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'heritage'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (newView: 'home' | 'heritage') => {
    setView(newView);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div className="w-full h-screen relative bg-paper overflow-hidden text-vintage-dark">
        {/* Grain Overlay */}
        <div className="noise-overlay mix-blend-multiply"></div>

        {/* Vintage Navbar */}
        <div className="absolute top-0 left-0 w-full p-6 md:p-12 flex justify-between items-start pointer-events-none z-50">
          
          {/* Logo - Z-index elevated to sit above mobile menu */}
          <div className="flex flex-col pointer-events-auto cursor-pointer z-[60]" onClick={() => handleNavClick('home')}>
            <h1 className="font-sans font-bold text-2xl md:text-5xl leading-none uppercase tracking-tight stamped-text">
              Royal<br/>Darbar<br/>Soda
            </h1>
            <div className="h-1 md:h-1.5 w-12 md:w-20 bg-vintage-orange mt-2 md:mt-4"></div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-16 pointer-events-auto font-sans text-base font-medium tracking-widest uppercase text-vintage-dark/80 pt-2">
             <button onClick={() => setView('heritage')} className={`hover:text-vintage-orange transition-colors ${view === 'heritage' ? 'text-vintage-orange' : ''}`}>Heritage</button>
             <button className="hover:text-vintage-orange transition-colors opacity-50 cursor-not-allowed">Spices</button>
             <div className="relative group cursor-pointer">
               <span className="text-vintage-orange">Shop</span>
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-vintage-orange rounded-full"></div>
             </div>
          </nav>

          {/* Actions Container - Z-index elevated */}
          <div className="pointer-events-auto pt-1 flex items-center gap-4 z-[60]">
             <button className="bg-vintage-orange text-paper font-sans font-bold text-xs md:text-base uppercase px-5 py-2.5 md:px-10 md:py-4 rounded-full hover:bg-vintage-dark transition-colors shadow-lg whitespace-nowrap">
               Order Pack
             </button>

             {/* Mobile Hamburger Button */}
             <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 border border-vintage-dark/20 rounded-full bg-paper/50 backdrop-blur-sm active:scale-95 transition-transform"
                aria-label="Toggle Menu"
             >
                <span className={`block w-5 h-0.5 bg-vintage-dark transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-vintage-dark transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-vintage-dark transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
             </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div 
            className={`fixed inset-0 z-50 bg-paper transition-all duration-500 ease-in-out flex flex-col justify-center items-center ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
        >
            <div className="noise-overlay mix-blend-multiply opacity-30"></div>
            
            {/* Menu Links */}
            <nav className="flex flex-col gap-8 text-center relative z-10">
                <button 
                    onClick={() => handleNavClick('home')}
                    className="font-display text-5xl text-vintage-dark hover:text-vintage-orange transition-colors uppercase"
                >
                    Home
                </button>
                <div className="w-8 h-px bg-vintage-dark/20 mx-auto"></div>
                <button 
                    onClick={() => handleNavClick('heritage')} 
                    className={`font-display text-5xl transition-colors uppercase ${view === 'heritage' ? 'text-vintage-orange' : 'text-vintage-dark hover:text-vintage-orange'}`}
                >
                    Heritage
                </button>
                 <div className="w-8 h-px bg-vintage-dark/20 mx-auto"></div>
                <button className="font-display text-5xl text-vintage-dark/40 cursor-not-allowed uppercase">
                    Spices
                </button>
                 <div className="w-8 h-px bg-vintage-dark/20 mx-auto"></div>
                <button className="font-display text-5xl text-vintage-orange uppercase">
                    Shop
                </button>
            </nav>

            {/* Decorative Footer in Menu */}
            <div className="absolute bottom-12 text-center opacity-50">
                <p className="font-sans text-xs uppercase tracking-[0.2em] mb-2">Jaipur, India</p>
                <p className="font-serif italic text-vintage-dark">Est. 1924</p>
            </div>
        </div>

        {/* Canvas - Hidden/Paused when overlay is active to save resources conceptually, but kept mounted for smooth return */}
        <div className={`w-full h-full transition-opacity duration-500 ${view === 'heritage' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <Canvas
            shadows={false}
            camera={{ position: [0, 0, 5], fov: 32 }}
            /* Optimize: cap DPR modestly for smoother scroll */
            dpr={[1, 1.25]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            {/* Subtle Fog for depth - Matches Paper background */}
            <fog attach="fog" args={['#F2EEE5', 5, 15]} />
            
            <Suspense fallback={null}>
              <ScrollControls pages={4} damping={0.3} enabled={view === 'home' && !mobileMenuOpen}>
                <Experience />
                <Scroll html>
                  <Interface />
                </Scroll>
              </ScrollControls>
              <Preload all />
            </Suspense>
          </Canvas>
        </div>

        {/* Overlay Pages */}
        {view === 'heritage' && <Heritage onClose={() => setView('home')} />}
        
        {/* Decorative Stamp (Bottom Right) - Only show on home */}
        <div className={`absolute bottom-8 right-8 pointer-events-none hidden md:block opacity-60 mix-blend-multiply animate-[spin_20s_linear_infinite] transition-opacity duration-500 ${view !== 'home' ? 'opacity-0' : ''}`}>
            <svg width="140" height="140" viewBox="0 0 100 100">
               <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent"/>
               <text width="100">
                 <textPath xlinkHref="#curve" className="text-[10px] font-sans font-bold uppercase fill-current text-vintage-dark tracking-[0.2em]">
                   • Jaipur Royal Soda • Est. 1924 •
                 </textPath>
               </text>
               <circle cx="50" cy="50" r="45" fill="none" stroke="#1A1818" strokeWidth="1" />
               <circle cx="50" cy="50" r="30" fill="none" stroke="#1A1818" strokeWidth="0.5" />
               <text x="50" y="55" textAnchor="middle" className="text-xl font-display font-bold fill-current text-vintage-dark">RD</text>
            </svg>
        </div>
      </div>
      
      <Loader 
        containerStyles={{ background: '#F2EEE5' }}
        innerStyles={{ width: '200px', height: '4px', background: '#D4DDE6' }}
        barStyles={{ background: '#C84C21', height: '4px' }}
        dataStyles={{ fontSize: '12px', fontFamily: 'Oswald', color: '#1A1818', textTransform: 'uppercase' }}
      />
    </>
  );
};

export default App;
