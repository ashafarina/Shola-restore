
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { 
  BarChart3, 
  Map as MapIcon, 
  MessageSquare, 
  LayoutDashboard, 
  Layers, 
  Activity, 
  BookOpen,
  Wifi,
  WifiOff,
  Target,
  ShieldCheck,
  Zap,
  ChevronDown,
  Settings,
  Globe,
  User
} from 'lucide-react';
import { CENTER_LAT, CENTER_LNG } from './services/mockData';
import { MapLayers } from './components/MapLayers';
import { Dashboard } from './components/Dashboard';
import { EcoTraceAI } from './components/EcoTraceAI';
import { SidebarContent } from './components/Sidebars';
import { MapViewState } from './types';

// Helper component for map legend items
const LegendItem = ({ label, color, isDark }: { label: string; color: string; isDark: boolean }) => (
  <div className="flex items-center gap-3">
    <div className={`w-3 h-3 rounded-full ${color}`}></div>
    <span className={`text-[11px] font-bold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{label}</span>
  </div>
);

// Helper component for navigation buttons
const NavButton = ({ active, icon: Icon, label, onClick, isDark }: { active: boolean; icon: any; label: string; onClick: () => void; isDark: boolean }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all ${
      active 
        ? (isDark ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-900 text-white shadow-md') 
        : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600')
    }`}
  >
    <Icon size={18} />
    <span className="text-xs font-black uppercase tracking-widest">{label}</span>
  </button>
);

const userIcon = (mode: 'standard' | 'satellite') => L.divIcon({
  className: mode === 'standard' ? 'user-pulse-blue' : 'user-pulse-green',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const MapController = ({ view }: { view: MapViewState }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(view.center, view.zoom, { animate: true });
  }, [view, map]);
  return null;
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stats' | 'map' | 'ai' | 'settings'>('map');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSidebarSection, setActiveSidebarSection] = useState(1); // Default to Layers in Explorer
  const [userPos] = useState<[number, number]>([11.350, 76.548]); // Updated to stay on the newly slanted blue line
  const [isOffline] = useState(false);
  const [mapMode, setMapMode] = useState<'standard' | 'satellite'>('standard');
  const [mapView, setMapView] = useState<MapViewState>({ center: [CENTER_LAT, CENTER_LNG], zoom: 14 });

  const sidebarIcons = [
    { icon: LayoutDashboard, label: 'Overview' },
    { icon: Layers, label: 'Layers' },
    { icon: Activity, label: 'Feeds' },
    { icon: BookOpen, label: 'Species' }
  ];

  const handleMapControl = (action: string) => {
    if (action.toLowerCase().includes('nh181')) {
        setMapView({ center: [11.36, 76.55], zoom: 16 });
    }
  };

  const mapTiles = {
    standard: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
  };

  const isDark = mapMode === 'satellite';

  return (
    <div className={`flex h-screen font-sans overflow-hidden transition-all duration-300 ${isDark ? 'bg-[#0a0c10] text-white' : 'bg-[#f8fafc] text-slate-900'}`}>
      
      {/* 1. Left Navigation Rail */}
      <aside className={`w-[72px] flex flex-col items-center py-6 gap-8 z-[1001] shadow-2xl transition-colors duration-300 ${isDark ? 'bg-[#0f172a] border-r border-slate-800' : 'bg-[#0f172a]'}`}>
        <div className={`p-2 rounded-xl mb-4 transition-colors ${isDark ? 'bg-emerald-600/80' : 'bg-emerald-500'}`}>
          <Target className="text-white" size={24} />
        </div>
        <div className="flex flex-col gap-6">
          {sidebarIcons.map((item, idx) => (
            <button 
              key={idx}
              onClick={() => {
                setActiveSidebarSection(idx);
                setSidebarOpen(true);
              }}
              className={`p-3 rounded-xl transition-all ${
                sidebarOpen && activeSidebarSection === idx 
                  ? (isDark ? 'bg-slate-800 text-emerald-400' : 'bg-slate-800 text-emerald-400')
                  : 'text-slate-500 hover:text-slate-300'
              }`}
              title={item.label}
            >
              <item.icon size={22} />
            </button>
          ))}
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="mt-auto p-3 text-slate-500 hover:text-slate-300">
          <ChevronDown className={sidebarOpen ? 'rotate-90' : '-rotate-90'} size={20} />
        </button>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className={`h-[64px] border-b flex items-center justify-between px-6 z-50 transition-colors ${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-4">
            <h1 className={`text-lg font-black tracking-tighter flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              EcoTrace <span className="text-emerald-500">AI</span>
            </h1>
            <div className={`h-4 w-[2px] ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}></div>
            <span className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Nilgiris Restoration</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-2 ${isDark ? 'text-emerald-400' : 'text-slate-500'}`}>
              {isOffline ? <WifiOff size={16} className="text-rose-500" /> : <Wifi size={16} className="text-emerald-500" />}
              <span className="text-[10px] font-black uppercase tracking-widest">{isOffline ? 'Offline' : 'Live Sync'}</span>
            </div>
            <button className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-400'}`}>
              <MessageSquare size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs shadow-inner">K</div>
          </div>
        </header>

        {/* 3. Central Working Area */}
        <div className="flex-1 flex overflow-hidden">
          <section className="flex-1 flex flex-col relative overflow-hidden">
            
            {/* Restoration Target Banner */}
            <div className={`p-4 px-8 flex items-center justify-between shadow-sm z-[40] transition-colors ${isDark ? 'bg-[#0f172a]/90 backdrop-blur-sm border-b border-slate-800' : 'bg-white border-b border-slate-100'}`}>
              <div className="flex items-center gap-8 flex-1">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${isDark ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
                    <Target size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-black uppercase leading-none mb-1.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Restoration Target</span>
                    <div className="flex items-center gap-4">
                      <div className={`w-56 h-3 rounded-full overflow-hidden border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                        <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: '62%' }}></div>
                      </div>
                      <span className={`text-sm font-black ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>62.0%</span>
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-8">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={20} className="text-blue-500" />
                    <div className="flex flex-col">
                      <span className={`text-sm font-black ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Healthy</span>
                      <span className={`text-[10px] font-bold uppercase tracking-tighter ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Native Status</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap size={20} className="text-amber-500" />
                    <div className="flex flex-col">
                      <span className={`text-sm font-black ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Active</span>
                      <span className={`text-[10px] font-bold uppercase tracking-tighter ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Corridor Safety</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 relative flex overflow-hidden">
              {sidebarOpen && (
                <aside className={`w-[320px] border-r z-[100] animate-slide-in transition-colors ${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="flex-1 h-full overflow-y-auto custom-scrollbar">
                    <SidebarContent 
                      activeSection={activeSidebarSection} 
                      mapMode={mapMode} 
                      onMapModeChange={setMapMode}
                      isDark={isDark}
                    />
                  </div>
                </aside>
              )}

              <div className="flex-1 relative">
                {activeTab === 'map' && (
                  <div className="h-full w-full relative">
                    <MapContainer 
                      center={mapView.center} 
                      zoom={mapView.zoom} 
                      scrollWheelZoom={true}
                      zoomControl={false}
                      className="h-full w-full"
                    >
                      <TileLayer 
                        url={mapTiles[mapMode]} 
                        attribution={mapMode === 'satellite' ? 'Esri' : 'OSM'}
                      />
                      <MapController view={mapView} />
                      <MapLayers onPhotoClick={() => {}} isHistorical={false} mode={mapMode} />
                      
                      {/* Karthick's Live Location - Strategic placement on blue line */}
                      <Marker position={userPos} icon={userIcon(mapMode)}>
                        <Popup>
                          <div className="p-2 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                              <User size={16} />
                            </div>
                            <div>
                              <p className="font-black text-xs text-slate-800 uppercase tracking-tighter">Karthick</p>
                              <p className="text-[10px] text-blue-500 font-bold uppercase">Corridor Supervisor</p>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    </MapContainer>

                    <div className={`absolute bottom-6 right-6 z-[1000] p-5 rounded-2xl shadow-2xl border min-w-[200px] transition-colors duration-300 ${isDark ? 'bg-[#0f172a]/95 backdrop-blur-md border-slate-700' : 'bg-white border-slate-200'}`}>
                      <h4 className={`text-[10px] font-black uppercase mb-5 flex items-center gap-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Layers size={14} /> Data Layers
                      </h4>
                      <div className="space-y-4">
                        <LegendItem label="Invasives" color="bg-rose-500" isDark={isDark} />
                        <LegendItem label="Shola Native" color="bg-emerald-500" isDark={isDark} />
                        <LegendItem label="Grazing Lands" color="bg-purple-500" isDark={isDark} />
                        <LegendItem label="Elephant Path" color="bg-blue-900" isDark={isDark} />
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'stats' && <div className="h-full bg-slate-950"><Dashboard /></div>}
                {activeTab === 'ai' && <div className="h-full bg-slate-950"><EcoTraceAI onMapControl={handleMapControl} onSpeciesIdentified={() => {}} /></div>}
              </div>

              {mapMode === 'standard' && (
                <aside className="w-[400px] border-l border-slate-200 bg-white z-[101] hidden lg:flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
                  <header className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg">
                      <MessageSquare size={16} className="text-emerald-600" />
                    </div>
                    <h3 className="font-black text-xs text-slate-800 uppercase tracking-tighter">EcoTrace AI Advisor</h3>
                  </header>
                  <div className="flex-1 overflow-hidden">
                    <EcoTraceAI onMapControl={handleMapControl} onSpeciesIdentified={() => {}} />
                  </div>
                </aside>
              )}
            </div>
          </section>
        </div>

        {/* 4. Bottom Navigation Bar */}
        <footer className={`h-[68px] flex items-center justify-center gap-3 p-3 px-8 border-t z-[2000] transition-colors ${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'}`}>
          <NavButton active={activeTab === 'map'} icon={MapIcon} label="Map" onClick={() => setActiveTab('map')} isDark={isDark} />
          <NavButton active={activeTab === 'stats'} icon={BarChart3} label="Stats" onClick={() => setActiveTab('stats')} isDark={isDark} />
          
          {isDark ? (
            <>
              <NavButton active={activeTab === 'ai'} icon={Globe} label="Satellite Mode" onClick={() => setActiveTab('ai')} isDark={isDark} />
              <NavButton active={activeTab === 'settings'} icon={Settings} label="Settings" onClick={() => setActiveTab('settings')} isDark={isDark} />
            </>
          ) : (
             <div className="flex-1 flex justify-end">
                <button 
                  onClick={() => setMapMode('satellite')} 
                  className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Switch to Satellite
                </button>
             </div>
          )}
        </footer>
      </div>
    </div>
  );
};

export default App;
