import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formInputs, setFormInputs] = useState({ name: '', email: '', query: '', solution: 'Cloud Services' });
  
  // Meeting Scheduler State
  const [selectedDate, setSelectedDate] = useState('2026-06-01');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [meetingBooked, setMeetingBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormInputs({ name: '', email: '', query: '', solution: 'Cloud Services' });
    }, 3000);
  };

  const handleBookMeeting = (e) => {
    e.preventDefault();
    setMeetingBooked(true);
    setTimeout(() => {
      setMeetingBooked(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-enterprise-blue font-mono text-xs tracking-widest font-bold block uppercase">GET IN TOUCH</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 uppercase">Connect with our Team</h2>
        <p className="text-xs md:text-sm text-slate-500 font-light">Submit an architecture inquiry or schedule a meeting slot directly with our consultants.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Form and Locations */}
        <div className="space-y-8">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise">
            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Submit Inquiry</h3>
            
            {formSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto">
                  <CheckCircle size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm uppercase">Inquiry Received</h4>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">Our systems integration queue has logged your validation ticket.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs text-slate-600">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] text-slate-400 uppercase font-bold block">Company Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formInputs.name}
                      onChange={(e) => setFormInputs({...formInputs, name: e.target.value})}
                      placeholder="e.g. Cyberdyne Inc" 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:border-enterprise-blue focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] text-slate-400 uppercase font-bold block">Corporate Email</label>
                    <input 
                      type="email" 
                      required 
                      value={formInputs.email}
                      onChange={(e) => setFormInputs({...formInputs, email: e.target.value})}
                      placeholder="name@company.com" 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:border-enterprise-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-bold block">Objective Integration Domain</label>
                  <select 
                    value={formInputs.solution}
                    onChange={(e) => setFormInputs({...formInputs, solution: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:border-enterprise-blue focus:outline-none text-slate-500"
                  >
                    <option>Cloud Services</option>
                    <option>Cybersecurity System</option>
                    <option>AI Solutions</option>
                    <option>BFSI Core Solutions</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-bold block">System Inquiry Specs</label>
                  <textarea 
                    rows="3" 
                    required 
                    value={formInputs.query}
                    onChange={(e) => setFormInputs({...formInputs, query: e.target.value})}
                    placeholder="Describe legacy stack objectives..." 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:border-enterprise-blue focus:outline-none resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3 rounded-xl bg-enterprise-blue text-white font-bold text-xs uppercase hover:bg-enterprise-blue/90 transition-colors"
                >
                  Submit Inquiry Ticket
                </button>
              </form>
            )}
          </div>

          {/* Location pins */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 font-mono text-xs text-slate-600">
            <h3 className="text-sm font-bold font-sans text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">HQ Office Nodes</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-enterprise-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">Primary Hub (Mumbai HQ):</span>
                  <p className="text-[11px] text-slate-500 leading-normal">Tower #5, International Infotech Park, Vashi, Navi Mumbai, India</p>
                </div>
              </div>
              <div className="flex items-start gap-2 border-t border-slate-200/50 pt-2">
                <MapPin size={16} className="text-enterprise-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">European Nexus (London):</span>
                  <p className="text-[11px] text-slate-500 leading-normal">City Tower, Basinghall Street, London EC2V 5DE, UK</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Meeting Scheduler */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-enterprise space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calendar className="text-enterprise-blue" size={20} />
              <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Schedule Consultation</h3>
            </div>

            {meetingBooked ? (
              <div className="py-8 text-center space-y-3 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto">
                  <CheckCircle size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm uppercase">Meeting Locked</h4>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  Your appointment for <strong className="text-slate-800">{selectedDate}</strong> at <strong className="text-slate-800">{selectedTime}</strong> has been registered.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookMeeting} className="space-y-4 font-mono text-xs text-slate-600">
                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-bold block">Select Date</label>
                  <input 
                    type="date" 
                    required 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:border-enterprise-blue focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] text-slate-400 uppercase font-bold block">Select Slot</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['09:00 AM', '10:00 AM', '02:00 PM', '04:00 PM'].map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-lg border text-[10px] transition-all ${selectedTime === time ? 'bg-enterprise-blue border-enterprise-blue text-white' : 'border-slate-200 bg-white text-slate-500'}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3 rounded-xl bg-enterprise-blue text-white font-bold text-xs uppercase hover:bg-enterprise-blue/90 transition-colors shadow-md shadow-enterprise-blue/10"
                >
                  Book Selected Window
                </button>
              </form>
            )}
          </div>

          {/* Simple Vector-like Map illustration */}
          <div className="h-44 bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center relative overflow-hidden select-none font-mono text-[9px] text-slate-400 font-bold tracking-widest">
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
              <path d="M10,20 Q30,10 50,40 T90,20" fill="none" stroke="#0057FF" strokeWidth="2" />
              <path d="M20,80 Q40,60 70,80 T100,50" fill="none" stroke="#0057FF" strokeWidth="2" />
            </svg>
            <span>OFFICE COORDINATES ACTIVE</span>
          </div>
        </div>

      </div>

    </div>
  );
}
