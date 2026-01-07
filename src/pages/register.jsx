import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Mail, Lock, EyeOff } from 'lucide-react';
import create from '../assets/images/undraw_Account_re_o7id.png';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 py-6">
      
      {/* Header Section: Button and Text side-by-side */}
      <div className="flex items-start gap-2 mb-2">
        <button 
          onClick={() => navigate(-1)} 
          className="mt-1 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="text-[#2B87C1]" size={28} />
        </button>
        
        <div>
          <h2 className="text-2xl font-bold text-gray-700">Create an account</h2>
          <p className="text-gray-400 text-sm">Welcome to EduRide!</p>
        </div>
      </div>

      {/* Illustration */}
      <div className="flex justify-center mb-6">
        <img 
          src={create} 
          alt="Registration Illustration" 
          className="h-36 object-contain"
        />
      </div>

      {/* Form Fields */}
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-[#2B87C1] bg-gray-50/30"
          />
        </div>

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-[#2B87C1] bg-gray-50/30"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 focus:outline-none focus:ring-1 focus:ring-[#2B87C1] bg-gray-50/30"
          />
          <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" size={18} />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="password" 
            placeholder="Confirm Password" 
            className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 focus:outline-none focus:ring-1 focus:ring-[#2B87C1] bg-gray-50/30"
          />
          <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" size={18} />
        </div>

        {/* Terms and Policy */}
        <div className="flex items-center gap-2 py-1">
          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-[#2B87C1]" />
          <p className="text-[11px] text-gray-500">
            I Agree with <span className="text-[#2B87C1] font-medium cursor-pointer">privacy and policy</span>
          </p>
        </div>

        {/* Sign Up Button */}
        <button className="w-full bg-[#2B87C1] text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform mt-2">
          Sign up
        </button>
      </form>

      {/* Social Divider */}
      <div className="mt-auto pt-6 text-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex-1 h-px bg-gray-100"></div>
          <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Or Sign up with</span>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-5 mb-6">
          <SocialIcon src="https://www.svgrepo.com/show/475647/facebook-color.svg" />
          <SocialIcon src="https://www.svgrepo.com/show/475656/google-color.svg" />
          <SocialIcon src="https://www.svgrepo.com/show/511330/apple-173.svg"/>
        </div>

        <p className="text-xs text-gray-500 pb-4">
          Already have an account? <span className="text-[#2B87C1] font-bold cursor-pointer hover:underline">Log in</span>
        </p>
      </div>
    </div>
  );
}

function SocialIcon({ src }) {
  return (
    <button className="p-3 border border-gray-100 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
      <img src={src} className="w-5 h-5" alt="social login" />
    </button>
  );
}