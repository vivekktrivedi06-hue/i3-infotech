import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Cpu, Cloud, HelpCircle, ChevronDown, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);

  const stats = [
    { value: '1,000+', label: 'Clients Globally' },
    { value: '50+', label: 'Countries Active' },
    { value: '25+', label: 'Years Experience' },
    { value: 'Millions', label: 'Users Served' }
  ];

  const features = [
    { icon: <Cpu className="text-enterprise-blue" size={24} />, title: 'Cognitive Automation', desc: 'Infuse manual resource databases and ERP matrices with automated learning models.' },
    { icon: <Cloud className="text-enterprise-blue" size={24} />, title: 'Cloud Modernization', desc: 'Scale computing parameters smoothly, combining localized mainframes with Kubernetes edge networks.' },
    { icon: <Shield className="text-enterprise-blue" size={24} />, title: 'Zero-Trust Gateways', desc: 'Deploy intrusion threat scanners that isolate nodes instantly upon detecting abnormal access sweeps.' }
  ];

  const faqs = [
    { q: 'How does 3i Infotech facilitate legacy database migrations?', a: 'We employ automated parser models that translate old schemas (COBOL, static databases) into containerized server schemas, limiting transaction service interruptions.' },
    { q: 'What compliance matrices do your systems support?', a: 'Our infrastructures are SOC-2 audited, ISO-27001 certified, and comply fully with international payment standard regulations (PCI-DSS).' },
    { q: 'Can we schedule a custom system audit?', a: 'Yes. Use our Inquire/Contact scheduler to book a consultation window with our cloud engineers.' }
  ];

  return (
    <div className="relative w-full space-y-24 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        {/* Soft Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60 pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-enterprise-blue/10 bg-enterprise-blue/5 text-[10px] font-bold tracking-widest text-enterprise-blue uppercase font-mono">
            <Sparkles size={12} />
            Delivering Enterprise Excellence
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Accelerating Digital <br className="hidden md:inline" />
            Transformation Through <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-enterprise-blue via-enterprise-azure to-enterprise-blue bg-clip-text text-transparent">
              AI, Cloud & Cybersecurity
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-500 font-light leading-relaxed">
            Delivering next-generation technology solutions that empower enterprises worldwide. Re-engineer legacy networks, automate transaction pipelines, and protect computing parameters at scale.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link 
              to="/solutions" 
              className="px-8 py-3.5 rounded-xl bg-enterprise-blue hover:bg-enterprise-blue/90 text-white font-bold text-xs tracking-widest uppercase shadow-md shadow-enterprise-blue/10 hover:shadow-lg transition-all"
            >
              Explore Solutions
            </Link>
            <Link 
              to="/contact?type=consultation" 
              className="px-8 py-3.5 rounded-xl border border-slate-200 hover:border-enterprise-blue text-slate-700 hover:text-enterprise-blue font-bold text-xs tracking-widest uppercase transition-all"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS PANEL */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-enterprise text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-1">
              <span className="text-3xl md:text-5xl font-extrabold tracking-tight text-enterprise-blue font-sans">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider block font-mono font-semibold">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CAPABILITIES FEATURE GRID */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900">Platform Core Capabilities</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light">Custom software blocks configured to optimize resource outputs and lower latencies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-50/50 border border-slate-200 hover-lift space-y-4">
              <div className="p-3 bg-white rounded-lg w-fit shadow-sm border border-slate-100">
                {feat.icon}
              </div>
              <h3 className="text-md font-bold text-slate-900 uppercase tracking-wider">{feat.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ACCORDION FAQ */}
      <section className="max-w-4xl mx-auto px-6 space-y-8">
        <h3 className="text-xl md:text-3xl font-extrabold text-slate-900 text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-colors">
              <button 
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full px-6 py-4 text-left flex justify-between items-center text-xs md:text-sm font-semibold text-slate-800 hover:text-enterprise-blue focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown size={16} className={`transition-transform duration-300 ${activeFaq === i ? 'rotate-180 text-enterprise-blue' : 'text-slate-400'}`} />
              </button>
              {activeFaq === i && (
                <div className="px-6 pb-4 text-xs text-slate-500 font-light leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl bg-gradient-to-r from-enterprise-blue to-enterprise-azure p-8 md:p-12 text-center text-white space-y-6 shadow-xl overflow-hidden">
          {/* Subtle decoration vector */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
          
          <h3 className="text-2xl md:text-4xl font-extrabold uppercase">Ready to Modernize Your Technology?</h3>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/80 font-light leading-relaxed">
            Inquire today to schedule an architecture design run with our consulting engineers. Learn how to bridge old datatypes to containers.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-6 py-3.5 rounded-xl bg-white text-enterprise-blue font-bold text-xs tracking-widest uppercase hover:bg-slate-50 transition-colors shadow-lg"
            >
              Inquire Portal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
