import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Shield, CheckCircle, Clock } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-16 text-slate-800 select-none">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Upper Sitemaps & Newsletters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Logo & Intro Profile */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-enterprise-blue to-enterprise-azure flex items-center justify-center font-bold text-white text-sm">3i</div>
              <span className="font-extrabold text-sm tracking-wider text-slate-900">3i INFOTECH</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-light max-w-sm">
              Accelerating digital transformation through next-generation cloud architectures, cognitive AI analytics, enterprise software migrations, and zero-trust cybersecurity frameworks.
            </p>
            {/* Local tracking parameters */}
            <div className="text-[10px] font-mono text-slate-400 space-y-1 pt-2">
              <div className="flex items-center gap-1.5">
                <Clock size={10} className="text-enterprise-blue" />
                <span>SERVER TIME: 2026-05-30 UTC</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={10} className="text-enterprise-blue" />
                <span>SECURE SSL SYSTEM TELEMETRY ONLINE</span>
              </div>
            </div>
          </div>

          {/* Links 1: Solutions */}
          <div>
            <h5 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-900 mb-4">Enterprise Services</h5>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link to="/services" className="hover:text-enterprise-blue transition-colors">Cloud Migrations</Link></li>
              <li><Link to="/services" className="hover:text-enterprise-blue transition-colors">Cybersecurity Gate</Link></li>
              <li><Link to="/services" className="hover:text-enterprise-blue transition-colors">AI & Data Analytics</Link></li>
              <li><Link to="/services" className="hover:text-enterprise-blue transition-colors">Application Dev</Link></li>
            </ul>
          </div>

          {/* Links 2: Corporate */}
          <div>
            <h5 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-900 mb-4">Corporate Info</h5>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link to="/about" className="hover:text-enterprise-blue transition-colors">About History</Link></li>
              <li><Link to="/careers" className="hover:text-enterprise-blue transition-colors">Active Careers</Link></li>
              <li><Link to="/investors" className="hover:text-enterprise-blue transition-colors">Investor Relations</Link></li>
              <li><Link to="/blog" className="hover:text-enterprise-blue transition-colors">Insights & Publications</Link></li>
            </ul>
          </div>

          {/* Newsletter Input Form */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-900 mb-4">Publications Registry</h5>
            <p className="text-xs text-slate-500 leading-normal font-light">
              Subscribe to download modern technology whitepapers and cloud migration reports.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-2 bg-emerald-50 border border-emerald-100 rounded-lg text-[10px] text-emerald-800 font-mono">
                <CheckCircle size={12} />
                <span>Subscription registered!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border border-slate-200 text-xs px-3 py-2 rounded-lg focus:border-enterprise-blue focus:outline-none w-full"
                />
                <button type="submit" className="p-2.5 rounded-lg bg-enterprise-blue text-white hover:bg-enterprise-blue/90 transition-colors">
                  <Mail size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Audit Badges Compliance Section */}
        <div className="border-t border-b border-slate-200/80 py-6 flex flex-wrap justify-between items-center gap-4">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Standard Certifications</span>
          <div className="flex flex-wrap gap-3 font-mono text-[9px] text-slate-500 font-bold">
            <span className="px-2.5 py-1.5 rounded bg-white border border-slate-200">ISO-27001 REGISTERED</span>
            <span className="px-2.5 py-1.5 rounded bg-white border border-slate-200">SOC-2 TYPE II AUDITED</span>
            <span className="px-2.5 py-1.5 rounded bg-white border border-slate-200">PCI-DSS SECURITY COMPLIANT</span>
          </div>
        </div>

        {/* Footer Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-400">
          <span>&copy; {new Date().getFullYear()} 3i Infotech Limited. Engineered to Fortune 500 standards.</span>
          <div className="flex gap-4">
            <Link to="/blog" className="hover:text-enterprise-blue transition-colors">Privacy Protocol</Link>
            <Link to="/about" className="hover:text-enterprise-blue transition-colors">Security Disclosures</Link>
            <Link to="/contact" className="hover:text-enterprise-blue transition-colors">System Help Desk</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
