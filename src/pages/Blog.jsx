import React, { useState } from 'react';
import { Search, Clock, FileText, ArrowRight } from 'lucide-react';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const posts = [
    { id: 1, title: 'The Cognitive ERP Transition', category: 'cloud', date: 'May 2026', read: '8 min read', desc: 'An engineering blueprint detailing the gradual transition from monolithic Oracle ERP database schemas to modular Kubernetes containers.' },
    { id: 2, title: 'Zero-Trust Edge Security in BFSI', category: 'cyber', date: 'April 2026', read: '12 min read', desc: 'Evaluating database isolation metrics and firewall signature sweep mitigations during active intrusion telemetry runs.' },
    { id: 3, title: 'Optimizing Neural Weights on GPU Nodes', category: 'ai', date: 'March 2026', read: '6 min read', desc: 'A guide to optimizing LLM inference rates and parameter configurations on distributed computing processors.' }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">INSIGHTS & PUBLICATIONS</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Technology Whitepapers</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Search and read our latest architectural analyses and cloud migration guides.</p>
      </div>

      {/* Search & Categories controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 border border-slate-200 p-4 rounded-2xl">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search insights articles..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono focus:border-enterprise-blue focus:outline-none"
          />
        </div>

        <div className="flex gap-2">
          {['all', 'ai', 'cloud', 'cyber'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg border text-[10px] font-mono font-bold uppercase transition-all ${activeCategory === cat ? 'bg-enterprise-blue border-enterprise-blue text-white' : 'border-slate-200 bg-white text-slate-400'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <div key={post.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise flex flex-col justify-between h-80">
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
                <span>{post.date}</span>
                <span className="flex items-center gap-1"><Clock size={10} /> {post.read}</span>
              </div>
              <span className="text-[8px] font-mono text-enterprise-blue font-bold uppercase tracking-wider bg-enterprise-blue/5 px-2 py-0.5 rounded w-fit block">
                {post.category.toUpperCase()}
              </span>
              <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide leading-tight">{post.title}</h4>
              <p className="text-[11px] text-slate-500 font-light leading-relaxed">{post.desc}</p>
            </div>
            
            <a 
              href="/contact?type=whitepaper" 
              className="text-xs text-enterprise-blue font-bold uppercase tracking-wider hover:text-enterprise-blue/80 transition-colors flex items-center gap-1.5 pt-4 border-t border-slate-100 mt-4"
            >
              Download PDF Report <ArrowRight size={12} />
            </a>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="col-span-3 py-12 text-center text-xs font-mono text-slate-400">
            No matching insights articles found.
          </div>
        )}
      </div>

    </div>
  );
}
