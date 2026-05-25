import React, { useState } from 'react';
import { Material, MATERIALES } from '../data';
import { BarChart, Compass, Info, Scale, Trash2 } from 'lucide-react';

export default function ComparisonView() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['cobre', 'aluminio', 'titanio', 'aluminio-7000']);

  const handleToggle = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter(x => x !== id));
      }
    } else {
      if (selectedIds.length < 5) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const selectedMaterials = MATERIALES.filter(m => selectedIds.includes(m.id));

  // Calculations for custom SVG charts
  const maxStrength = Math.max(...selectedMaterials.map(m => m.resistenciaTraccion));
  const maxMelting = Math.max(...selectedMaterials.map(m => m.puntoFusion));
  const maxDensity = Math.max(...selectedMaterials.map(m => m.densidad));

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Intro details */}
      <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex-1">
          <h3 className="text-xl font-sans font-black text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-400" />
            Módulo de Comparación de Ingeniería de Materiales
          </h3>
          <p className="text-slate-400 text-xs md:text-sm mt-1 leading-relaxed">
            Selecciona entre 2 y 5 materiales para realizar una comparación analítica de sus propiedades mecánicas completas, comportamiento cristalográfico y desempeño térmico.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 max-w-lg justify-start md:justify-end">
          <span className="text-[10px] font-mono text-slate-500 uppercase block w-full text-left md:text-right mb-1">Guía Rápida:</span>
          {MATERIALES.slice(0, 8).map(m => (
            <button
              key={m.id}
              onClick={() => handleToggle(m.id)}
              className={`text-[10px] font-mono font-bold px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
                selectedIds.includes(m.id)
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)] border border-blue-500'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-705'
              }`}
            >
              {m.simbolo}
            </button>
          ))}
        </div>
      </div>

      {/* Selector Grid of all 19 elements */}
      <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl shadow-xl">
        <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 block mb-4">
          Selección de Elementos (Máximo 5)
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {MATERIALES.map(m => {
            const isSelected = selectedIds.includes(m.id);
            return (
              <label 
                key={m.id}
                className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs cursor-pointer select-none transition-all ${
                  isSelected 
                    ? 'bg-blue-600/20 border-blue-500/80 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)] font-bold' 
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <input 
                  type="checkbox" 
                  checked={isSelected}
                  onChange={() => handleToggle(m.id)}
                  disabled={selectedIds.length >= 5 && !isSelected}
                  className="accent-blue-500 h-4 w-4 rounded"
                />
                <div className="truncate">
                  <span className="font-mono font-black text-slate-450 mr-1.5">{m.simbolo}</span>
                  <span className="font-sans font-bold">{m.nombre.toUpperCase()}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Charts section: Ashby and comparative bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CHART 1: ASHBY DIAGRAM (Strength vs Density) */}
        <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl flex flex-col justify-between shadow-xl">
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 mb-1 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-blue-400" />
              Diagrama de Ashby (Tracción vs Densidad)
            </h4>
            <span className="text-[10px] text-slate-500 block mb-4">
              Gráfico clásico de selección de materiales. El cuadrante superior-izquierdo representa la mejor eficiencia específica (alta resistencia con bajo peso).
            </span>
          </div>

          {/* Render Vector Ashby Area */}
          <div className="relative bg-slate-950 rounded-2xl p-4 border border-slate-800 flex-1 h-72 flex flex-col justify-between mt-2">
            {/* Horizontal-Vertical Grids and lines */}
            <div className="absolute inset-0 p-4 pb-8 pl-12 flex flex-col justify-between pointer-events-none">
              <div className="border-b border-slate-850 w-full h-px opacity-30 mt-[20%]" />
              <div className="border-b border-slate-850 w-full h-px opacity-30" />
              <div className="border-b border-slate-850 w-full h-px opacity-30" />
              <div className="border-b border-slate-850 w-full h-px opacity-30 mb-[10%]" />
            </div>

            {/* Vertical Y Axis Label */}
            <div className="absolute left-2 top-1/2 -rotate-90 origin-left text-[9px] font-mono text-slate-500 uppercase tracking-wider -translate-y-1/2">
              Resistencia a Tracción (MPa)
            </div>

            {/* Horizontal X Axis Label */}
            <div className="absolute bottom-2 left-1/2 text-[9px] font-mono text-slate-500 uppercase tracking-wider -translate-x-1/2">
              Densidad (g/cm³)
            </div>

            {/* Absolute Plot elements wrapper */}
            <div className="absolute left-12 right-6 top-6 bottom-10">
              {/* Plot dots for selected materials */}
              {selectedMaterials.map((m, index) => {
                // Plot X: Density scale (from 0 to 22.5 max density like Platinum)
                // Plot Y: Strength scale (from 0 to 650 MPa max strength)
                const leftPercent = (m.densidad / 22.5) * 100;
                const bottomPercent = (m.resistenciaTraccion / 650) * 100;
                
                return (
                  <div 
                    key={m.id}
                    className="absolute group"
                    style={{ left: `${leftPercent}%`, bottom: `${bottomPercent}%` }}
                    id={`ashby-dot-${m.id}`}
                  >
                    {/* Ring indicator */}
                    <div className="w-4 h-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-full -translate-x-1/2 translate-y-1/2 flex items-center justify-center text-[8px] cursor-help shadow border border-white transition-all scale-100 hover:scale-125">
                      {index + 1}
                    </div>
                    {/* Tooltip Hover tag */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-[10px] text-white p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20 transition-opacity">
                      <span className="block font-black text-amber-400">{m.nombre} ({m.simbolo})</span>
                      <span className="block text-slate-350">Densidad: {m.densidad} g/cm³</span>
                      <span className="block text-slate-350">Tracción: {m.resistenciaTraccion} MPa</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Axes Lines */}
            <div className="w-full h-full border-b border-l border-slate-800 relative select-none">
              <div className="absolute bottom-0 left-0 h-2 w-px bg-slate-700" />
              <div className="absolute bottom-0 right-0 h-2 w-px bg-slate-700" />
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-[10px] font-sans text-slate-400 justify-center">
            {selectedMaterials.map((m, idx) => (
              <span key={m.id} className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 text-slate-900 font-extrabold text-[7px] text-center leading-normal">
                  {idx + 1}
                </span>
                <span>{m.nombre}</span>
              </span>
            ))}
          </div>
        </div>

        {/* CHART 2: RESISTENCIA A LA TRACCIÓN COMPARATIVA */}
        <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl flex flex-col justify-between shadow-xl">
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 mb-1 flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-blue-400" />
              Resistencia Mecánica Relativa (MPa)
            </h4>
            <span className="text-[10px] text-slate-500 block mb-4">
              Comparación de la resistencia última antes de fractura. Alúmina y Aluminio de aviación Serie 7000 sobresalen por su alta tolerancia.
            </span>
          </div>

          {/* Custom SVG Bar Chart */}
          <div className="relative bg-slate-950 rounded-2xl p-5 border border-slate-800 flex-1 h-72 flex flex-col justify-end gap-3 mt-2">
            <div className="flex justify-between items-end flex-1 h-full pt-4">
              {selectedMaterials.map(m => {
                const heightPercent = maxStrength > 0 ? (m.resistenciaTraccion / maxStrength) * 80 : 0;
                return (
                  <div key={m.id} className="flex flex-col items-center flex-1 group relative">
                    {/* Val tag */}
                    <span className="text-[10px] font-mono font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity absolute top-0 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800 shadow-xl z-15">
                      {m.resistenciaTraccion}
                    </span>
                    {/* Rounded Bar */}
                    <div 
                      className="w-8 sm:w-10 bg-gradient-to-t from-blue-600 to-indigo-400 hover:from-blue-500 hover:to-indigo-300 rounded-t-lg transition-all cursor-pointer shadow-[0_0_15px_rgba(59,130,246,0.2)] duration-500"
                      style={{ height: `${Math.max(heightPercent, 4)}%` }}
                    />
                    {/* Name symbol tag at bottom */}
                    <span className="text-xs font-mono font-black text-slate-400 mt-2 block group-hover:text-blue-400">
                      {m.simbolo}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-slate-800 w-full pt-1" />
          </div>

          <span className="text-[10px] text-center text-slate-600 mt-4 block">Pasa el mouse sobre las barras para ver los valores numéricos exactos.</span>
        </div>

      </div>

      {/* Comparative Specification Grid Grid */}
      <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl overflow-x-auto shadow-xl">
        <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-1.5">
          <Info className="w-4 h-4 text-blue-400" />
          Matriz Curada de Especificaciones Técnicas
        </h4>

        <table className="w-full text-left font-sans text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase font-mono tracking-wider">
              <th className="py-3 px-2">Propiedad / Parámetro</th>
              {selectedMaterials.map(m => (
                <th key={m.id} className="py-3 px-4 text-blue-400 font-bold font-sans">
                  {m.nombre.toUpperCase()} ({m.simbolo})
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850 text-slate-350">
            {/* Row 1: Densidad */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Densidad (g/cm³)</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-mono font-extrabold text-white">
                  {m.densidad}
                </td>
              ))}
            </tr>
            {/* Row 2: Punto de Fusión */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Temperatura de Fusión (°C)</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-mono font-extrabold text-white">
                  {m.puntoFusion}
                </td>
              ))}
            </tr>
            {/* Row 3: Resistencia de tracción */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">R. a la Tracción (MPa)</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className={`py-3.5 px-4 font-mono font-extrabold ${m.resistenciaTraccion === maxStrength ? 'text-emerald-400' : 'text-slate-200'}`}>
                  {m.resistenciaTraccion}
                </td>
              ))}
            </tr>
            {/* Row 4: Límite elástico */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Límite Elástico (MPa)</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-mono font-extrabold">
                  {m.limiteElastico}
                </td>
              ))}
            </tr>
            {/* Row 5: Elongación */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Elongación de Ruptura (%)</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-mono font-extrabold text-teal-400">
                  {m.elongacion}%
                </td>
              ))}
            </tr>
            {/* Row 6: Dureza */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Dureza Nominal</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-sans font-bold">
                  {m.dureza}
                </td>
              ))}
            </tr>
            {/* Row 7: Cristal */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Estructura Cristalina</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-mono text-xs">
                  {m.estructuraCristalina}
                </td>
              ))}
            </tr>
            {/* Row 8: Corrosión */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Resistencia Corrosión</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    m.resistenciaCorrosion === 'Excelente' ? 'bg-teal-500/10 text-teal-400' :
                    m.resistenciaCorrosion === 'Alta' ? 'bg-emerald-500/10 text-emerald-400' :
                    m.resistenciaCorrosion === 'Moderada' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {m.resistenciaCorrosion}
                  </span>
                </td>
              ))}
            </tr>
            {/* Row 9: Soldabilidad */}
            <tr className="hover:bg-slate-950/20">
              <td className="py-3.5 px-2 font-semibold text-slate-400">Soldabilidad</td>
              {selectedMaterials.map(m => (
                <td key={m.id} className="py-3.5 px-4 font-sans font-medium">
                  {m.soldabilidad}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
