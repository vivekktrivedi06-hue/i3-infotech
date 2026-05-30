import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Truck, ShieldAlert, HeartPulse } from 'lucide-react';

export default function Industries() {
  const [selectedInd, setSelectedInd] = useState('bfsi');

  const industries = {
    bfsi: {
      icon: <Landmark size={28} className="text-enterprise-blue" />,
      title: 'BFSI (Banking & Finance)',
      stat: '$500B+',
      statLabel: 'Annual Transactions Processed',
      desc: 'Secure retail ledger networks, AML risk assessments, and compliance logging built to execute at high speeds.',
      success: 'Upgraded database architecture for European retail alliances, bridging mainframe systems with cloud containers safely.'
    },
    logistics: {
      icon: <Truck size={28} className="text-enterprise-blue" />,
      title: 'Logistics & Supply Chain',
      stat: '24M Tons',
      statLabel: 'Cargo Tracked Annually',
      desc: 'Edge-native cargo sensors, automated inventory forecasts, and shipping route telemetry grids reducing transit overheads.',
      success: 'Implemented parts forecasting modules across MEIA warehouses, reducing machinery degradation failures.'
    },
    energy: {
      icon: <ShieldAlert size={28} className="text-enterprise-blue" />,
      title: 'Energy & Utilities',
      stat: '450 MW',
      statLabel: 'Grid Operations Defended',
      desc: 'Network monitoring sensors and zero-trust firewall configurations securing critical power infrastructures.',
      success: 'Deployed zero-trust gateways protecting regional water grid systems from remote port scanning vectors.'
    },
    healthcare: {
      icon: <HeartPulse size={28} className="text-enterprise-blue" />,
      title: 'Healthcare Networks',
      stat: '12M Records',
      statLabel: 'EHR Exchanges Secured',
      desc: 'Consolidated health registers and patient consent files synced cleanly under strict privacy protocols.',
      success: 'Unified clinical data channels across 12 clinical zones, standardizing secure EHR database exchange nodes.'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">TARGET SECTORS</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Vertical Integrations</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Select a sector to review operational statistics and success stories.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(industries).map(([key, ind]) => (
          <div
            key={key}
            onClick={() => setSelectedInd(key)}
            className={`
              p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 select-none h-72 flex flex-col justify-between
              ${selectedInd === key 
                ? 'bg-slate-50 border-enterprise-blue shadow-md' 
                : 'bg-white border-slate-200 hover:border-slate-300'
              }
            `}
          >
            <div className="space-y-4">
              <div className="p-3 bg-white rounded-xl border border-slate-100 w-fit">
                {ind.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{ind.title}</h3>
              <p className="text-[11px] text-slate-500 font-light leading-relaxed">{ind.desc}</p>
            </div>
            
            <div className="border-t border-slate-200/50 pt-3">
              <span className="text-[10px] text-slate-400 font-mono block uppercase">Interactive Metric</span>
              <span className="text-base font-extrabold text-enterprise-blue font-mono mt-0.5 block">{ind.stat}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Success Story Display Panel */}
      <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-enterprise grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-2 space-y-4">
          <span className="text-[10px] text-enterprise-blue font-mono tracking-widest block uppercase font-bold">Sector Success Story:</span>
          <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wider">
            Transforming {industries[selectedInd].title} Operations
          </h4>
          <p className="text-xs text-slate-500 font-light leading-relaxed">
            "{industries[selectedInd].success}"
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-2">
          <span className="text-[9px] text-slate-400 font-mono tracking-widest block uppercase">Metric Achieved</span>
          <span className="text-3xl font-extrabold text-enterprise-blue font-mono block">
            {industries[selectedInd].stat}
          </span>
          <span className="text-[10px] text-slate-500 font-mono leading-none block">
            {industries[selectedInd].statLabel}
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link 
          to="/contact"
          className="px-8 py-3.5 rounded-xl bg-enterprise-blue hover:bg-enterprise-blue/90 text-white font-bold text-xs tracking-widest uppercase shadow-md shadow-enterprise-blue/10 hover:shadow-lg transition-all"
        >
          Request Industry Consultation
        </Link>
      </div>

    </div>
  );
}
