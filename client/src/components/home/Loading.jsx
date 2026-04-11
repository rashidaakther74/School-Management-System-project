import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full bg-transparent">
      <div className="relative flex items-center justify-center">
        {/* Outer Glowing Ring */}
        <div className="w-24 h-24 border-4 border-indigo-50 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.1)]"></div>

        {/* Spinning Progress Ring */}
        <div className="absolute w-24 h-24 border-4 border-t-indigo-600 border-r-transparent border-b-indigo-200 border-l-transparent rounded-full animate-spin"></div>

        {/* Pulsing Inner Circle */}
        <div className="absolute w-12 h-12 bg-indigo-600/10 rounded-full animate-ping"></div>

        {/* Center Logo/Icon (Optional) */}
        <div className="absolute bg-white p-2 rounded-xl shadow-lg">
          <div className="w-4 h-4 bg-indigo-600 rounded-sm animate-bounce"></div>
        </div>
      </div>

      {/* Loading Text */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <h3 className="text-gray-800 font-bold text-lg tracking-tight">
          Loading
        </h3>
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
};

export default Loading;
