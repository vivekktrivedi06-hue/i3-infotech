import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Shield, Cpu, BarChart3, Settings, Code, Zap, Layers, X, Check } from 'lucide-react';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'cloud',
      icon: <Cloud className="text-enterprise-blue" size={24} />,
      title: 'Cloud Services',
      short: 'Migrate enterprise mainframes into hybrid server networks cleanly.',
      desc: 'We construct secure, scalable cloud adapters linking localized mainframes directly to public cloud nodes (AWS, Azure, Google Cloud). This preserves data structures while enabling serverless execution.',
      features: ['Mainframe Migration Bridge', 'Multi-Cloud Mesh Management', 'Automated Database Backups', 'Auto-scaling Clusters'],
      sla: '99.999% Service Uptime Guaranteed'
    },
    {
      id: 'cyber',
      icon: <Shield className="text-enterprise-blue" size={24} />,
      title: 'Cybersecurity Guard',
      short: 'Zero-trust perimeter security blocking scanning anomalies.',
      desc: 'Deploy edge IPS/IDS sensors that continuously track IP scanning attempts, payload validation flags, and network packets, isolating compromised database nodes in real-time.',
      features: ['IPS/IDS Telemetry Blockers', 'Zero-Trust Gateways', 'RSA-4096 Key Encryption', 'Incident Compliance Reports'],
      sla: 'Sub-second quarantine reaction'
    },
    {
      id: 'ai',
      icon: <Cpu className="text-enterprise-blue" size={24} />,
      title: 'Artificial Intelligence',
      short: 'Custom neural reasoners and automated workflows.',
      desc: 'Integrate LLM structures and automated classifiers directly into Oracle/SAP ERP databases to analyze inventory flows, predict supply chain bottlenecks, and sort dense text.',
      features: ['Automated ERP Parsing', 'Predictive Resource Modeler', 'Orchestration Neural Agents', 'Vector Database Systems'],
      sla: '98%+ Ingestion Accuracy Metrics'
    },
    {
      id: 'data',
      icon: <BarChart3 className="text-enterprise-blue" size={24} />,
      title: 'Data Analytics',
      short: 'Convert raw logs into clean business indexes.',
      desc: 'Pipeline logs are monitored in flight using SVG streaming visual tools, exposing processing bottlenecks, transaction lags, and database query faults before they reach users.',
      features: ['Real-Time SVG Log Charts', 'Telemetry Data Storage', 'Bottleneck Scanners', 'Audit Log Exporters'],
      sla: 'Sub-15ms processing latency analytics'
    },
    {
      id: 'managed',
      icon: <Settings className="text-enterprise-blue" size={24} />,
      title: 'Managed IT Services',
      short: 'Constant monitoring of edge systems and server nodes.',
      desc: 'Outsource the operational overhead of managing physical processors, virtual RAM pools, and networking ports. Our operations engineers verify security matrices 24/7.',
      features: ['Virtual RAM Configurations', 'Active Node Diagnostics', 'Help Desk Resolution Queues', 'SLA Health Inspections'],
      sla: '24/7/365 active telemetry'
    },
    {
      id: 'dev',
      icon: <Code className="text-enterprise-blue" size={24} />,
      title: 'Application Development',
      short: 'Construct secure cloud-native containers and micro-APIs.',
      desc: 'Build highly responsive Web and API components structured on modern container meshes. Standardize REST/WebSocket gateways for all internal data sharing.',
      features: ['REST/WebSocket API Frameworks', 'Containerized App Architectures', 'OAuth Auth Protocols', 'Strict Input Check Sanitizers'],
      sla: 'Clean code compile audits'
    },
    {
      id: 'digital',
      icon: <Zap className="text-enterprise-blue" size={24} />,
      title: 'Digital Transformation',
      short: 'Re-engineer core institutional processes into unified systems.',
      desc: 'Align executive objectives with digital toolsets. We review process cycles and build automation blueprints to shift manual jobs into zero-touch triggers.',
      features: ['System Integration Blueprints', 'Automation Strategy Audits', 'Stakeholder ROI Trackers', 'Cognitive Workflow Matrices'],
      sla: 'Guaranteed overhead decreases'
    },
    {
      id: 'infra',
      icon: <Layers className="text-enterprise-blue" size={24} />,
      title: 'Infrastructure Modernization',
      short: 'Upgrade legacy hardware rigs to green energy processors.',
      desc: 'Dismantle inefficient physical server nodes and migrate workloads to consolidated green-energy data arrays, improving system performance indices.',
      features: ['Green Data Compute Nodes', 'Hardware Efficiency Assessments', 'Rack Density Optimization', 'Consolidated Server Banks'],
      sla: 'PUE target levels under 1.05 PUE'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Services Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">SERVICES ARCHITECTURE</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Dedicated Capabilities</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Click on any service card to review technical details, target features, and SLAs.</p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div 
            key={service.id}
            onClick={() => setSelectedService(service)}
            className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise hover-lift cursor-pointer flex flex-col justify-between h-64 select-none"
          >
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 w-fit">
                {service.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{service.title}</h3>
              <p className="text-[11px] text-slate-500 font-light leading-relaxed">{service.short}</p>
            </div>
            <span className="text-[9px] font-mono text-enterprise-blue font-bold tracking-widest uppercase flex items-center gap-1">
              Analyze Specs &gt;
            </span>
          </div>
        ))}
      </div>

      {/* DETAILED MODAL VIEWER */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-6 select-none">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 max-w-lg w-full relative shadow-2xl space-y-6">
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 focus:outline-none"
            >
              <X size={18} />
            </button>

            {/* Header info */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-enterprise-blue">
                {selectedService.icon}
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base uppercase">{selectedService.title}</h4>
                <span className="text-[9px] text-enterprise-azure font-mono font-bold uppercase tracking-wider block mt-0.5">{selectedService.sla}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-light leading-relaxed">
              {selectedService.desc}
            </p>

            {/* Features check list */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold border-b border-slate-100 pb-1.5">Capabilities:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-600">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <Check size={12} className="text-enterprise-blue shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 text-xs font-semibold uppercase text-slate-500 hover:text-slate-900"
              >
                Close Spec
              </button>
              <Link 
                to="/contact?type=service"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 text-xs font-bold uppercase rounded-lg bg-enterprise-blue text-white hover:bg-enterprise-blue/90 transition-colors"
              >
                Request Consultation
              </Link>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
