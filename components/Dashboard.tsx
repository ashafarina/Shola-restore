
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TOTAL_AREA_HA, INVADED_HA, HEALTHY_HA } from '../services/mockData';

const recoveryHistory = [
  { name: '2020', healthy: 100, invaded: 1900 },
  { name: '2021', healthy: 250, invaded: 1750 },
  { name: '2022', healthy: 400, invaded: 1600 },
  { name: '2023', healthy: 520, invaded: 1480 },
  { name: '2024', healthy: 600, invaded: 1400 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 p-8 bg-gray-950 overflow-y-auto space-y-12">
      <div className="max-w-4xl mx-auto space-y-12 pb-24">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Target Area</p>
                <p className="text-4xl font-black text-white">{TOTAL_AREA_HA} <span className="text-sm font-normal text-gray-500">HA</span></p>
            </div>
            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl border-l-4 border-l-red-500">
                <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mb-1">Invaded (70%)</p>
                <p className="text-4xl font-black text-white">{INVADED_HA} <span className="text-sm font-normal text-gray-500">HA</span></p>
            </div>
            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl border-l-4 border-l-green-500">
                <p className="text-green-500 text-[10px] font-bold uppercase tracking-widest mb-1">Healthy Recovery</p>
                <p className="text-4xl font-black text-white">{HEALTHY_HA} <span className="text-sm font-normal text-gray-500">HA</span></p>
            </div>
        </div>

        <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-2xl">
          <div className="mb-8">
            <h3 className="text-xl font-black text-white">Biodiversity Recovery Timeline</h3>
            <p className="text-gray-400 text-sm">Tracking healthy Shola expansion vs. Invasive reduction</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recoveryHistory}>
                <defs>
                  <linearGradient id="colorHealthy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInvaded" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="healthy" stroke="#22c55e" fillOpacity={1} fill="url(#colorHealthy)" strokeWidth={3} />
                <Area type="monotone" dataKey="invaded" stroke="#ef4444" fillOpacity={1} fill="url(#colorInvaded)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-900/10 p-8 rounded-3xl border border-blue-900/30">
                <h4 className="font-bold text-blue-400 mb-2">Ecological Impact Score</h4>
                <p className="text-3xl font-black mb-4">+18% <span className="text-sm font-medium text-gray-400">YOY</span></p>
                <p className="text-xs text-gray-400 leading-relaxed">Systematic removal of invasive Wattle has resulted in a 12% increase in groundwater levels across the NH181 catchment buffer.</p>
            </div>
            <div className="bg-green-900/10 p-8 rounded-3xl border border-green-900/30">
                <h4 className="font-bold text-green-400 mb-2">Species Reintroduction</h4>
                <p className="text-3xl font-black mb-4">42 <span className="text-sm font-medium text-gray-400">SIGHTINGS</span></p>
                <p className="text-xs text-gray-400 leading-relaxed">Nilgiri Tahr and Leopard sightings have increased in restored Shola corridors, indicating successful habitat reconnection.</p>
            </div>
        </div>
      </div>
    </div>
  );
};
