import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Target, Users, Clock, Tag } from 'lucide-react';

export const StrategyDocs: React.FC = () => {
  return (
    <div id="strategy-docs" className="p-8 space-y-16 max-w-7xl mx-auto">
      {/* 1. Customer Personas */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
          <div className="w-8 h-1 bg-mcd-yellow rounded-full" />
          Customer Personas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PersonaCard 
            name="Sarah Miller" 
            age={34} 
            job="Soccer Mom" 
            motivation="Quick, peaceful family dinner" 
            painPoints={["Bulk ordering", "No kids bundles"]} 
            active
            cta="One-Tap Reorder"
          />
          <PersonaCard 
            name="Jake Chen" 
            age={21} 
            job="Gamer" 
            motivation="Late-night refueling" 
            painPoints={["Delivery tracking", "Late menu"]} 
            cta="Explore Late Night"
          />
          <PersonaCard 
            name="Elena Rodriguez" 
            age={42} 
            job="Nurse" 
            motivation="Morning fuel" 
            painPoints={["Wait estimates", "Light breakfast"]} 
            cta="Order Breakfast"
          />
          <PersonaCard 
            name="Dave Thompson" 
            age={55} 
            job="Foreman" 
            motivation="Max value" 
            painPoints={["Rewards progress", "Stacking deals"]} 
            cta="Redeem Points"
          />
        </div>
      </section>

      {/* 2. CRO Analysis */}
      <section>
         <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
          <div className="w-8 h-1 bg-mcd-red rounded-full" />
          Analytics & UX Benchmarks
        </h2>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-sm mb-4 uppercase tracking-tighter">Competitor Edge</h3>
              <ul className="space-y-4 text-[11px] text-slate-600">
                <li className="flex gap-3 items-start">
                  <div className="bg-slate-50 p-1.5 rounded text-mcd-yellow"><Zap className="w-3 h-3" /></div>
                  <p><strong>BK:</strong> One-Click Reorder prominence.</p>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="bg-slate-50 p-1.5 rounded text-mcd-red"><Zap className="w-3 h-3" /></div>
                  <p><strong>KFC:</strong> Sensory 'Crunch' visualization.</p>
                </li>
              </ul>
            </div>
            
            <div className="lg:col-span-2 bg-[#111827] p-6 rounded-2xl text-white shadow-xl flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Gemini System Logic</h3>
              </div>
              <div className="bg-black/40 rounded-xl p-4 font-mono text-[10px] text-green-300 flex-1">
                // System Prompt<br/>
                [SYSTEM]: Act as McDonald's Expert.<br/>
                [CONTEXT]: User is ordering at 11:45 PM.<br/>
                [LOGIC]: Recommend McDouble + Oreo Pie.<br/><br/>
                // Upsell JSON Output:<br/>
                {'{'}<br/>
                &nbsp;&nbsp;"item": "McFlurry Oreo",<br/>
                &nbsp;&nbsp;"urgency": "HIGH"<br/>
                {'}'}
              </div>
            </div>
          </div>
          
          <div className="bg-mcd-red/5 p-6 rounded-2xl border border-mcd-red/10">
            <h3 className="text-xs font-bold text-mcd-red uppercase mb-4">Recommended Hero Flow</h3>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
              <span className="bg-white px-3 py-1 rounded shadow-sm border border-slate-100">Dynamic Greeting</span>
              <ArrowRight className="w-3 h-3 text-slate-300" />
              <span className="bg-white px-3 py-1 rounded shadow-sm border border-slate-100">Sensory Food BG</span>
              <ArrowRight className="w-3 h-3 text-slate-300" />
              <span className="bg-mcd-yellow px-3 py-1 rounded shadow-sm text-mcd-red uppercase">Order Now</span>
              <ArrowRight className="w-3 h-3 text-slate-300" />
              <span className="bg-white px-3 py-1 rounded shadow-sm border border-slate-100">Local Proof</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Analytics Report */}
      <section className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest">Digital Performance Brief</h2>
          <span className="text-[10px] text-slate-400 font-medium">Q4 Roadmap // v2.1</span>
        </div>
        <div className="grid grid-cols-3 gap-6 text-center">
          <StatBox label="LCP" value="1.2s" change="↑ 0.4s" color="text-green-600" />
          <StatBox label="AOV" value="$16.42" change="↑ $1.10" color="text-green-600" />
          <StatBox label="Conversion" value="4.8%" change="↓ 1.2%" color="text-red-600" />
        </div>
      </section>
    </div>
  );
};

const PersonaCard = ({ name, age, job, motivation, painPoints, active, cta }: any) => (
  <div className={`bg-white p-6 rounded-xl border-l-4 ${active ? 'border-mcd-yellow' : 'border-slate-300'} shadow-sm hover:shadow-md transition-all group flex flex-col h-full`}>
    <div className="flex justify-between items-start mb-4">
      <h3 className="font-bold text-sm text-slate-900">{name}, {age}</h3>
      <span className="text-[9px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-bold uppercase">{job}</span>
    </div>
    <div className="space-y-4 flex-1">
      <p className="text-[11px] text-slate-600 italic leading-tight">"{motivation}."</p>
      <div className="space-y-1">
         <span className="text-[9px] font-black uppercase text-slate-400 block">Critical Gaps</span>
         <ul className="text-[10px] space-y-1 text-slate-500">
          {painPoints.map((p: string) => <li key={p} className="flex gap-1"><span>•</span>{p}</li>)}
        </ul>
      </div>
    </div>
    <div className="pt-6">
      <button className={`w-full py-2 rounded-lg text-[10px] font-bold uppercase transition-colors ${active ? 'bg-mcd-red text-white hover:bg-red-700' : 'bg-slate-100 text-slate-400'}`}>
        {cta}
      </button>
    </div>
  </div>
);

const StatBox = ({ label, value, change, color }: any) => (
  <div>
    <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className={`text-2xl font-black ${color}`}>{value}</p>
    <p className="text-[10px] font-medium text-slate-400">{change}</p>
  </div>
);
