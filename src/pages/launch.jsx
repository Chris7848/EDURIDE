import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


// Splash Screen - Page 1
export default function SplashScreen({ }) {

    const navigate = useNavigate();
  
  return (
    <div className="relative h-screen w-full bg-[#0066FF] flex flex-col items-center overflow-hidden">
      

      <div className="w-full mt-auto px-6 pb-12">
        <button
          onClick={() => navigate('/start')}
          className="w-full bg-white text-[#0066FF] font-semibold text-2xl py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-lg transition-all duration-200 active:scale-95 active:shadow-md"
          aria-label="Get started with EduRide"
        >
          Get Started
          <ArrowRight className="w-7 h-7" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}