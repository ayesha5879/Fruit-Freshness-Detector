import React, { useRef } from 'react';
import Navbar from './Navbar';
import ScannerSection from './ScannerSection';

const Home = () => {
  const scannerRef = useRef(null);

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col items-center pt-8 pb-20 px-4">
        
        {/* HERO TEXT */}
        <div className="text-center mb-10 z-10">
          <h1 className="text-6xl md:text-7xl font-bold text-[#1A1A1A] leading-tight">
            Eat Fresh <br />
            <span className="italic text-[#F37021] font-serif">Stay Healthy</span>
          </h1>
        </div>

        {/* HERO IMAGE with Button Overlay */}
        <div className="relative mb-16 z-10 group">
          {/* The Fruit Basket Image */}
          <div className="w-[300px] h-[180px] md:w-[400px] md:h-[220px] rounded-[30px] overflow-hidden shadow-soft bg-white flex items-center justify-center">
             <img 
               src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80" 
               alt="Fresh Fruit" 
               className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
             />
          </div>

          {/* The "Start Detection" Button Floating Below */}
          <button 
            onClick={scrollToScanner}
            className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 btn-primary px-8 py-3 rounded-full text-sm font-bold shadow-lg whitespace-nowrap"
          >
            Start Detection
          </button>
        </div>

        {/* SCANNER SECTION (The White Card) */}
        <div ref={scannerRef} className="w-full max-w-4xl animate-fade-in-up">
           <ScannerSection />
        </div>

      </main>
    </div>
  );
};

export default Home;