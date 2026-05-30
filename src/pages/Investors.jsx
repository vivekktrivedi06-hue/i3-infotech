import React, { useState } from 'react';
import { Download, FileText, CheckCircle, Clock } from 'lucide-react';

export default function Investors() {
  const [downloadingFile, setDownloadingFile] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const reports = [
    { title: 'Annual Performance Report FY 2025-26', type: 'Annual Report', size: '4.8 MB', file: 'annual_report_2026.pdf' },
    { title: 'Q1 Financial Results Statement', type: 'Quarterly Release', size: '1.2 MB', file: 'q1_results_2026.pdf' },
    { title: 'Corporate Governance Guidelines & Codes', type: 'Governance', size: '2.4 MB', file: 'governance_code_2026.pdf' }
  ];

  const triggerDownload = (report) => {
    if (downloadingFile) return;
    setDownloadingFile(report.file);
    setDownloadProgress(10);

    // Simulate progress updates
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadingFile(null);
            setDownloadProgress(0);
            alert(`File ${report.file} download completed successfully (Simulated).`);
          }, 600);
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">INVESTOR RELATIONS</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Shareholder Registry</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Access financial highlights, corporate disclosures, and download annual reports.</p>
      </div>

      {/* Financial KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue FY26', value: '$240M' },
          { label: 'EBITDA Growth Q1', value: '+18.4%' },
          { label: 'EPS Dividend Yield', value: '3.42%' },
          { label: 'Cash Reserves', value: '$84.2M' }
        ].map((kpi, i) => (
          <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-mono block uppercase">{kpi.label}</span>
            <span className="text-2xl font-extrabold text-enterprise-blue font-mono block mt-1">{kpi.value}</span>
          </div>
        ))}
      </section>

      {/* Download Center & Progress Tracker */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-6">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-extrabold text-slate-900 uppercase">Download Center</h3>
          
          <div className="space-y-4">
            {reports.map((rep, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-enterprise flex justify-between items-center gap-4 hover:border-slate-300 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-enterprise-blue">
                    <FileText size={20} />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-enterprise-blue font-bold uppercase tracking-wider bg-enterprise-blue/5 px-2 py-0.5 rounded">
                      {rep.type}
                    </span>
                    <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm mt-1.5 uppercase tracking-wide">{rep.title}</h4>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{rep.size} | PDF File</span>
                  </div>
                </div>

                <button 
                  onClick={() => triggerDownload(rep)}
                  disabled={downloadingFile !== null}
                  className="p-3 rounded-lg bg-slate-50 hover:bg-enterprise-blue/10 text-slate-600 hover:text-enterprise-blue border border-slate-100 hover:border-enterprise-blue/20 transition-all disabled:opacity-50"
                >
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Governance / Download logs */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-900 border-b border-slate-200 pb-2">Corporate Governance</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              3i Infotech maintains absolute integrity. Review our board of directors codes of conduct and auditing profiles.
            </p>
            <div className="space-y-2 text-[10px] font-mono text-slate-500">
              <div className="flex justify-between"><span>Auditor:</span><span className="font-bold text-slate-700">TCS Alliance</span></div>
              <div className="flex justify-between"><span>Registrar:</span><span className="font-bold text-slate-700">BFSI Registry</span></div>
            </div>
          </div>

          {/* Real-time progress notifier */}
          {downloadingFile && (
            <div className="p-5 rounded-2xl bg-white border border-enterprise-blue/20 shadow-md space-y-3 font-mono text-xs text-slate-600 animate-pulse">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1"><Clock size={12} className="text-enterprise-blue" /> Download progress:</span>
                <span className="font-bold text-enterprise-blue">{downloadProgress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-enterprise-blue h-full transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
              </div>
              <span className="text-[8px] text-slate-400 block truncate">FILE: {downloadingFile}</span>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
