import React, { useState } from 'react';
import { Award, CheckCircle, TrendingUp, DollarSign, Clock } from 'lucide-react';

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState(0);

  const cases = [
    {
      title: 'Mainframe Database Migration for BFSI Giant',
      client: 'Global BFSI Alliance',
      metrics: { roi: '40% Overhead Save', speed: '99.999% Uptime Sync', time: '12 Months Run' },
      overview: 'Migrated highly complex, legacy transactional database tables off a 1990 mainframe system directly into containerized Kubernetes networks.',
      solutions: ['Integrated Orion Database Parser', 'Assembled shadow sync ledgers', 'Conformed transaction routes to PCI-DSS standards'],
      testimonial: '3i Infotech facilitated a major system transition without a single transaction failure. The data sync is exceptionally stable.',
      author: 'Marcus Wright, Chief Technology Architect'
    },
    {
      title: 'Edge Inventory Telemetry & Forecasting',
      client: 'Nexus Logistics Corp',
      metrics: { roi: '18% Speed Gain', speed: '92% Forecasting Accuracy', time: '6 Months Run' },
      overview: 'Deployed active sensors and cognitive analysis agents across 42 shipping warehouses, predicting machinery degradation.',
      solutions: ['Deployed Aura AI telemetry nodes', 'Synced Machinery data logs', 'Optimized supply chain routing coordinates'],
      testimonial: 'The forecasting algorithm successfully flags equipment issues prior to part failures. Shipping latency decreases monthly.',
      author: 'Sarah Connor, VP of Operations'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">CASE ARCHIVE</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Customer Success Stories</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Explore in-depth operational metrics and ROI records verified across global clients.</p>
      </div>

      {/* Case Rotator Controls */}
      <div className="flex justify-center gap-3">
        {cases.map((c, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCase(idx)}
            className={`
              px-4 py-2 rounded-lg border text-[10px] font-mono font-bold uppercase transition-all
              ${activeCase === idx 
                ? 'bg-enterprise-blue border-enterprise-blue text-white shadow-md' 
                : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700'
              }
            `}
          >
            {c.client}
          </button>
        ))}
      </div>

      {/* Active Case Details Panel */}
      <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-enterprise grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Core details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] text-enterprise-blue font-mono tracking-widest block uppercase font-bold">ACTIVE PROJECT SUMMARY</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 uppercase">{cases[activeCase].title}</h3>
          </div>

          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            {cases[activeCase].overview}
          </p>

          <div className="space-y-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold border-b border-slate-200 pb-1.5">Solutions Deployed:</span>
            <div className="space-y-2 text-xs font-mono text-slate-600">
              {cases[activeCase].solutions.map((sol, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-enterprise-blue shrink-0" />
                  <span>{sol}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics side card */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h4 className="font-mono text-xs text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100 pb-2">ROI Verification Metrics</h4>
            <div className="space-y-3 font-mono text-xs text-slate-700">
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="flex items-center gap-1"><DollarSign size={12} className="text-enterprise-blue" /> Cost Save:</span>
                <span className="font-bold text-enterprise-blue">{cases[activeCase].metrics.roi}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="flex items-center gap-1"><TrendingUp size={12} className="text-enterprise-blue" /> Speed index:</span>
                <span className="font-bold">{cases[activeCase].metrics.speed}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="flex items-center gap-1"><Clock size={12} className="text-enterprise-blue" /> Timeline:</span>
                <span className="font-bold">{cases[activeCase].metrics.time}</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative">
            <span className="text-3xl text-slate-100 absolute top-2 left-2 font-serif select-none">“</span>
            <p className="text-[11px] text-slate-500 font-light leading-relaxed italic relative z-10">
              "{cases[activeCase].testimonial}"
            </p>
            <div className="mt-4 border-t border-slate-100 pt-2 text-[10px] font-mono text-slate-400">
              <span className="font-bold text-slate-700 block">{cases[activeCase].author}</span>
              <span>{cases[activeCase].client} Client Partner</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
