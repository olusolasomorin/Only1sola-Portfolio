import React from 'react';

export const Badge = ({ children, variant = 'success' }) => {
  const variants = {
    success: "text-[#00E676] bg-[#00E676]/10",
    warning: "text-[#FFD54F] bg-[#FFD54F]/10",
    info: "text-[#00E5FF] bg-[#00E5FF]/10",
  };
  return (
    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
};