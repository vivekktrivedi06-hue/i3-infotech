import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Award, Cpu, Shield, Globe, Users } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/solutions', label: 'Solutions' },
    { path: '/industries', label: 'Industries' },
    { path: '/products', label: 'Products' },
    { path: '/case-studies', label: 'Case Studies' },
    { path: '/careers', label: 'Careers' },
    { path: '/investors', label: 'Investors' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' }
  ];

  const activeStyle = ({ isActive }) => 
    `transition-colors duration-200 text-xs font-semibold tracking-wider uppercase border-b-2 py-1 ${
      isActive 
        ? 'text-enterprise-blue border-enterprise-blue' 
        : 'text-slate-700 border-transparent hover:text-enterprise-blue'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm select-none">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-enterprise-blue to-enterprise-azure flex items-center justify-center font-bold text-white text-lg shadow-md shadow-enterprise-blue/10">
            3i
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-wider text-slate-900 group-hover:text-enterprise-blue transition-colors">3i INFOTECH</span>
            <span className="text-[7px] text-slate-500 tracking-[0.25em] font-mono leading-none font-bold">DIGITAL PLATFORM</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-5">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={activeStyle}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Header CTA Action Buttons */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link 
            to="/contact?type=demo" 
            className="px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-lg border border-slate-200 hover:border-enterprise-blue text-slate-700 hover:text-enterprise-blue transition-all"
          >
            Request Demo
          </Link>
          <Link 
            to="/contact?type=consultation" 
            className="px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-lg bg-enterprise-blue hover:bg-enterprise-blue/90 text-white shadow-md shadow-enterprise-blue/10 hover:shadow-lg transition-all"
          >
            Get Consultation
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className="xl:hidden p-2 text-slate-700 hover:text-enterprise-blue focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-6 py-4 flex flex-col gap-4 font-mono">
          <div className="flex flex-col gap-2.5">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold text-slate-700 hover:text-enterprise-blue uppercase tracking-wider py-1.5 border-b border-slate-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link 
              to="/contact?type=demo" 
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 text-xs font-bold tracking-wider uppercase rounded-lg border border-slate-200 text-slate-700 hover:text-enterprise-blue"
            >
              Request Demo
            </Link>
            <Link 
              to="/contact?type=consultation" 
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 text-xs font-bold tracking-wider uppercase rounded-lg bg-enterprise-blue text-white"
            >
              Get Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
