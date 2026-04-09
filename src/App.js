import React, { useState, useEffect } from 'react';
import { 
  CloudRain, Sun, Clock, BookOpen, ShoppingBag, 
  MapPin, ShieldCheck, Activity, Eye, Zap, 
  Map, TrendingUp, AlertCircle, CheckCircle2,
  Coffee, Umbrella, Sparkles
} from 'lucide-react';

// --- CORE LOGIC: Intent Engine ---
const calculateIntentScore = (context) => {
  const { weather, time, activity, location } = context;
  
  let chaiIntent = 10;
  let snackIntent = 10;
  let shoppingIntent = 10;

  // Chai/Coffee Logic
  if (time === 'late-night') chaiIntent += 40;
  if (activity === 'studying') chaiIntent += 30;
  if (location === 'library') chaiIntent += 15;
  if (weather === 'rainy') chaiIntent += 20;

  // Hot Snacks/Umbrella Logic
  if (weather === 'rainy') snackIntent += 60;
  if (location === 'street') snackIntent += 20;

  // Shopping Logic
  if (activity === 'shopping' || location === 'mall') shoppingIntent += 70;

  return {
    chai: Math.min(chaiIntent, 100),
    snacks: Math.min(snackIntent, 100),
    shopping: Math.min(shoppingIntent, 100)
  };
};

export default function PHCTSApp() {
  // --- STATE ---
  const [context, setContext] = useState({
    weather: 'sunny',
    time: 'morning',
    activity: 'traveling',
    location: 'street'
  });

  const [intentScores, setIntentScores] = useState({ chai: 10, snacks: 10, shopping: 10 });
  const [autoPilot, setAutoPilot] = useState(false);

  // Update intent scores whenever context changes
  useEffect(() => {
    setIntentScores(calculateIntentScore(context));
  }, [context]);

  // Handle Control Changes
  const updateContext = (key, value) => {
    setContext(prev => ({ ...prev, [key]: value }));
  };

  // --- UI COMPONENTS ---
  const GlassPanel = ({ children, className = "" }) => (
    <div className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl ${className}`}>
      {children}
    </div>
  );

  const NeonBar = ({ value, colorClasses }) => (
    <div className="w-full bg-gray-800/50 rounded-full h-2 mt-2 overflow-hidden border border-white/5">
      <div 
        className={`h-full rounded-full transition-all duration-700 ease-out ${colorClasses}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );

  const HeroSection = () => (
    <div className="text-center py-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-violet-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative z-10">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-white">
          PHCTS
          <span className="block text-4xl md:text-6xl mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
            Life-First Marketing
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light tracking-wide">
          Predicting customer needs before they search. The world's first privacy-first, context-aware local targeting infrastructure.
        </p>
        <button className="group relative px-8 py-4 bg-transparent text-cyan-400 font-bold rounded-full overflow-hidden border border-cyan-400/50 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
          <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-cyan-400/20 transition-all" />
          <span className="relative z-10 flex items-center gap-2">Initialize Engine <Sparkles size={18}/></span>
        </button>
      </div>
    </div>
  );

  const USPGrid = () => {
    const usps = [
      { title: "Non-Search-Based", icon: <Eye size={24}/>, desc: "Fulfillment before the search." },
      { title: "Intent Score™", icon: <Activity size={24}/>, desc: "Algorithmic need prediction." },
      { title: "On-Device Privacy", icon: <ShieldCheck size={24}/>, desc: "100% local processing." },
      { title: "Gap Detection", icon: <AlertCircle size={24}/>, desc: "Competitor downtime alerts." },
      { title: "Zero-Effort Offers", icon: <Zap size={24}/>, desc: "Automated business scaling." },
      { title: "Heatmap Forecasts", icon: <Map size={24}/>, desc: "Visualize future demand." }
    ];

    return (
      <div className="py-16 px-4 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp, i) => (
            <GlassPanel key={i} className="p-6 transition-all duration-300 hover:scale-[1.02] hover:border-cyan-500/30 group">
              <div className="w-12 h-12 bg-gray-800/50 border border-white/5 rounded-xl flex items-center justify-center mb-4 text-cyan-400 group-hover:text-cyan-300 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all">
                {usp.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-100">{usp.title}</h3>
              <p className="text-sm text-gray-400 font-light">{usp.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    );
  };

  const InteractiveDemo = () => {
    const ControlSelect = ({ icon: Icon, value, options, onChange }) => (
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-cyan-400">
          <Icon size={16} />
        </div>
        <select 
          className="appearance-none w-full bg-gray-900/50 border border-white/10 text-gray-200 py-3 pl-10 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all cursor-pointer hover:bg-gray-800/50"
          value={value} 
          onChange={e => onChange(e.target.value)}
        >
          {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    );

    return (
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <h2 className="text-3xl font-black text-center mb-4 text-white">System Telemetry</h2>
        <p className="text-center text-cyan-400 mb-12 font-mono text-sm tracking-widest uppercase opacity-80">&gt; Awaiting context parameters</p>
        
        {/* Controls Panel */}
        <GlassPanel className="p-6 md:p-8 mb-12 border-t-2 border-t-cyan-500/50">
          <h3 className="font-bold mb-6 text-gray-300 flex items-center gap-2 uppercase tracking-wide text-sm">
            <Activity size={18} className="text-cyan-400 animate-pulse" /> Environmental Inputs
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <ControlSelect icon={Sun} value={context.weather} onChange={(v) => updateContext('weather', v)} options={[{value: 'sunny', label: 'Clear Skies'}, {value: 'rainy', label: 'Precipitation'}]} />
             <ControlSelect icon={Clock} value={context.time} onChange={(v) => updateContext('time', v)} options={[{value: 'morning', label: '08:00 AM'}, {value: 'late-night', label: '01:00 AM'}]} />
             <ControlSelect icon={Activity} value={context.activity} onChange={(v) => updateContext('activity', v)} options={[{value: 'traveling', label: 'In Transit'}, {value: 'studying', label: 'Deep Focus'}, {value: 'shopping', label: 'Retail Mode'}]} />
             <ControlSelect icon={MapPin} value={context.location} onChange={(v) => updateContext('location', v)} options={[{value: 'street', label: 'Urban Grid'}, {value: 'library', label: 'Archive/Lib'}, {value: 'mall', label: 'Commercial Zone'}]} />
          </div>
        </GlassPanel>

        {/* Split Screen Views */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Consumer View */}
          <GlassPanel className="p-8 relative overflow-hidden flex flex-col">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
             
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-100 flex items-center gap-2">
                  User Terminal <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                </h3>
                <p className="text-xs font-mono text-gray-500 mt-1 uppercase">Local Node Active</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-full border border-cyan-400/20">
                <ShieldCheck size={14} /> ON-DEVICE ISOLATION
              </div>
            </div>

            <div className="space-y-4 flex-1">
              {intentScores.chai > 60 && (
                <div className="bg-[#0f172a]/80 p-5 rounded-2xl border border-amber-500/30 transform transition-all hover:scale-[1.02] hover:border-amber-400/60 shadow-[0_4px_20px_rgba(245,158,11,0.05)]">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                      <Coffee size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-100 flex items-center justify-between">
                        Cognitive Fatigue Detected 
                        <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded font-mono border border-amber-500/30">INTENT: {intentScores.chai}%</span>
                      </h4>
                      <p className="text-sm text-gray-400 my-2">'The Corner Chai' algorithmically matched for immediate caffeine fulfillment. 20% priority discount routed.</p>
                      <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm px-4 py-2 rounded-lg font-bold w-full hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all">Execute Transaction</button>
                    </div>
                  </div>
                </div>
              )}

              {intentScores.snacks > 60 && (
                <div className="bg-[#0f172a]/80 p-5 rounded-2xl border border-cyan-500/30 transform transition-all hover:scale-[1.02] hover:border-cyan-400/60 shadow-[0_4px_20px_rgba(34,211,238,0.05)]">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                      <Umbrella size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-100 flex items-center justify-between">
                        Adverse Weather Event 
                         <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono border border-cyan-500/30">INTENT: {intentScores.snacks}%</span>
                      </h4>
                      <p className="text-sm text-gray-400 my-2">Shelter and thermal caloric intake recommended. Hot Samosas at Vendor Y proximity: 1.2km.</p>
                      <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm px-4 py-2 rounded-lg font-bold w-full hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all">Initialize Route</button>
                    </div>
                  </div>
                </div>
              )}
              
              {intentScores.shopping > 60 && (
                 <div className="bg-[#0f172a]/80 p-5 rounded-2xl border border-violet-500/30 transform transition-all hover:scale-[1.02] hover:border-violet-400/60 shadow-[0_4px_20px_rgba(139,92,246,0.05)]">
                 <div className="flex gap-4">
                   <div className="w-12 h-12 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                      <ShoppingBag size={24} />
                    </div>
                   <div className="flex-1">
                     <h4 className="font-bold text-gray-100 flex items-center justify-between">
                        Retail Sector Proximity
                         <span className="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded font-mono border border-violet-500/30">INTENT: {intentScores.shopping}%</span>
                      </h4>
                     <p className="text-sm text-gray-400 my-2">Fashion Outlet Z algorithmic pricing active. Contextual discount matching detected.</p>
                     <button className="bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm px-4 py-2 rounded-lg font-bold w-full hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all">Secure Allocation</button>
                   </div>
                 </div>
               </div>
              )}

              {Object.values(intentScores).every(score => score <= 60) && (
                <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-4 py-12">
                  <div className="relative">
                    <Activity size={48} className="opacity-20" />
                    <div className="absolute inset-0 bg-transparent border-t-2 border-cyan-500/50 rounded-full animate-spin w-12 h-12 opacity-50 block" style={{ animationDuration: '3s' }}></div>
                  </div>
                  <p className="font-mono text-sm uppercase tracking-wider">Awaiting Context Spikes...</p>
                </div>
              )}
            </div>
          </GlassPanel>

          {/* Business View */}
          <GlassPanel className="p-8 relative overflow-hidden flex flex-col">
             <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-transparent via-violet-500 to-transparent opacity-50" />
             
             <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-100 uppercase tracking-widest">The Corner Chai</h3>
                <p className="text-xs font-mono text-gray-500 mt-1 uppercase">Merchant Analytics Node</p>
              </div>
              
              {/* Auto Pilot Toggle */}
               <div 
                 className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer border transition-all ${autoPilot ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.1)]' : 'bg-gray-800/50 border-white/10 hover:border-white/30'}`} 
                 onClick={() => setAutoPilot(!autoPilot)}
               >
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] font-mono uppercase text-gray-500">Auto-Pilot</span>
                    <span className={`text-xs font-bold ${autoPilot ? 'text-cyan-400' : 'text-gray-400'}`}>{autoPilot ? 'ENGAGED' : 'STANDBY'}</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${autoPilot ? 'bg-cyan-500' : 'bg-gray-600'}`}>
                     <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${autoPilot ? 'left-[22px]' : 'left-0.5'}`} />
                  </div>
               </div>
            </div>

            {/* Alerts Area */}
            <div className="space-y-4 mb-8 flex-1">
              {autoPilot && intentScores.chai > 60 && (
                <div className="bg-cyan-500/10 border border-cyan-500/30 px-5 py-4 rounded-xl flex items-center gap-4 animate-fade-in">
                  <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-200 text-sm">Automated Distribution Active</h5>
                    <p className="text-xs text-gray-400 mt-0.5">Pushing targeted offers to ~45 localized nodes.</p>
                  </div>
                </div>
              )}

              {context.time === 'late-night' && (
                <div className="bg-red-500/10 border border-red-500/30 px-5 py-4 rounded-xl flex items-start gap-4 animate-fade-in shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                  <div className="p-2 bg-red-500/20 rounded-lg text-red-500 animate-pulse">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-red-400 text-sm tracking-wide">GAP DETECTED: DEMAND CLUSTER</h5>
                    <p className="text-xs text-red-300/80 mt-1 font-mono">Competitor 'Cafe X' offline. Local caffeine intent elevated +30%.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-auto">
               <h4 className="font-bold text-gray-300 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                 <TrendingUp size={16} className="text-violet-400"/> Demand Matrix [T+4H]
               </h4>
               <div className="bg-gray-900/50 p-4 rounded-xl border border-white/5 mb-6">
                 <div className="grid grid-cols-4 gap-2">
                   {[...Array(16)].map((_, i) => {
                     const isHot = (i % 3 === 0) && (intentScores.chai > 50 || intentScores.snacks > 50);
                     const isWarm = (i % 2 === 0) && (intentScores.chai > 30);
                     return (
                        <div key={i} className={`h-8 rounded-lg transition-all duration-700 ${isHot ? 'bg-red-500 border border-red-400 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : isWarm ? 'bg-amber-500/60 border border-amber-500/50' : 'bg-gray-800 border border-white/5'}`}></div>
                     )
                   })}
                 </div>
               </div>
               
              {/* Intent Sparklines */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Coffee/Chai Vector</span>
                    <span className="font-mono text-amber-400 font-bold">{intentScores.chai}%</span>
                  </div>
                  <NeonBar value={intentScores.chai} colorClasses="bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Thermal/Snack Vector</span>
                    <span className="font-mono text-cyan-400 font-bold">{intentScores.snacks}%</span>
                  </div>
                  <NeonBar value={intentScores.snacks} colorClasses="bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                </div>
              </div>
            </div>

          </GlassPanel>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-gray-100 font-sans selection:bg-cyan-500/30">
      <HeroSection />
      <USPGrid />
      <InteractiveDemo />
      <div className="py-8 text-center text-gray-600 font-mono text-xs uppercase tracking-widest border-t border-white/5 mt-12 bg-black/20">
        System Core: Active // Intent Engine: v2.4 // Local Processing: Online
      </div>
    </div>
  );
}

