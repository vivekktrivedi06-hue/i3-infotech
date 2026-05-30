import React, { useState } from 'react';
import { Search, Sparkles, Filter, X, CheckCircle } from 'lucide-react';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [demoProduct, setDemoProduct] = useState(null);
  const [demoRegistered, setDemoRegistered] = useState(false);
  const [demoInputs, setDemoInputs] = useState({ name: '', email: '', note: '' });

  const products = [
    { id: 'orion', name: 'ORION ERP Modernizer', category: 'erp', version: 'v5.2-LTS', desc: 'Automated mainframe database schema parser translating legacy setups into clean micro-APIs.', specs: 'Translates 100K tables in sub-hour runs with full schema logs.' },
    { id: 'aura', name: 'AURA Cognitive AI Core', category: 'ai', version: 'v3.5-Active', desc: 'Predictive analytics algorithms evaluating database inputs to forecast logistic delays.', specs: 'Inference rate under 14ms on standard neural arrays.' },
    { id: 'shield', name: 'SHIELD Edge IPS Firewall', category: 'cyber', version: 'v9.4.1', desc: 'Quarantine scanners blocking intrusion scans at connection boundaries.', specs: 'Isolates target database grids instantly.' },
    { id: 'nexus', name: 'NEXUS Container Orchestrator', category: 'cloud', version: 'v1.2.8', desc: 'Dynamic load balancing systems syncing localized processors with Kubernetes nodes.', specs: 'Handles 100Gbps network bandwidth throughputs.' }
  ];

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setDemoRegistered(true);
    setTimeout(() => {
      setDemoRegistered(false);
      setDemoProduct(null);
      setDemoInputs({ name: '', email: '', note: '' });
    }, 3000);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">PRODUCT CATALOG</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Enterprise Software Systems</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Search and filter our software catalog. Click Request Demo to verify system runs.</p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 border border-slate-200 p-4 rounded-2xl">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search software catalog..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono focus:border-enterprise-blue focus:outline-none"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
          {['all', 'erp', 'ai', 'cyber', 'cloud'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`
                px-4 py-2 rounded-lg border text-[10px] font-mono font-bold uppercase transition-all whitespace-nowrap
                ${filterCategory === cat 
                  ? 'bg-enterprise-blue border-enterprise-blue text-white' 
                  : 'border-slate-200 bg-white text-slate-400 hover:text-slate-800'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProducts.map((p) => (
          <div key={p.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise flex flex-col justify-between h-72">
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <span className="text-[9px] font-mono text-enterprise-blue font-bold uppercase tracking-wider bg-enterprise-blue/5 px-2 py-0.5 rounded">
                  {p.category.toUpperCase()}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{p.version}</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wider">{p.name}</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">{p.desc}</p>
              <div className="text-[10px] font-mono text-slate-400 bg-slate-50 p-2.5 rounded border border-slate-100 mt-2">
                <span className="font-bold text-slate-700">SPECS:</span> {p.specs}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                onClick={() => setDemoProduct(p)}
                className="px-4 py-2 text-xs font-bold uppercase rounded-lg bg-enterprise-blue text-white hover:bg-enterprise-blue/90 transition-colors shadow-md shadow-enterprise-blue/10"
              >
                Request Software Demo
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="col-span-2 py-12 text-center text-xs font-mono text-slate-400">
            No matching enterprise products found.
          </div>
        )}
      </div>

      {/* DEMO REGISTRATION MODAL */}
      {demoProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 max-w-md w-full relative shadow-2xl space-y-6 select-none">
            
            <button 
              onClick={() => setDemoProduct(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 focus:outline-none"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2">
              <Sparkles className="text-enterprise-blue" size={20} />
              <h4 className="font-extrabold text-slate-900 text-base uppercase">Request Demo Sandbox</h4>
            </div>

            <p className="text-xs text-slate-500 font-light">
              Submit your corporate credentials to schedule a live sandbox demonstration run for <strong className="text-slate-800">{demoProduct.name}</strong>.
            </p>

            {demoRegistered ? (
              <div className="py-6 text-center space-y-3 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle size={20} />
                </div>
                <h5 className="font-bold text-slate-900 text-sm uppercase">Sandbox Token Allocated</h5>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  A gateway validation email containing execution variables has been sent to your registry email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-4 font-mono text-xs">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase font-bold block">Developer Name</label>
                  <input 
                    type="text" 
                    required 
                    value={demoInputs.name}
                    onChange={(e) => setDemoInputs({...demoInputs, name: e.target.value})}
                    placeholder="Sarah Connor" 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase font-bold block">Corporate Email</label>
                  <input 
                    type="email" 
                    required 
                    value={demoInputs.email}
                    onChange={(e) => setDemoInputs({...demoInputs, email: e.target.value})}
                    placeholder="sarah@cyberdyne.org" 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase font-bold block">Integration Details</label>
                  <textarea 
                    rows="2" 
                    value={demoInputs.note}
                    onChange={(e) => setDemoInputs({...demoInputs, note: e.target.value})}
                    placeholder="Optionally specify database formats..." 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none resize-none"
                  />
                </div>
                
                <button 
                  type="submit" 
                  className="w-full py-3 rounded-xl bg-enterprise-blue text-white font-bold text-xs uppercase hover:bg-enterprise-blue/90"
                >
                  Allocate Sandbox Token
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
