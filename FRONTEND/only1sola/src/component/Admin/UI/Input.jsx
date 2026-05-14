import React from 'react';

export const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-2 w-full">
    {label && <label className="text-xs font-medium text-gray-400">{label}</label>}
    <input 
      className="bg-[#1C1E26] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5FF]/50 focus:ring-1 focus:ring-[#00E5FF]/50 transition-all"
      {...props}
    />
  </div>
);