
import React from 'react';
import { SPECIES_DATABASE, LIVE_FEEDS, HEALTHY_HA, INVADED_HA } from '../services/mockData';

interface SidebarProps {
  activeSection: number;
  mapMode: 'standard' | 'satellite';
  onMapModeChange: (mode: 'standard' | 'satellite') => void;
  isDark: boolean;
}

export const SidebarContent: React.FC<SidebarProps> = ({ activeSection, mapMode, onMapModeChange, isDark }) => {
  const panelBg = isDark ? 'bg-slate-800/20 border-slate-800/50' : 'bg-slate-50/50 border-slate-200';
  const labelColor = isDark ? 'text-slate-500' : 'text-slate-400';
  const textColor = isDark ? 'text-slate-200' : 'text-slate-700';

  switch (activeSection) {
    case 0: // Overview
      return (
        <div className="p-6 space-y-8">
          <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] mb-6 ${labelColor}`}>Project Overview</h3>
          <div className="space-y-6">
            <div className={`p-5 rounded-2xl border ${panelBg} shadow-sm`}>
                <div className="flex justify-between items-end mb-3">
                    <span className={`text-[13px] font-bold ${textColor}`}>Restoration Health</span>
                    <span className="text-2xl font-black text-emerald-500">62%</span>
                </div>
                <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '62%' }}></div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${isDark ? 'bg-slate-900/50 border border-slate-800' : 'bg-slate-100'}`}>
                    <p className={`text-[9px] font-black uppercase mb-1 ${labelColor}`}>Healthy</p>
                    <p className="text-xl font-black text-emerald-500">{HEALTHY_HA} HA</p>
                </div>
                <div className={`p-4 rounded-xl ${isDark ? 'bg-slate-900/50 border border-slate-800' : 'bg-slate-100'}`}>
                    <p className={`text-[9px] font-black uppercase mb-1 ${labelColor}`}>Invaded</p>
                    <p className="text-xl font-black text-rose-500">{INVADED_HA} HA</p>
                </div>
            </div>
          </div>
        </div>
      );
    case 1: // Layers
      return (
        <div className="p-6 space-y-10">
          <section>
            <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] mb-6 ${labelColor}`}>Map Interface</h3>
            <div className={`flex p-1.5 rounded-2xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-inner'}`}>
              <button 
                onClick={() => onMapModeChange('standard')}
                className={`flex-1 text-[11px] font-black py-3 rounded-xl transition-all duration-300 ${
                  mapMode === 'standard' ? 'bg-emerald-600 text-white shadow-xl scale-105' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                ADVISOR
              </button>
              <button 
                onClick={() => onMapModeChange('satellite')}
                className={`flex-1 text-[11px] font-black py-3 rounded-xl transition-all duration-300 ${
                  mapMode === 'satellite' ? 'bg-emerald-600 text-white shadow-xl scale-105' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                SATELLITE
              </button>
            </div>
          </section>

          <section>
            <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] mb-6 ${labelColor}`}>Active Overlays</h3>
            <div className="space-y-3">
              {['Ecological Heatmap', 'Wildlife Corridors', 'Shola Zones', 'Tribal Buffers'].map(layer => (
                <label key={layer} className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${isDark ? 'bg-slate-900/40 border-slate-800/50 hover:border-emerald-500/30 hover:bg-slate-900/60' : 'bg-white border-transparent hover:border-slate-200 shadow-sm'}`}>
                  <span className={`text-[13px] font-bold ${textColor}`}>{layer}</span>
                  <input 
                    type="checkbox" 
                    defaultChecked 
                    className={`w-5 h-5 text-emerald-500 rounded border focus:ring-0 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`} 
                  />
                </label>
              ))}
            </div>
          </section>
        </div>
      );
    case 2: // Live Feeds
      return (
        <div className="p-6 space-y-6">
          <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] mb-6 ${labelColor}`}>Live Monitoring</h3>
          {LIVE_FEEDS.map(feed => (
            <div key={feed.id} className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.02] ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <img src={feed.image} className="w-full h-36 object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={feed.label} />
                <div className="p-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full font-black uppercase tracking-widest border border-emerald-500/20">{feed.source}</span>
                        <span className={`text-[10px] font-bold ${labelColor}`}>{feed.timestamp}</span>
                    </div>
                    <p className={`text-sm font-black truncate ${textColor}`}>{feed.label}</p>
                </div>
            </div>
          ))}
        </div>
      );
    case 3: // Species
      return (
        <div className="p-6 space-y-6">
          <h3 className={`text-[11px] font-black uppercase tracking-[0.2em] mb-6 ${labelColor}`}>Botanical Database</h3>
          <div className="space-y-4">
            {SPECIES_DATABASE.map(species => (
              <div key={species.id} className={`flex gap-4 items-center p-4 rounded-2xl border transition-all hover:scale-[1.01] ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                <img src={species.image} className="w-14 h-14 rounded-xl object-cover shadow-lg" alt={species.name} />
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-black truncate ${textColor}`}>{species.name}</h4>
                  <p className={`text-[10px] italic truncate ${labelColor} mb-1.5`}>{species.scientificName}</p>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${species.type === 'native' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>{species.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
};
