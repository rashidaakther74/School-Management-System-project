import React from "react";
import { Link } from "react-router";
import { ArrowLeft, Home, Search } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full text-center">
        {/* Animated Illustration Area */}
        <div className="relative mb-12">
          <h1 className="text-[150px] md:text-[200px] font-black text-slate-100 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-6 rounded-[32px] shadow-2xl shadow-indigo-100 border border-slate-50 flex flex-col items-center animate-bounce duration-[2000ms]">
               <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
                  <Search size={32} />
               </div>
               <p className="text-slate-900 font-black text-xl">Page Not Found</p>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Oops! You've wandered off track.
          </h2>
          <p className="text-slate-500 font-medium text-lg max-w-md mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-indigo-600 text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-slate-200 active:scale-95"
          >
            <Home size={18} />
            Back to Home
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-100 hover:border-indigo-100 text-slate-600 hover:text-indigo-600 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Support Link */}
        <p className="mt-12 text-sm font-bold text-slate-400 uppercase tracking-widest">
          Need help? <a href="#" className="text-indigo-600 hover:underline">Contact Support</a>
        </p>
      </div>
    </div>
  );
};

export default NotFound;