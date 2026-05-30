import React from 'react';

export default function Card({ 
  children, 
  className = '', 
  glowColor = 'blue', // blue, azure, gray
  hoverLift = true,
  onClick
}) {
  const shadowStyles = {
    blue: 'hover:shadow-enterprise-hover hover:border-enterprise-blue/20',
    azure: 'hover:shadow-enterprise-hover hover:border-enterprise-azure/20',
    gray: 'hover:shadow-enterprise-hover hover:border-slate-300',
  };

  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-6 
        shadow-enterprise transition-all duration-500 ease-out
        ${shadowStyles[glowColor]} 
        ${hoverLift ? 'hover:-translate-y-1.5' : ''} 
        ${onClick ? 'cursor-pointer' : ''} 
        ${className}
      `}
    >
      {/* Decorative corporate grid corner details */}
      <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-slate-300 rounded-tl-sm pointer-events-none" />
      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-slate-300 rounded-tr-sm pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-slate-300 rounded-bl-sm pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-slate-300 rounded-br-sm pointer-events-none" />

      {/* Content container */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
