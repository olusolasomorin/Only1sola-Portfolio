import React from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const ProfileEditor = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 z-10 relative">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-2xl font-bold text-white">Profile Editor</h1>
      <div className="flex gap-3">
        <Button variant="secondary">Discard</Button>
        <Button>Save Changes</Button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card className="space-y-6">
          <h2 className="text-lg font-semibold text-white">Hero Section</h2>
          <Input label="Main Headline" defaultValue="I Build Intelligent Systems That Think, Design That Speaks." />
          <Input label="Subheadline" defaultValue="Crafting AI-powered applications at the intersection of engineering and design." />
        </Card>

        <Card className="space-y-6">
          <h2 className="text-lg font-semibold text-white">About Section</h2>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-400">Bio Text</label>
            <textarea 
              className="w-full bg-[#1C1E26] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5FF]/50 min-h-[120px]"
              defaultValue="I'm a Full-Stack AI Engineer and UI/UX Designer who believes the best digital products are born at the intersection of intelligent systems and human-centered design..."
            />
          </div>
        </Card>

        <Card className="space-y-6">
          <h2 className="text-lg font-semibold text-white">Social Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="GitHub" defaultValue="github.com/axiomdev" />
            <Input label="LinkedIn" defaultValue="linkedin.com/in/axiomdev" />
            <Input label="Twitter / X" defaultValue="x.com/axiomdev" />
            <Input label="Dribbble" defaultValue="dribbble.com/axiomdev" />
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="flex flex-col items-center text-center">
          <h2 className="text-lg font-semibold text-white mb-6">Profile Photo</h2>
          <div className="w-32 h-32 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mb-6 relative overflow-hidden group hover:border-[#00E5FF] transition-colors cursor-pointer">
            <User size={48} className="text-gray-600 group-hover:text-[#00E5FF] transition-colors" />
          </div>
          <Button variant="secondary" className="w-full">Upload Photo</Button>
          <p className="text-xs text-gray-500 mt-3">JPG, PNG up to 2MB</p>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-white mb-4">Availability Status</h2>
          <div className="flex justify-between items-center bg-[#1C1E26] border border-[#00E676]/20 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-sm text-[#00E676]">
              <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
              Available for Freelance
            </div>
            <div className="w-10 h-6 bg-[#00E676] rounded-full p-1 cursor-pointer flex justify-end items-center">
              <motion.div layout className="w-4 h-4 bg-black rounded-full" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            Toggle this to show or hide the availability badge on your portfolio homepage.
          </p>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white mb-2">SEO Settings</h2>
          <Input label="Meta Title" defaultValue="Axiom | Full-Stack AI Engineer & Designer" />
          <Input label="Meta Description" defaultValue="Building intelligent AI systems and beautiful interfaces..." />
        </Card>
      </div>
    </div>
  </motion.div>
);