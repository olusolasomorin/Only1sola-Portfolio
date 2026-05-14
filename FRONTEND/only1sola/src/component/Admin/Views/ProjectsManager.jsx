import React from 'react';
import { motion } from 'motion/react';
import { Search, Plus, MoreVertical } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const ProjectsManager = () => {
  const projects = [
    { title: "AI Document Analyst", type: "AI System", date: "Updated 2 days ago", status: "PUBLISHED", tags: ["LangChain", "OpenAI"], color: "from-teal-500/20 to-blue-900/20" },
    { title: "E-Commerce Platform", type: "Full-Stack", date: "Updated 5 days ago", status: "PUBLISHED", tags: ["React", "Node.js"], color: "from-green-500/20 to-emerald-900/20" },
    { title: "FinTech Dashboard", type: "UI/UX Design", date: "Updated 1 week ago", status: "DRAFT", tags: ["Figma"], color: "from-purple-500/20 to-fuchsia-900/20", badge: 'warning' },
    { title: "Multi-Agent Workflow", type: "AI System", date: "Updated 3 days ago", status: "PUBLISHED", tags: ["LangGraph", "Python"], color: "from-indigo-500/20 to-blue-900/20" },
    { title: "SaaS Analytics", type: "Full-Stack", date: "Updated 1 week ago", status: "PUBLISHED", tags: ["React", "PostgreSQL"], color: "from-blue-500/20 to-cyan-900/20" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 z-10 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-white">Projects Manager</h1>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search projects..." className="w-full bg-[#1C1E26] border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[#00E5FF]/50" />
          </div>
          <Button className="shrink-0"><Plus size={16} className="inline mr-2" />New Project</Button>
        </div>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-400">
        <div className="flex bg-[#1C1E26] rounded-lg p-1">
          <button className="px-4 py-1.5 bg-white/10 text-white rounded-md">Grid</button>
          <button className="px-4 py-1.5 hover:text-white rounded-md transition-colors">Table</button>
        </div>
        <span>12 projects total</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {projects.map((proj, idx) => (
          <Card key={idx} className="p-0 overflow-hidden flex flex-col hover:border-white/20 transition-colors cursor-pointer group">
            <div className={`h-32 bg-gradient-to-br ${proj.color} relative`}>
              <div className="absolute inset-0 bg-[#14151C]/40 mix-blend-overlay"></div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <Badge variant={proj.badge || 'success'}>{proj.status}</Badge>
                <MoreVertical size={16} className="text-gray-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-white font-semibold mb-1">{proj.title}</h3>
              <p className="text-xs text-gray-400 mb-4">{proj.type} • {proj.date}</p>
              <div className="flex gap-2 mt-auto">
                {proj.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-1 bg-white/5 border border-white/5 rounded text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </Card>
        ))}
        <Card className="border-dashed border-2 border-gray-600 bg-transparent flex flex-col items-center justify-center text-gray-400 hover:text-[#00E5FF] hover:border-[#00E5FF] transition-all cursor-pointer min-h-[240px]">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#00E5FF]/10">
            <Plus size={24} />
          </div>
          <span className="font-medium">Add New Project</span>
        </Card>
      </div>
    </motion.div>
  );
};