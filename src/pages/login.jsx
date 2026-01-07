import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Mail, Lock, EyeOff, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  
  // Logic to handle error states
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null); // null means no error

  const handleLogin = (e) => {
    e.preventDefault();
    // Example logic: if email is empty or doesn't match a record
    if (!email) {
      setError("Email not found");
    } else {
      setError(null);
      // Proceed with login logic...
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 py-6">
      
      {/* Header Section */}
      <div className="flex items-start gap-2 mb-10">
        <button 
          onClick={() => navigate(-1)} 
          className="mt-1 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="text-[#2B87C1]" size={30} />
        </button>
        
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Log in</h2>
          <p className="text-gray-400 text-sm mt-1 font-medium">Welcome Back!</p>
        </div>
      </div>

      {/* Login Form */}
      <form className="space-y-4" onSubmit={handleLogin}>
        
        {/* Email Input Field */}
        <div className="space-y-1">
          <div className="relative">
            <Mail 
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-500' : 'text-gray-400'}`} 
              size={20} 
            />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address" 
              className={`w-full border rounded-xl py-4 pl-12 pr-4 focus:outline-none transition-all
                ${error 
                  ? 'border-red-500 bg-red-50/20 text-red-900 placeholder:text-red-300' 
                  : 'border-gray-200 bg-gray-50/30 focus:border-[#2B87C1] focus:ring-1 focus:ring-[#2B87C1]/20'}`}
            />
          </div>
          
          {/* Conditional Error Message - Only shows if error state is set */}
          {error && (
            <div className="flex items-center gap-1.5 px-1 animate-in fade-in slide-in-from-top-1">
              <AlertCircle size={14} className="text-red-500" />
              <span className="text-[11px] text-red-500 font-semibold italic">
                {error}
              </span>
            </div>
          )}
        </div>

        {/* Password Input Field */}
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full border border-gray-200 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:border-[#2B87C1] focus:ring-1 focus:ring-[#2B87C1]/20 bg-gray-50/30"
          />
          <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <EyeOff size={20} />
          </button>
        </div>

        {/* Forgot Password Link */}
        <div className="flex justify-start px-1">
          <button 
            type="button"
            onClick={() => navigate('/forgot-password')}
            className="text-[#2B87C1] text-xs font-bold hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-center gap-2 px-1 pt-1">
          <input 
            type="checkbox" 
            id="terms"
            className="w-4 h-4 rounded border-gray-300 accent-[#2B87C1] cursor-pointer" 
          />
          <label htmlFor="terms" className="text-[11px] text-gray-500 cursor-pointer">
            I Agree with <span className="text-[#2B87C1] font-bold hover:underline">privacy and policy</span>
          </label>
        </div>

        {/* Log In Button */}
        <button 
          type="submit"
          className="w-full bg-[#2B87C1] text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all mt-6"
        >
          Log in
        </button>
      </form>

      {/* Social Media Footer */}
      <div className="mt-auto pt-10 text-center">
        <div className="flex items-center gap-2 mb-8">
          <div className="flex-1 h-px bg-gray-100"></div>
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest px-2">Or Log in with</span>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <SocialButton src="https://www.svgrepo.com/show/475647/facebook-color.svg" />
          <SocialButton src="https://www.svgrepo.com/show/475656/google-color.svg" />
          <SocialButton src="https://www.svgrepo.com/show/511330/apple-173.svg" />
        </div>

        <p className="text-xs text-gray-500 mb-4 font-medium">
          Already have an account? <Link to="/register" className="text-[#2B87C1] font-bold ml-1 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

// Reusable Social Icon Button Component
function SocialButton({ src }) {
  return (
    <button className="p-3 border border-gray-100 rounded-full shadow-sm hover:bg-gray-50 transition-colors w-14 h-14 flex items-center justify-center">
      <img src={src} className="w-6 h-6 object-contain" alt="social login provider" />
    </button>
  );
}