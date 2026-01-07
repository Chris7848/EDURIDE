import React from 'react';
import { useNavigate } from 'react-router-dom';
import Trav from '../assets/images/undraw_Traveling_yhxq.png'

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-white px-8 py-12">
      {/* Top Illustration Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="relative w-full max-w-70 aspect-square mb-8">
          {/* Using a placeholder SVG that matches your scooter illustration style */}
          <img 
            src={Trav}
            alt="Onboarding Illustration"
            className="w-full h-full object-contain"
          />
        </div>
        
        <h1 className="text-4xl font-bold text-[#2B87C1] tracking-tight">
          EduRide
        </h1>
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-4 max-w-sm">
        <button 
          onClick={() => navigate('/register')}
          className="w-full bg-[#2B87C1] hover:bg-[#236d9c] text-white text-2xl font-semibold py-4 rounded-full transition-all shadow-md active:scale-[0.98]"
        >
          Create an account
        </button>
        
        <button
        onClick={() => navigate('/login')}
         className="w-full bg-white hover:bg-gray-50 text-[#2B87C1] font-semibold py-4 rounded-full border-2 border-[#2B87C1] transition-all active:scale-[0.98] text-2xl">
          Log in
        </button>
      </div>
    </div>
  );
}