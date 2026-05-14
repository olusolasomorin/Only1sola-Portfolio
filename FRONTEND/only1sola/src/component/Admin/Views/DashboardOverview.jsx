import React from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const DashboardOverview = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 z-10 relative">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-5xl font-primary text-white mb-1">Dashboard Overview</h1>
        <p className="text-sm text-gray-400">Welcome back! Here's what's happening.</p>
      </div>
      <div className="flex gap-3">
        <Button variant="secondary">Export Data</Button>
        <Button className="flex items-center gap-2"><Plus size={16} /> Add Project</Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { title: 'Visitors Today', value: '2,847', trend: '+12.5% from yesterday', color: 'bg-cyan-400' },
        { title: 'Messages', value: '24', trend: '+3 new this week', color: 'bg-green-400' },
        { title: 'Projects Live', value: '12', trend: '2 in draft', color: 'bg-purple-400' },
        { title: 'Page Views', value: '89.2K', trend: '+5.1% this month', color: 'bg-pink-400' },
      ].map((stat, i) => (
        <Card key={i} className="flex flex-col gap-2">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${stat.color}`} />
            <span className="text-sm text-gray-400">{stat.title}</span>
          </div>
          <span className="text-3xl font-bold text-white">{stat.value}</span>
          <span className="text-xs text-gray-500">{stat.trend}</span>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 h-80 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-white">Visitors Over Time</span>
          <select className="bg-transparent text-sm text-gray-400 border-none outline-none">
            <option>Last 30 days</option>
          </select>
        </div>
        <div className="flex-1 border border-white/5 rounded-xl bg-[#1A1C23] flex items-center justify-center text-gray-600">
          Chart Area
        </div>
      </Card>
      <Card className="h-80 flex flex-col">
        <span className="text-sm font-medium text-white mb-4">Traffic Sources</span>
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-32 h-32 rounded-full border-[16px] border-[#00E5FF] border-r-[#00E676] border-b-[#7C3AED] border-l-[#3B82F6]" />
          <div className="w-full space-y-2 text-sm">
            <div className="flex justify-between text-gray-400"><span><span className="text-[#00E5FF] mr-2">●</span>Direct</span><span className="text-white">42%</span></div>
            <div className="flex justify-between text-gray-400"><span><span className="text-[#00E676] mr-2">●</span>LinkedIn</span><span className="text-white">28%</span></div>
          </div>
        </div>
      </Card>
    </div>

    <Card>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-medium text-white">Recent Messages</span>
        <span className="text-sm text-[#00E5FF] cursor-pointer hover:underline">View All</span>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="text-xs uppercase border-b border-white/5">
            <tr>
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Subject</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Sarah Chen', email: 'sarah@techflow.io', sub: 'AI Integration Project', date: '2h ago' },
              { name: 'Michael R.', email: 'm.rodriguez@sterling.law', sub: 'RAG System Inquiry', date: '5h ago' },
              { name: 'Emma T.', email: 'emma@dataviz.com', sub: 'Dashboard Design', date: '1d ago' },
            ].map((row, i) => (
              <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                <td className="py-4 text-white flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500" />
                  {row.name}
                </td>
                <td className="py-4">{row.email}</td>
                <td className="py-4">{row.sub}</td>
                <td className="py-4">{row.date}</td>
                <td className="py-4"><Button variant="secondary" className="px-3 py-1 text-xs">View</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </motion.div>
);