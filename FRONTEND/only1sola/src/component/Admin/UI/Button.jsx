import React from 'react';
import { motion } from 'motion/react';

export const Button = ({ children, variant = 'primary', className = "", ...props }) => {
  const variants = {
    primary: "bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-medium",
    secondary: "bg-white/5 text-white hover:bg-white/10 border border-white/10",
    outline: "bg-transparent text-white border border-white/20 hover:border-[#00E5FF] hover:text-[#00E5FF]",
  };
  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-4 py-2 rounded-xl transition-colors ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </motion.button>
  );
};