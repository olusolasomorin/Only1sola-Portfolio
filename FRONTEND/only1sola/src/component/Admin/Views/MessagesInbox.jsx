import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Archive, Reply, MoreVertical } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const MessagesInbox = () => {
  const [selectedMsg, setSelectedMsg] = useState(0);
  const msgs = [
    { name: "Sarah Chen", sub: "AI Integration Project Inquiry", preview: "Hi, I'm interested in discussing an AI integration...", time: "2h ago", unread: true, color: "from-blue-500 to-cyan-500" },
    { name: "Michael Rodriguez", sub: "RAG System for Legal Documents", preview: "We need a solution for searching through...", time: "5h ago", unread: true, color: "from-green-500 to-emerald-500" },
    { name: "Emma Thompson", sub: "Dashboard Design Request", preview: "Looking for someone to design our analytics...", time: "1d ago", unread: false, color: "from-purple-500 to-pink-500" },
    { name: "David Park", sub: "Full-Stack Project Discussion", preview: "Thanks for getting back to me so quickly...", time: "2d ago", unread: false, color: "from-indigo-500 to-blue-500" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)] z-10 relative">
      <div className="w-full lg:w-1/3 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Inbox</h1>
          <MoreVertical size={20} className="text-gray-400 cursor-pointer" />
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" placeholder="Search messages..." className="w-full bg-[#14151C] border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#00E5FF]/50" />
        </div>
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {msgs.map((msg, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedMsg(idx)}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedMsg === idx ? 'bg-[#1C1E26] border-[#00E5FF]/30' : 'bg-[#14151C]/50 border-transparent hover:bg-[#14151C]'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${msg.color}`} />
                  <span className={`text-sm ${msg.unread ? 'text-white font-semibold' : 'text-gray-300 font-medium'}`}>{msg.name}</span>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-gray-500">{msg.time}</span>
                  {msg.unread && <div className="w-2 h-2 rounded-full bg-[#00E5FF]" />}
                </div>
              </div>
              <p className="text-sm text-gray-200 mt-2 truncate pl-11">{msg.sub}</p>
              <p className="text-xs text-gray-500 truncate pl-11">{msg.preview}</p>
            </div>
          ))}
        </div>
      </div>

      <Card className="hidden lg:flex w-2/3 flex-col relative overflow-hidden">
        <div className="flex justify-between items-start pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500" />
            <div>
              <h2 className="text-white font-semibold">Sarah Chen</h2>
              <p className="text-sm text-gray-400">sarah@techflow.io • CTO at TechFlow Inc.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="flex items-center gap-2"><Archive size={16}/> Archive</Button>
            <Button className="flex items-center gap-2"><Reply size={16}/> Reply</Button>
          </div>
        </div>

        <div className="py-6 flex-1 overflow-y-auto">
          <h1 className="text-2xl font-bold text-white mb-4">AI Integration Project Inquiry</h1>
          <div className="flex items-center gap-4 mb-8 text-sm">
            <span className="text-gray-400">Received: May 12, 2024 at 2:34 PM</span>
            <Badge variant="success">Budget: $5K - $10K</Badge>
          </div>
          <div className="text-gray-300 text-sm leading-relaxed space-y-4">
            <p>Hi,</p>
            <p>I came across your portfolio and was really impressed by the AI Document Analyst project you built...</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-400">
              <li>Build a RAG-based search system</li>
              <li>Integrate with our existing Notion and Confluence docs</li>
              <li>Create a clean, user-friendly interface</li>
              <li>Deploy to our AWS infrastructure</li>
            </ul>
            <p>Our budget is in the $5,000 - $10,000 range, and we're hoping to complete this within 6-8 weeks.</p>
            <p className="mt-6">Best regards,<br/>Sarah Chen<br/>CTO, TechFlow Inc.</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};