import React from 'react';
import { Material } from '../data';
import { 
  Shield, Battery, Droplet, Wrench, Sparkles, Hammer, 
  Thermometer, Flame, Settings, Anchor, Volume2, Award, 
  Cpu, Coins, ShieldAlert, Zap, Package, Sun, Music, Key, 
  Shell, Plane, Heart, Beaker, Rocket, Dumbbell, Car, 
  Smartphone, Component, Coffee, Beer, Bike, Train
} from 'lucide-react';

const iconsMapping: Record<string, React.ComponentType<any>> = {
  shield: Shield,
  battery: Battery,
  droplet: Droplet,
  wrench: Wrench,
  sparkles: Sparkles,
  hammer: Hammer,
  thermometer: Thermometer,
  flame: Flame,
  settings: Settings,
  anchor: Anchor,
  volume2: Volume2,
  award: Award,
  cpu: Cpu,
  coins: Coins,
  'shield-alert': ShieldAlert,
  zap: Zap,
  package: Package,
  sun: Sun,
  music: Music,
  key: Key,
  shell: Shell,
  plane: Plane,
  heart: Heart,
  beaker: Beaker,
  rocket: Rocket,
  dumbbell: Dumbbell,
  car: Car,
  smartphone: Smartphone,
  component: Component,
  coffee: Coffee,
  beer: Beer,
  bike: Bike,
  train: Train
};

// Help helper for drawing crystal structures
function CrystalStructureGraphic({ structure }: { structure: string }) {
  if (structure.includes("FCC")) {
    return (
      <svg viewBox="0 0 160 160" className="w-full h-full text-slate-400">
        {/* FCC isometric 3D wireframe cube */}
        <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6">
          {/* Back face */}
          <rect x="20" y="20" width="80" height="80" />
          {/* Front face */}
          <rect x="60" y="60" width="80" height="80" />
          {/* Connecting lines */}
          <line x1="20" y1="20" x2="60" y2="60" />
          <line x1="100" y1="20" x2="140" y2="60" />
          <line x1="20" y1="100" x2="60" y2="140" />
          <line x1="100" y1="100" x2="140" y2="140" />
        </g>
        {/* Atoms at corners and face centers */}
        {/* Back corner atoms */}
        <circle cx="20" cy="20" r="5" fill="#475569" stroke="#fff" />
        <circle cx="100" cy="20" r="5" fill="#475569" stroke="#fff" />
        <circle cx="20" cy="100" r="5" fill="#475569" stroke="#fff" />
        <circle cx="100" cy="100" r="5" fill="#475569" stroke="#fff" />

        {/* Back face center */}
        <circle cx="60" cy="60" r="7" fill="#f59e0b" stroke="#fff" className="animate-pulse" />

        {/* Left/Right/Top/Bottom face centers (approximated logically in 3D projection) */}
        <circle cx="40" cy="60" r="6" fill="#3b82f6" stroke="#fff" /> {/* Left */}
        <circle cx="120" cy="100" r="6" fill="#3b82f6" stroke="#fff" /> {/* Right */}
        <circle cx="80" cy="40" r="6" fill="#3b82f6" stroke="#fff" /> {/* Top */}
        <circle cx="80" cy="120" r="6" fill="#3b82f6" stroke="#fff" /> {/* Bottom */}

        {/* Front corner atoms */}
        <circle cx="60" cy="60" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="140" cy="60" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="60" cy="140" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="140" cy="140" r="5.5" fill="#1e293b" stroke="#fff" />

        {/* Front face center */}
        <circle cx="100" cy="100" r="7.5" fill="#f59e0b" stroke="#fff" className="animate-pulse" />
      </svg>
    );
  } else if (structure.includes("BCC")) {
    return (
      <svg viewBox="0 0 160 160" className="w-full h-full text-slate-400">
        {/* BCC isometric 3D wireframe cube */}
        <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6">
          {/* Back face */}
          <rect x="20" y="20" width="80" height="80" />
          {/* Front face */}
          <rect x="60" y="60" width="80" height="80" />
          {/* Connecting lines */}
          <line x1="20" y1="20" x2="60" y2="60" />
          <line x1="100" y1="20" x2="140" y2="60" />
          <line x1="20" y1="100" x2="60" y2="140" />
          <line x1="100" y1="100" x2="140" y2="140" />

          {/* Central diagonals showing center atom coordination */}
          <line x1="20" y1="20" x2="140" y2="140" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
          <line x1="100" y1="20" x2="60" y2="140" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
        </g>
        {/* Corner atoms */}
        <circle cx="20" cy="20" r="5" fill="#475569" stroke="#fff" />
        <circle cx="100" cy="20" r="5" fill="#475569" stroke="#fff" />
        <circle cx="20" cy="100" r="5" fill="#475569" stroke="#fff" />
        <circle cx="100" cy="100" r="5" fill="#475569" stroke="#fff" />

        <circle cx="60" cy="60" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="140" cy="60" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="60" cy="140" r="5.5" fill="#1e293b" stroke="#fff" />
        <circle cx="140" cy="140" r="5.5" fill="#1e293b" stroke="#fff" />

        {/* Core Center Atom */}
        <circle cx="80" cy="80" r="10" fill="#f43f5e" stroke="#fff" className="animate-bounce" style={{ animationDuration: '3s' }} />
      </svg>
    );
  } else if (structure.includes("HCP")) {
    return (
      <svg viewBox="0 0 160 160" className="w-full h-full text-slate-400">
        {/* Hexagonal prism boundaries */}
        <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6">
          {/* Top Hexagon */}
          <polygon points="80,20 120,30 120,55 80,65 40,55 40,30" />
          {/* Bottom Hexagon */}
          <polygon points="80,95 120,105 120,130 80,140 40,130 40,105" />
          {/* Vertical edges */}
          <line x1="80" y1="20" x2="80" y2="95" />
          <line x1="120" y1="30" x2="120" y2="105" />
          <line x1="120" y1="55" x2="120" y2="130" />
          <line x1="80" y1="65" x2="80" y2="140" />
          <line x1="40" y1="55" x2="40" y2="130" />
          <line x1="40" y1="30" x2="40" y2="105" />
        </g>
        {/* Atoms at top cap corners and center */}
        <circle cx="80" cy="20" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="120" cy="30" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="120" cy="55" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="80" cy="65" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="40" cy="55" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="40" cy="30" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="80" cy="42.5" r="5" fill="#10b981" stroke="#fff" /> {/* Top Center */}

        {/* Middle Layer 3 Atoms (HCP core AB-AB stacking pack) */}
        <circle cx="65" cy="75" r="6" fill="#f59e0b" stroke="#fff" className="animate-pulse" />
        <circle cx="95" cy="75" r="6" fill="#f59e0b" stroke="#fff" className="animate-pulse" />
        <circle cx="80" cy="85" r="6" fill="#f59e0b" stroke="#fff" className="animate-pulse" />

        {/* Atoms at bottom cap corners and center */}
        <circle cx="80" cy="95" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="120" cy="105" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="120" cy="130" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="80" cy="140" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="40" cy="130" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="40" cy="105" r="4.5" fill="#475569" stroke="#fff" />
        <circle cx="80" cy="117.5" r="5" fill="#10b981" stroke="#fff" /> {/* Bottom Center */}
      </svg>
    );
  } else {
    // Ceramic or dense crystal structures (Corundum Al2O3 structure)
    return (
      <svg viewBox="0 0 160 160" className="w-full h-full text-slate-400">
        {/* Interlocking spheres representation */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4">
          <circle cx="80" cy="80" r="45" strokeDasharray="3,3" />
          <circle cx="50" cy="60" r="25" />
          <circle cx="110" cy="60" r="25" />
          <circle cx="80" cy="110" r="25" />
        </g>
        {/* Ions */}
        {/* Aluminum Cations (Al 3+) - smaller, blue */}
        <circle cx="65" cy="70" r="8" fill="#a8a29e" stroke="#fff" />
        <circle cx="95" cy="70" r="8" fill="#a8a29e" stroke="#fff" />
        <circle cx="80" cy="100" r="8" fill="#a8a29e" stroke="#fff" />
        {/* Oxygen Anions (O 2-) - larger, deep red/orange */}
        <circle cx="50" cy="50" r="14" fill="#ef4444" opacity="0.8" stroke="#fff" />
        <circle cx="110" cy="50" r="14" fill="#ef4444" opacity="0.8" stroke="#fff" />
        <circle cx="80" cy="125" r="14" fill="#ef4444" opacity="0.8" stroke="#fff" />
      </svg>
    );
  }
}

interface MaterialCardProps {
  material: Material;
}

export default function MaterialCard({ material }: MaterialCardProps) {
  // Let's normalize mechanical properties relative to typical engineering maxima in this dataset
  // Max Tensile is Al-7000 T6 (~570 MPa) or Ceramics compressive (>2000), but we use 600 MPa scale
  const normalizarTraccion = (val: number) => Math.min((val / 600) * 100, 100);
  // Max Yield scale at 550 MPa
  const normalizarEsfuerzo = (val: number) => Math.min((val / 550) * 100, 100);
  // Max Elongation at 50%
  const normalizarDuctilidad = (val: number) => Math.min((val / 50) * 100, 100);
  // Max Hardness value scale (~200 HB, and alumina is 1100, but let's compare up to 200 for metallic alloys)
  const normalizarDureza = (val: number) => Math.min((val / 200) * 100, 100);

  // Category Color schemes
  const getCategoriaClases = (cat: string) => {
    switch (cat) {
      case 'metal-puro':
        return {
          bg: 'bg-indigo-950/40 border-indigo-800 text-indigo-400',
          badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
          bar: 'bg-indigo-500'
        };
      case 'aleacion-cobre':
        return {
          bg: 'bg-amber-950/40 border-amber-800 text-amber-400',
          badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
          bar: 'bg-amber-600'
        };
      case 'aleacion-aluminio':
        return {
          bg: 'bg-emerald-950/40 border-emerald-800 text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
          bar: 'bg-emerald-500'
        };
      case 'ceramico-tecnico':
        return {
          bg: 'bg-red-950/40 border-red-800 text-red-400',
          badge: 'bg-red-500/10 text-red-300 border-red-500/20',
          bar: 'bg-red-500'
        };
      case 'metal-ligero':
        return {
          bg: 'bg-sky-950/40 border-sky-800 text-sky-400',
          badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
          bar: 'bg-sky-500'
        };
      default:
        return {
          bg: 'bg-slate-900 border-slate-700 text-slate-400',
          badge: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
          bar: 'bg-slate-500'
        };
    }
  };

  const colorStyles = getCategoriaClases(material.categoria);

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-805 shadow-2xl overflow-hidden animate-fade-in" id={`card-${material.id}`}>
      
      {/* Visual Header Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400" />

      {/* Main Material Detail Section */}
      <div className="p-6 md:p-8">
        
        {/* Title, Badge and Symbol grid */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6 mb-6">
          <div className="flex items-center gap-5">
            {/* Dynamic Atomic / Chemical Symbol Badge */}
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-sans font-black text-2xl tracking-tighter ${colorStyles.bg} border shadow-inner transition-transform duration-300 hover:scale-105`}>
              {material.simbolo}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-2xl md:text-3xl font-sans font-black tracking-tight text-white select-all">
                  {material.nombre.toUpperCase()}
                </h3>
                <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  {material.categoriaNombre}
                </span>
              </div>
              <p className="text-slate-405 text-xs md:text-sm italic mt-1 font-sans font-medium uppercase tracking-wider">
                {material.subtitulo}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex gap-4 self-stretch sm:self-auto justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-center px-4 border-r border-slate-800">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Pto. Fusión</span>
              <span className="text-base font-mono font-black text-amber-400">{material.puntoFusion} °C</span>
            </div>
            <div className="text-center px-4">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Densidad</span>
              <span className="text-base font-mono font-black text-blue-400">{material.densidad} <span className="text-[10px] text-slate-500 font-normal">g/cm³</span></span>
            </div>
          </div>
        </div>

        {/* Core Description description */}
        <p className="text-slate-300 text-base leading-relaxed mb-8 font-sans font-normal border-l-2 border-slate-700 pl-4 bg-slate-950/10 py-1">
          {material.descripcion}
        </p>

        {/* Dashboard Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMN 1: MECHANICAL PROPERTIES (Progress Bars with technical metrics) */}
          <div className="lg:col-span-7 bg-slate-950/50 p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-inner">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
              <Hammer className="w-4 h-4 text-blue-400" />
              Parámetros y Propiedades Mecánicas
            </h4>

            <div className="space-y-5">
              {/* Properties 1: Tensile Strength */}
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-sans font-semibold text-slate-300">
                    Resistencia a la Tracción <span className="text-xs text-slate-500">(Tensile Strength)</span>
                  </span>
                  <span className="text-sm font-mono font-bold text-white">
                    {material.resistenciaTraccion} <span className="text-xs text-slate-400">MPa</span>
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${colorStyles.bar}`}
                    style={{ width: `${normalizarTraccion(material.resistenciaTraccion)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Esfuerzo máximo de estiramiento que soporta el material antes de romperse.</p>
              </div>

              {/* Properties 2: Yield Strength */}
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-sans font-semibold text-slate-300">
                    Límite Elástico <span className="text-xs text-slate-500">(Yield Strength)</span>
                  </span>
                  <span className="text-sm font-mono font-bold text-white">
                    {material.limiteElastico} <span className="text-xs text-slate-400">MPa</span>
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${colorStyles.bar} opacity-80`}
                    style={{ width: `${normalizarEsfuerzo(material.limiteElastico)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Límite crítico donde finaliza la deformación elástica reversible e inicia la deformación plástica permanente.</p>
              </div>

              {/* Properties 3: Elongation */}
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-sans font-semibold text-slate-300">
                    Elongación / Ductilidad <span className="text-xs text-slate-500">(A %)</span>
                  </span>
                  <span className="text-sm font-mono font-bold text-white">
                    {material.elongacion} <span className="text-xs text-slate-400">%</span>
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-teal-500 transition-all duration-1000"
                    style={{ width: `${normalizarDuctilidad(material.elongacion)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Grado de estiramiento plástico porcentual que exhibe una probeta cilíndrica estándar antes de fracturarse.</p>
              </div>

              {/* Properties 4: Hardness */}
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-sans font-semibold text-slate-300">
                    Dureza Superficial <span className="text-xs text-slate-500">(Carga Local)</span>
                  </span>
                  <span className="text-sm font-mono font-bold text-white">
                    {material.dureza}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-amber-500 transition-all duration-1000"
                    style={{ width: `${normalizarDureza(material.durezaValor)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Oposición de la superficie del material a ser penetrada por un identador bajo carga controlada.</p>
              </div>
            </div>

            {/* Micro / Behavioural Discussion */}
            <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-3">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-1">Comportamiento a la Deformación:</span>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{material.comportamientoMecanico}</p>
              </div>
            </div>
          </div>

          {/* COLUMN 2: CRYSTAL LATTICE & PHYSICAL SHEET */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Element crystalline cell structure card */}
            <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-800/80 flex items-center justify-between gap-4">
              <div className="flex-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Sistema Cristalográfico</span>
                <span className="text-xs font-mono font-extrabold text-white block mt-1">{material.estructuraCristalina}</span>
                <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                  {material.estructuraCristalina.includes("FCC") && "Orden compacto con baja fricción interna y abundantes sistemas de deslizamiento (12 planos activos), lo que propicia ductilidad superior."}
                  {material.estructuraCristalina.includes("BCC") && "Mayor fuerza de red por empaquetamiento no compacto. Presenta un marcado límite tracción-temperatura y alta resistencia."}
                  {material.estructuraCristalina.includes("HCP") && "Geometría hexagonal compacta con limitados sistemas de deslizamiento activos en frío (3 planos basales), propensa a la deformación por maclado mecánico."}
                  {material.estructuraCristalina.includes("Corindón") && "Estructura densa iónico-covalente sin posibilidad de deslizamiento de dislocaciones, causando fragilidad de tracción pero extrema dureza."}
                </p>
              </div>
              <div className="w-24 h-24 bg-slate-900 border border-slate-800 p-2 rounded-xl flex shadow-inner flex-shrink-0 animate-pulse" style={{ animationDuration: '4s' }}>
                <CrystalStructureGraphic structure={material.estructuraCristalina} />
              </div>
            </div>

            {/* Quick specifications sheet */}
            <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800/80 flex-1 space-y-4">
              <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 block pb-2 border-b border-slate-800">
                Ficha Metalúrgica Técnica
              </span>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Módulo de Elasticidad:</span>
                  <span className="font-mono font-bold text-slate-200">{material.moduloElasticidad} GPa</span>
                </div>
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Fase Principal Típica:</span>
                  <span className="font-mono font-bold text-slate-200">{material.fasesTipi}</span>
                </div>
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Conductividad Eléc:</span>
                  <span className="font-mono font-bold text-slate-200 truncate block">{material.conductividadElectrica}</span>
                </div>
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Conductividad Térm:</span>
                  <span className="font-mono font-bold text-slate-200 truncate block">{material.conductividadTermica}</span>
                </div>
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Maquinabilidad:</span>
                  <span className={`font-mono font-bold ${
                    material.maquinabilidad === 'Excelente' ? 'text-teal-400' :
                    material.maquinabilidad === 'Buena' ? 'text-emerald-400' :
                    material.maquinabilidad === 'Moderada' ? 'text-amber-400' : 'text-red-400'
                  }`}>{material.maquinabilidad}</span>
                </div>
                <div>
                  <span className="text-slate-550 block font-sans text-slate-500 uppercase text-[10px]">Soldabilidad:</span>
                  <span className={`font-mono font-bold ${
                    material.soldabilidad === 'Excelente' ? 'text-teal-400' :
                    material.soldabilidad === 'Buena' ? 'text-emerald-400' :
                    material.soldabilidad === 'Moderada' ? 'text-amber-400' : 'text-red-400'
                  }`}>{material.soldabilidad}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-550 block font-sans text-slate-550 uppercase text-[10px] mb-1">Inercia Química y Corrosión:</span>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    material.resistenciaCorrosion === 'Excelente' ? 'bg-teal-400' :
                    material.resistenciaCorrosion === 'Alta' ? 'bg-emerald-400' :
                    material.resistenciaCorrosion === 'Moderada' ? 'bg-amber-400' : 'bg-red-400'
                  }`} />
                  <span className="text-xs font-bold font-sans text-slate-200">{material.resistenciaCorrosion}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM SECTION: DETALLES METALURGICOS & APLICACIONES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-6 border-t border-slate-800">
          {/* Metallurgical Notes */}
          <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800/80 shadow-lg">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Flame className="w-4 h-4 text-blue-400" />
              Microestructura y Tratamiento Metalúrgico
            </h4>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
              {material.detallesMetalurgicos}
            </p>
          </div>

          {/* Core Industrial Applications */}
          <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800/80 shadow-lg">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-blue-400" />
              Aplicaciones Industriales más Comunes
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {material.aplicaciones.map((app, index) => {
                const IconComponent = iconsMapping[app.icon] || Settings;
                return (
                  <li key={index} className="flex items-start gap-2.5 bg-slate-900/60 p-2.5 rounded border border-slate-800/60 hover:bg-slate-800/40 transition-colors">
                    <IconComponent className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-slate-300 font-sans leading-tight">{app.texto}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
