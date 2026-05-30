import React from 'react';
import { Award, Target, Eye, ShieldCheck, MapPin } from 'lucide-react';

export default function About() {
  const leadership = [
    { name: 'Thompson Vance', role: 'Chief Executive Officer', desc: 'Over 25 years leading strategic enterprise upgrades across international BFSI firms.' },
    { name: 'Dr. Aris Vance', role: 'Head of AI Laboratories', desc: 'Prevising neural mapping networks and containerized rule configurations.' },
    { name: 'Sarah Jenkins', role: 'VP of Cybersecurity', desc: 'Architecting zero-trust perimeter firewalls protecting transactional structures.' }
  ];

  const milestones = [
    { year: '1993', title: 'Corporate Foundation', desc: 'Formed with a focus to construct scalable registry databases for banking systems.' },
    { year: '2005', title: 'Global Delivery Nodes', desc: 'Expanded delivery offices into London, New York, and Singapore, syncing systems.' },
    { year: '2018', title: 'Cloud Infrastructure Integration', desc: 'Standardized API adapters bridging localized mainframe units to serverless nodes.' },
    { year: '2026+', title: 'Cognitive Automation System', desc: 'Fusing machine learning parameters into ERP databases and compliance pipelines.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
      {/* 1. HEADER STORY */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">ABOUT 3I INFOTECH</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Pioneering Cognitive Technology Systems
          </h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            For three decades, **3i Infotech** has engineered the foundational networks behind global logistics hubs, transaction ledgers, and government databases.
          </p>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            Today, we look past static database migrations. Our mission targets the intersection of artificial intelligence, serverless computing, and edge security, converting standard systems into self-governing code assets.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-enterprise space-y-6 relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-enterprise-blue/10 rounded-xl text-enterprise-blue">
              <Award size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-sm tracking-wider">Quality Certifications</h4>
              <span className="text-[10px] text-slate-400 block font-mono">STANDARDS MET</span>
            </div>
          </div>
          <div className="space-y-3 font-mono text-[10px] text-slate-600">
            <div className="flex justify-between p-2.5 bg-white border border-slate-100 rounded"><span>ISO 9001:2015</span><span>Verified</span></div>
            <div className="flex justify-between p-2.5 bg-white border border-slate-100 rounded"><span>CMMI DEV Version 2.0</span><span>Maturity Level 3</span></div>
          </div>
        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-enterprise space-y-4">
          <Target className="text-enterprise-blue" size={24} />
          <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Our Core Mission</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-light">
            To deliver highly secure, scalable, and self-governing technology modules that eliminate manual transaction overheads and safe-guard global company datasets.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-enterprise space-y-4">
          <Eye className="text-enterprise-blue" size={24} />
          <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Our Platform Vision</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-light">
            To build a world where legacy technology components and cloud-native Kubernetes grids communicate seamlessly under unified AI management.
          </p>
        </div>
      </section>

      {/* 3. INTERACTIVE TIMELINE */}
      <section className="space-y-12">
        <div className="text-center space-y-3">
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900 uppercase">Institutional Roadmap</h3>
          <p className="text-xs md:text-sm text-slate-500 font-light">A timeline of system milestones and technical transformations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6">
          {milestones.map((m, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
              <span className="text-2xl font-black font-mono text-enterprise-blue/20 block">{m.year}</span>
              <h4 className="font-bold text-slate-900 text-sm uppercase">{m.title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-light">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LEADERSHIP */}
      <section className="space-y-12">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 text-center uppercase">Executive Leadership</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadership.map((leader, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-enterprise-blue text-sm mx-auto">
                {leader.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm uppercase">{leader.name}</h4>
                <span className="text-[10px] text-enterprise-blue font-mono font-bold uppercase tracking-wider block mt-1">{leader.role}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">{leader.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
