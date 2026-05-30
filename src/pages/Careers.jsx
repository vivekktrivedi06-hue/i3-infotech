import React, { useState } from 'react';
import { Briefcase, ArrowRight, X, CheckCircle, Upload, Heart, Shield, Award } from 'lucide-react';

export default function Careers() {
  const [filterDept, setFilterDept] = useState('all');
  const [applyJob, setApplyJob] = useState(null);
  const [appStep, setAppStep] = useState(1);
  const [appInputs, setAppInputs] = useState({ name: '', email: '', resume: '', exp: '3-5 years' });

  const benefits = [
    { icon: <Heart className="text-enterprise-blue" size={20} />, title: 'Health & Wellness', desc: 'Premium comprehensive health coverage parameters for you and family.' },
    { icon: <Shield className="text-enterprise-blue" size={20} />, title: 'Retirement Security', desc: '401(k) allocations with direct company-wide matching logic.' },
    { icon: <Award className="text-enterprise-blue" size={20} />, title: 'Education Allowances', desc: 'Direct financial assistance for certifications and technology degrees.' }
  ];

  const jobs = [
    { id: 'ai-lead', role: 'AI Reasoning Engineer', dept: 'ai', location: 'Mumbai / Hybrid', details: 'Optimize LLM pipelines, customize logic parameters, and evaluate active inference speeds.' },
    { id: 'sec-mesh', role: 'Zero-Trust Mesh Specialist', dept: 'cyber', location: 'London / Remote', details: 'Deploy edge IPS/IDS telemetry systems, construct packet analyzers, and monitor database threat quarantine routines.' },
    { id: 'cld-dev', role: 'Mainframe Bridge Developer', dept: 'dev', location: 'Singapore / Office', details: 'Maintain API wrappers, write schema parsers, and synchronize mainframe data logs.' }
  ];

  const handleAppSubmit = (e) => {
    e.preventDefault();
    if (appStep === 1) {
      setAppStep(2);
    } else {
      setAppStep(3);
      setTimeout(() => {
        setAppStep(1);
        setApplyJob(null);
        setAppInputs({ name: '', email: '', resume: '', exp: '3-5 years' });
      }, 3000);
    }
  };

  const filteredJobs = jobs.filter(j => filterDept === 'all' || j.dept === filterDept);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">CAREER PORTAL</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Join Our Technology Team</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Explore active roles across AI, cybersecurity, and cloud engineering divisions.</p>
      </div>

      {/* Benefits grid */}
      <section className="space-y-8">
        <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 text-center uppercase">Corporate Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="p-3 bg-white border border-slate-100 rounded-lg w-fit text-enterprise-blue shadow-sm">
                {b.icon}
              </div>
              <h4 className="font-bold text-slate-900 text-sm uppercase">{b.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-light">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job filter & Listings */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-200 pb-4">
          <h3 className="text-xl font-extrabold text-slate-900 uppercase">Active Openings</h3>
          <div className="flex gap-2">
            {['all', 'ai', 'cyber', 'dev'].map(dept => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className={`px-3 py-1.5 rounded-lg border text-[9px] font-mono font-bold uppercase transition-all ${filterDept === dept ? 'bg-enterprise-blue border-enterprise-blue text-white' : 'border-slate-200 bg-white text-slate-400'}`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div key={job.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-slate-300 transition-colors">
              <div>
                <span className="text-[8px] font-mono text-enterprise-blue font-bold uppercase tracking-wider bg-enterprise-blue/5 px-2 py-0.5 rounded">
                  {job.dept.toUpperCase()}
                </span>
                <h4 className="font-extrabold text-slate-900 text-base mt-2 uppercase tracking-wide">{job.role}</h4>
                <p className="text-xs text-slate-500 font-light max-w-xl mt-1">{job.details}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-2 block">{job.location}</span>
              </div>
              <button 
                onClick={() => setApplyJob(job)}
                className="px-4 py-2 text-xs font-bold uppercase rounded-lg bg-enterprise-blue text-white hover:bg-enterprise-blue/90 transition-colors shrink-0"
              >
                Apply for Node
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* JOB APPLICATION WIZARD MODAL */}
      {applyJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-6 select-none">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 max-w-md w-full relative shadow-2xl space-y-6">
            
            <button 
              onClick={() => { setApplyJob(null); setAppStep(1); }}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 focus:outline-none"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Briefcase className="text-enterprise-blue" size={20} />
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm uppercase">Application Wizard</h4>
                <span className="text-[9px] text-slate-400 font-mono tracking-widest block uppercase mt-0.5">{applyJob.role}</span>
              </div>
            </div>

            {appStep === 3 ? (
              <div className="py-8 text-center space-y-3 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto">
                  <CheckCircle size={20} />
                </div>
                <h5 className="font-bold text-slate-900 text-sm uppercase">Submission Completed</h5>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  Your application token and credentials registry have been successfully logged to our HR database.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAppSubmit} className="space-y-4 font-mono text-xs">
                
                {appStep === 1 && (
                  <div className="space-y-4">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest border-b border-slate-100 pb-1.5">Step 1: Identity & Credentials</span>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 uppercase font-bold block">Candidate Name</label>
                      <input 
                        type="text" 
                        required 
                        value={appInputs.name}
                        onChange={(e) => setAppInputs({...appInputs, name: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none"
                        placeholder="Sarah Connor"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 uppercase font-bold block">Contact Email</label>
                      <input 
                        type="email" 
                        required 
                        value={appInputs.email}
                        onChange={(e) => setAppInputs({...appInputs, email: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none"
                        placeholder="sarah@company.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 uppercase font-bold block">Resume File Link / Code</label>
                      <input 
                        type="text" 
                        required 
                        value={appInputs.resume}
                        onChange={(e) => setAppInputs({...appInputs, resume: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none"
                        placeholder="https://drive.google.com/..."
                      />
                    </div>
                  </div>
                )}

                {appStep === 2 && (
                  <div className="space-y-4">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest border-b border-slate-100 pb-1.5">Step 2: Technical Scope</span>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 uppercase font-bold block">Years of Relevant Experience</label>
                      <select 
                        value={appInputs.exp}
                        onChange={(e) => setAppInputs({...appInputs, exp: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-enterprise-blue focus:outline-none text-slate-500"
                      >
                        <option>1-3 years</option>
                        <option>3-5 years</option>
                        <option>5-8 years</option>
                        <option>8+ years (Senior Tech Node)</option>
                      </select>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-[9px] text-slate-400 leading-normal">
                      By proceeding, you authorize 3i Infotech to query your file registry details for background verifications.
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  {appStep === 2 && (
                    <button 
                      type="button" 
                      onClick={() => setAppStep(1)}
                      className="px-4 py-2 text-xs font-bold uppercase text-slate-400 hover:text-slate-900"
                    >
                      Back
                    </button>
                  )}
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 rounded-xl bg-enterprise-blue text-white font-bold text-xs uppercase hover:bg-enterprise-blue/90"
                  >
                    {appStep === 1 ? 'Next Step' : 'Submit Node Application'}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
