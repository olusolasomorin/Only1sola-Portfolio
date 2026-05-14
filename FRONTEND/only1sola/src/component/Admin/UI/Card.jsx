import React from 'react';

export const Card = ({ children, className = "" }) => (
  <div className={`bg-[#14151C]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 ${className}`}>
    {children}
  </div>
);