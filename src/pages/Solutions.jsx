import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, ShieldAlert, HeartPulse, ShieldCheck, Factory, ShoppingCart, Radio, CheckCircle } from 'lucide-react';

export default function Solutions() {
  const [activeTab, setActiveTab] = useState('banking');

  const solutions = {
    banking: {
      icon: <Landmark size={24} className="text-enterprise-blue" />,
      title: 'Banking Core Solutions',
      overview: 'Powering retail and corporate banking cores with secure ledger syncing, automated compliance checking, and AML telemetry tools.',
      benefits: ['Reduce audit timelines by 40%', 'Ensure 99.999% transaction success rate', 'Automate regulatory file conversions'],
      features: ['Core Transaction Ledger Vault', 'KYC/AML Automated Scanners', 'Secure ISO-20022 Messaging Systems'],
      caseStudy: 'Modernized core database systems for Global BFSI Alliance, routing mainframes to cloud nodes without transaction delays.',
    },
    insurance: {
      icon: <ShieldAlert size={24} className="text-enterprise-blue" />,
      title: 'Insurance Core Solutions',
      overview: 'Accelerate underwriting and claim validations utilizing cognitive AI rules. Eliminate claim backlogs and verify policy details in seconds.',
      benefits: ['Underwriting assessment speed increased by 65%', 'Claim payouts automated up to 80%', 'Decline fraud vectors during ingestion'],
      features: ['Cognitive Claim Classifier', 'Policy Data Sync Adapters', 'Audit Registry Trails'],
      caseStudy: 'Deployed claim parsing agents for MEIA Insurance, lowering processing cycles from 12 days to sub-minute runtimes.',
    },
    healthcare: {
      icon: <HeartPulse size={24} className="text-enterprise-blue" />,
      title: 'Healthcare System Solutions',
      overview: 'Protect patient records and verify clinical data across hospital registries. Secure REST/WebSocket interfaces conforming to strict privacy standards.',
      benefits: ['Ensures compliance with local patient privacy laws', 'Consolidate EHR records across legacy systems', 'Reduce network sync overheads by 50%'],
      features: ['Encrypted EHR Data Exchange', 'Intrusion Blocker Edge Nodes', 'Patient Consent Registers'],
      caseStudy: 'Linked hospital databases across 12 medical zones, standardizing secure APIs for patient transfer files.',
    },
    government: {
      icon: <ShieldCheck size={24} className="text-enterprise-blue" />,
      title: 'Government Data Solutions',
      overview: 'Secure public registries and identity records. Deploy zero-trust configurations protecting high-value datasets from unauthorized port scanning.',
      benefits: ['Consolidate local registry updates', 'Defend citizen identities with RSA algorithms', 'Zero security compromises logged'],
      features: ['Zero-Trust Security Gateways', 'Immutable Registry Ledger', 'Citizen Access Portals'],
      caseStudy: 'Built secure public registration meshes for APAC local councils, standardizing digital identity security cards.',
    },
    manufacturing: {
      icon: <Factory size={24} className="text-enterprise-blue" />,
      title: 'Manufacturing Supply Chain',
      overview: 'Predict supply chain delays, optimize inventory storage, and automate machinery maintenance cycles utilizing cognitive rule sets.',
      benefits: ['Machinery maintenance overhead reduced by 22%', 'Inventory forecasting accuracy up to 92%', 'Optimize shipping routes'],
      features: ['Predictive Machinery Telemetry', 'Supply Chain Resource Planner', 'Green Energy Compute Clusters'],
      caseStudy: 'Optimized machinery sensors for Nexus Logistics, automating part orders prior to runtime degradation.',
    },
    retail: {
      icon: <ShoppingCart size={24} className="text-enterprise-blue" />,
      title: 'Omnichannel Retail Solutions',
      overview: 'Optimize retail checkout paths, synchronize multi-channel inventories, and generate personalized product recommendations for customers.',
      benefits: ['Checkout latency under 4ms', 'Synchronized real-time inventory counts', 'Recommendation ROI up to 18%'],
      features: ['High-performance Inventory Bridge', 'Checkout Processing Vault', 'AI Recommendation Pipeline'],
      caseStudy: 'Unified online and physical checkout systems for Retail Alliance, improving transaction handling capacity.',
    },
    telecommunications: {
      icon: <Radio size={24} className="text-enterprise-blue" />,
      title: 'Telecom Network Solutions',
      overview: 'Optimize edge computing nodes, evaluate packet route efficiency, and secure user data streams across distributed network grids.',
      benefits: ['Route traffic latency decreased by 15%', 'Verify edge configurations 24/7', 'Self-healing connection loops'],
      features: ['Edge Node Traffic Router', 'Network Latency Monitor', 'TLS Handshake Validation'],
      caseStudy: 'Managed edge container networks for APAC telecom nodes, keeping data traffic flowing during peak cycles.',
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">ENTERPRISE SOLUTIONS</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Sector Architectures</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Select an industry solution below to review benefits, features, and case studies.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-slate-200 pb-6">
        {Object.keys(solutions).map((key) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`
              px-5 py-2.5 rounded-xl border text-xs font-bold font-mono tracking-wider uppercase transition-all duration-300
              ${activeTab === key 
                ? 'bg-enterprise-blue border-enterprise-blue text-white shadow-md shadow-enterprise-blue/10' 
                : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-800'
              }
            `}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Tab Content Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              {solutions[activeTab].icon}
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 uppercase">{solutions[activeTab].title}</h3>
          </div>
          
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            {solutions[activeTab].overview}
          </p>

          <div className="space-y-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold border-b border-slate-100 pb-1.5">Business Benefits:</span>
            <div className="space-y-2 text-xs font-mono text-slate-600">
              {solutions[activeTab].benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-enterprise-blue shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h4 className="font-mono text-xs text-enterprise-blue font-bold uppercase tracking-wider">Features Implemented:</h4>
            <div className="space-y-2 text-xs font-mono text-slate-600">
              {solutions[activeTab].features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-enterprise-blue shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise space-y-2.5">
            <span className="text-[9px] text-slate-400 font-mono tracking-widest block uppercase font-bold">Sector Case Study:</span>
            <p className="text-[11px] text-slate-500 font-light leading-relaxed italic">
              "{solutions[activeTab].caseStudy}"
            </p>
          </div>

          <div className="pt-2">
            <Link 
              to={`/contact?solution=${activeTab}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-enterprise-blue hover:bg-enterprise-blue/90 text-white font-bold text-xs tracking-widest uppercase shadow-md shadow-enterprise-blue/10 hover:shadow-lg transition-all"
            >
              Get Consultation on {activeTab.toUpperCase()}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
