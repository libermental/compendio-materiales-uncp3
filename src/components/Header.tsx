import React from 'react';
// @ts-ignore
import escudoUncp from './escudo-uncp.png';
// @ts-ignore
import fimmLogo from './fimm-logo.png';

export default function Header() {
  return (
    <div className="px-4 pt-6 max-w-7xl mx-auto w-full">
      <header className="bg-slate-900/60 rounded-3xl border border-slate-805 text-white py-6 px-6 md:px-8 relative overflow-hidden shadow-xl">
        {/* Background Subtle Tech Grid Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* LOGO 1: UNCP (Universidad Nacional del Centro del Perú) */}
        <div className="flex items-center gap-4 group">
          <div className="relative w-24 h-24 flex-shrink-0 bg-slate-950/40 p-1 rounded-full border border-slate-800 shadow-lg shadow-blue-900/10 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center overflow-hidden" id="logo-uncp">
            <img 
              src={escudoUncp} 
              alt="UNCP Escudo"
              className="w-16 h-16 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-sans font-black tracking-tight leading-none text-blue-400">
              UNCP
            </h1>
            <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest leading-none mt-1">
              Heredera del Saber Wanka
            </p>
          </div>
        </div>

        {/* CENTER HEADING DEPARTMENT BRANDING */}
        <div className="flex-1 text-center md:px-6">
          <p className="text-amber-400 text-xs md:text-sm font-semibold uppercase tracking-widest leading-none">
            Universidad Nacional del Centro del Perú
          </p>
          <h2 className="text-lg md:text-2xl font-sans font-extrabold tracking-tight text-white mt-1.5 leading-snug">
            Plan educativo: Metalurgia e Ingeniería de Materiales
          </h2>
          <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-mono text-slate-300 tracking-wider uppercase">
              Prontuario Teórico-Práctico de Propiedades Mecánicas
            </span>
          </div>
        </div>

        {/* LOGO 2: FACULTAD DE INGENIERÍA METALÚRGICA Y DE MATERIALES */}
        <div className="flex items-center gap-4 group justify-end">
          <div className="text-right">
            <h1 className="text-xl md:text-xl font-sans font-black tracking-tight leading-none text-blue-400">
              FIMM
            </h1>
            <p className="text-[9px] md:text-xs text-slate-400 uppercase tracking-widest leading-none mt-1">
              Ing. Metalúrgica y de Materiales
            </p>
          </div>
          <div className="relative w-24 h-24 flex-shrink-0 bg-slate-950/40 p-1 rounded-full border border-slate-800 shadow-lg shadow-blue-900/10 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center overflow-hidden" id="logo-fimm">
            <img 
              src={fimmLogo} 
              alt="FIMM Logo"
              className="w-16 h-16 object-contain"
            />
          </div>
        </div>

      </div>
    </header>
    </div>
  );
}
