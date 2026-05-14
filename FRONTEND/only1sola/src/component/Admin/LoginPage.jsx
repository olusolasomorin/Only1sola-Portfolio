import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';

// --- Space & Planets Background Component ---
const SpaceBackground = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Increased to 150 stars for a denser, more realistic starfield
    const newStars = Array.from({ length: 200 }).map(() => ({
      id: Math.random(),
      // Smaller base size for realism (0.5px to 2px)
      size: Math.random() * 1.5 + 0.5,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none bg-[#0B0E14] z-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/40 via-[#0B0E14] to-[#0B0E14]"></div>

      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white opacity-40"
          style={{ width: star.size, height: star.size, top: star.top, left: star.left }}
          animate={{
            y: [0, -20, 0], // Slower, subtler drift
            opacity: [0.1, 0.9, 0.1], // Deeper twinkling effect
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "linear",
            delay: star.delay,
          }}
        />
      ))}

      {/* Planet 1 (Cyan/Blue 3D Sphere) */}
      <motion.div
        className="absolute top-[10%] right-[10%] w-48 h-48 rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #67e8f9, #06b6d4, #083344)',
          boxShadow: 'inset -15px -15px 25px rgba(0,0,0,0.6), 0 0 40px rgba(6,182,212,0.3)'
        }}
        animate={{ x: [0, 20, 0], y: [0, -20, 0], rotate: [0, 360] }}
        transition={{ 
          x: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 100, repeat: Infinity, ease: "linear" }
        }}
      />
      
      {/* Planet 2 (Purple/Pink 3D Sphere) */}
      <motion.div
        className="absolute bottom-[10%] left-[5%] w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #d8b4fe, #9333ea, #3b0764)',
          boxShadow: 'inset -20px -20px 30px rgba(0,0,0,0.7), 0 0 50px rgba(147,51,234,0.3)'
        }}
        animate={{ x: [0, -30, 0], y: [0, 30, 0], rotate: [360, 0] }}
        transition={{ 
          x: { duration: 20, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 20, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 120, repeat: Infinity, ease: "linear" }
        }}
      />
    </div>
  );
};

// --- Main Login Page Component ---
export default function LoginPage() {
  // 1. Initialize state for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-slate-200 font-sans">
      <SpaceBackground />

      {/* Liquid Glass Form Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          // 1. Subtle fluid shape morphing
          borderRadius: [
            "24px 24px 24px 24px", // Standard start
            "32px 16px 28px 20px", // Warp state 1
            "16px 28px 20px 32px", // Warp state 2
            "24px 24px 24px 24px", // Back to standard
          ]
        }}
        transition={{ 
          opacity: { duration: 0.6, ease: "easeOut" },
          y: { duration: 0.6, ease: "easeOut" },
          // Keep the morphing looping forever smoothly
          borderRadius: { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }}
        // Added overflow-hidden to keep light effects inside the container
        className="relative w-full max-w-[400px] bg-[#13171F]/60 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(6,182,212,0.15)] overflow-hidden"
      >
        {/* 2. Liquid Light Shimmer (Slides diagonally across the glass) */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none opacity-40"
          style={{
            background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.15) 25%, transparent 30%)',
            backgroundSize: '200% 200%'
          }}
          animate={{ backgroundPosition: ['200% 200%', '-200% -200%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* 3. Internal Fluid Refraction (Rotating soft blob inside the glass) */}
        <motion.div
           className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] rounded-[40%] bg-gradient-to-r from-cyan-500/5 to-purple-500/5 mix-blend-screen pointer-events-none blur-[40px] z-0"
           animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* --- FORM CONTENT WRAPPER --- */}
        {/* We wrap the form content in a relative z-10 div so it sits ABOVE the liquid effects */}
        <div className="relative z-10 p-8 md:p-10">
          
            {/* Logo Section */}
            <div className="flex flex-col items-center mb-8">
                <div className="flex items-center gap-3 mb-4">
                    {/* <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600"></div> */}
                    <span className="text-4xl font-logo font-medium tracking-wide text-white">Only1Sola</span>
                </div>
                <h1 className="text-2xl font-primary text-white mb-1">Welcome Back</h1>
                <p className="text-sm text-slate-400">Sign in to your admin dashboard</p>
            </div>

          {/* Form Section */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 ml-1">Email Address</label>
              <input
                type="email"
                placeholder="admin@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-black/30 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-colors backdrop-blur-md"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-medium text-slate-300">Password</label>
                <a href="#" className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-black/30 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-colors tracking-widest backdrop-blur-md"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-cyan-400 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 mt-2 rounded-xl cursor-pointer bg-cyan-400 text-[#0B0E14] font-semibold text-sm transition-all hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            >
              Sign In
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-slate-700/50"></div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Or</span>
            <div className="h-px flex-1 bg-slate-700/50"></div>
          </div>

          {/* Google Auth Button */}
          <motion.button
            whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center cursor-pointer gap-2 py-3 rounded-xl bg-transparent border border-white/10 text-slate-300 text-sm font-medium transition-colors backdrop-blur-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}