import React, { useState, useEffect, useRef } from 'react';
import { MATERIALES, Material } from '../data';
import { Play, RotateCcw, Activity, Settings, HelpCircle, FileText } from 'lucide-react';

export default function LabSimulator() {
  const [selectedId, setSelectedId] = useState<string>('aluminio-6000');
  const [diameter, setDiameter] = useState<number>(12.8); // standard ASTM E8 diameter in mm
  const [length, setLength] = useState<number>(50.0); // standard gauge length in mm
  
  // Simulation states
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // 0 to 100
  const [currentForce, setCurrentForce] = useState<number>(0); // kN
  const [currentElongation, setCurrentElongation] = useState<number>(0); // mm
  const [currentStress, setCurrentStress] = useState<number>(0); // MPa
  const [currentStrain, setCurrentStrain] = useState<number>(0); // mm/mm
  const [isBroken, setIsBroken] = useState<boolean>(false);
  const [plottedPoints, setPlottedPoints] = useState<{ x: number; y: number }[]>([]);
  const [testResult, setTestResult] = useState<{
    tipoFalla: string;
    fuerzaMax: number;
    cargaFluencia: number;
    elongacionFinal: number;
    deformacionPlastivaExcedida: boolean;
  } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const material = MATERIALES.find(m => m.id === selectedId) || MATERIALES[0];

  // Calculate specimen area (A = pi * d^2 / 4)
  const areaSqMm = (Math.PI * Math.pow(diameter, 2)) / 4;

  const resetTest = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsTesting(false);
    setProgress(0);
    setCurrentForce(0);
    setCurrentElongation(0);
    setCurrentStress(0);
    setCurrentStrain(0);
    setIsBroken(false);
    setPlottedPoints([]);
    setTestResult(null);
  };

  const startTest = () => {
    resetTest();
    setIsTesting(true);

    const steps = 60;
    let stepCount = 0;
    const pts: { x: number; y: number }[] = [];

    // Tensile test math models based on material parameters
    const yieldStress = material.limiteElastico;
    const tensileStress = material.resistenciaTraccion;
    const maxStrainVal = (material.elongacion / 100) + 0.002; // elastic strain + plastic strain

    timerRef.current = setInterval(() => {
      stepCount++;
      const currentProgress = (stepCount / steps) * 100;
      setProgress(currentProgress);

      // Relative strain (fake time base stretching)
      const relativeStrain = (stepCount / steps) * maxStrainVal;
      
      // Calculate stress along standard stress strain curve
      let calculatedStress = 0;
      const elasticModulus = material.moduloElasticidad * 1000; // GPa to MPa
      const yieldStrain = yieldStress / elasticModulus;

      if (relativeStrain <= yieldStrain) {
        // Elastic Region (Hooke's Law: stress = E * strain)
        calculatedStress = elasticModulus * relativeStrain;
      } else if (relativeStrain < maxStrainVal * 0.85) {
        // Plastic Region: Strain Hardening (power law approximation)
        const plasticStrain = relativeStrain - yieldStrain;
        const hardeningFactor = Math.sin((plasticStrain / (maxStrainVal * 0.85 - yieldStrain)) * (Math.PI / 2));
        calculatedStress = yieldStress + (tensileStress - yieldStress) * hardeningFactor;
      } else {
        // Necking (Estricción) & softening region leading to fracture
        const fractionInNecking = (relativeStrain - maxStrainVal * 0.85) / (maxStrainVal * 0.15);
        calculatedStress = tensileStress - (tensileStress - (material.resistenciaTraccion * 0.75)) * fractionInNecking;
      }

      // Cap calculated stress to tensile strength * 1.02 just in case
      calculatedStress = Math.min(calculatedStress, tensileStress * 1.01);
      
      // Calculate Load Force in kilonewtons (F = Stress * Area / 1000)
      const calculatedForceKn = (calculatedStress * areaSqMm) / 1000;
      
      // Calculate elongation (dL = strain * L0)
      const calculatedElongationMm = relativeStrain * length;

      setCurrentForce(Number(calculatedForceKn.toFixed(2)));
      setCurrentElongation(Number(calculatedElongationMm.toFixed(3)));
      setCurrentStress(Number(calculatedStress.toFixed(1)));
      setCurrentStrain(Number(relativeStrain.toFixed(4)));

      // Add to stress-strain graph coordinates
      // Scale coordinates to fit graph bounding box (300 width, 180 height)
      // X maps from strain (0 to 0.55 max)
      // Y maps from stress (0 to 650 MPa)
      const chartX = (relativeStrain / 0.55) * 260 + 30;
      const chartY = 210 - (calculatedStress / 650) * 180;
      pts.push({ x: chartX, y: chartY });
      setPlottedPoints([...pts]);

      if (stepCount >= steps) {
        // Fracture reached!
        if (timerRef.current) clearInterval(timerRef.current);
        setIsTesting(false);
        setIsBroken(true);
        
        // Save test outputs
        const ultForceValue = (tensileStress * areaSqMm) / 1000;
        const yieldForceValue = (yieldStress * areaSqMm) / 1000;

        setTestResult({
          tipoFalla: material.elongacion < 5 ? 'Falla Frágil Directa (Escasa deformación)' : 'Falla Dúctil Copo-Cono (Fractura por Estricción)',
          fuerzaMax: Number(ultForceValue.toFixed(2)),
          cargaFluencia: Number(yieldForceValue.toFixed(2)),
          elongacionFinal: Number(calculatedElongationMm.toFixed(2)),
          deformacionPlastivaExcedida: true
        });
      }
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Specimen necking (estricción) visual stretching factors
  const getSimulatedSpecimenWidth = () => {
    if (!isTesting) return 'w-16';
    if (progress < 15) return 'w-16';
    if (progress < 60) return 'w-[60px]';
    if (progress < 85) return 'w-[52px]';
    return isBroken ? 'w-[20px] outline-dashed outline-1 outline-red-500' : 'w-[44px]';
  };

  return (
    <div className="space-y-8 animate-fade-in" id="lab-simulator">
      
      {/* Laboratory Title Description */}
      <div className="bg-slate-900 border border-slate-805 p-6 rounded-3xl shadow-xl">
        <h3 className="text-xl font-sans font-black text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-400" />
          Laboratorio Virtual de Ensayos Tecno-Mecánicos
        </h3>
        <p className="text-slate-400 text-xs md:text-sm mt-1 leading-relaxed">
          Configura una probeta cilíndrica bajo especificación ASTM E8 y ejecuta una simulación dinámica de Ensayo de Tracción para ver la curva real de Esfuerzo-Deformación unitaria (Engineering Stress-Strain Curve) y estimar su tenacidad mecánica.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* PARTE 1: PANEL DE CONFIGURACIÓN Y PROBETA */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-805 p-6 rounded-3xl flex flex-col justify-between gap-6 shadow-xl">
          <div>
            <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 block mb-4 flex items-center gap-1">
              <Settings className="w-4 h-4 text-blue-400" />
              Parámetros de Probeta (ASTM E8)
            </span>

            <div className="space-y-4">
              {/* Dropdown Material Selector */}
              <div>
                <label className="block text-[11px] font-mono text-slate-500 uppercase mb-1">Material de la Probeta:</label>
                <select 
                  value={selectedId} 
                  onChange={(e) => { setSelectedId(e.target.value); resetTest(); }}
                  disabled={isTesting}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-blue-500 font-sans cursor-pointer uppercase font-black"
                >
                  {MATERIALES.map(m => (
                    <option key={m.id} value={m.id}>{m.nombre.toUpperCase()} ({m.simbolo})</option>
                  ))}
                </select>
              </div>

              {/* Diameter Slider Input */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-500 uppercase mb-1">
                  <span>Diámetro de Sección (d₀):</span>
                  <span className="text-blue-400 font-black font-mono">{diameter} mm</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="20" 
                  step="0.1"
                  value={diameter} 
                  onChange={(e) => { setDiameter(parseFloat(e.target.value)); resetTest(); }}
                  disabled={isTesting}
                  className="w-full accent-blue-500 bg-slate-950"
                />
                <span className="text-[9px] text-slate-500 block">Estándar cilíndrico E8 recomendado: 12.8 mm</span>
              </div>

              {/* Gauge Length Slider Input */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-500 uppercase mb-1">
                  <span>Longitud de Medida (L₀):</span>
                  <span className="text-blue-400 font-black font-mono">{length} mm</span>
                </div>
                <input 
                  type="range" 
                  min="25" 
                  max="100" 
                  step="1"
                  value={length} 
                  onChange={(e) => { setLength(parseInt(e.target.value)); resetTest(); }}
                  disabled={isTesting}
                  className="w-full accent-blue-500 bg-slate-950"
                />
                <span className="text-[9px] text-slate-500 block">Estándar cilíndrico E8 recomendado: 50 mm</span>
              </div>
            </div>

            {/* Area calculation info panel */}
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl text-xs mt-4">
              <span className="text-slate-500 font-mono text-[10px] uppercase block">Área de Sección Inicial Calculada (A₀):</span>
              <span className="font-mono font-black text-blue-400 block mt-0.5">{areaSqMm.toFixed(2)} mm²</span>
            </div>
          </div>

          {/* Core Simulator Play Buttons */}
          <div className="flex gap-3">
            <button 
              disabled={isTesting}
              onClick={startTest}
              className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 font-sans font-black text-xs py-3.5 px-4 text-white rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Iniciar Ensayo
            </button>
            <button 
              onClick={resetTest}
              className="bg-slate-805 hover:bg-slate-750 p-3.5 text-slate-300 rounded-xl flex items-center justify-center border border-slate-700 transition cursor-pointer"
              title="Reiniciar simulador"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PARTE 2: VIRTUAL TENSILE MACHINE MACHINE EXCLUSIVE ANIMATION */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-900 rounded-3xl flex flex-col justify-between overflow-hidden relative shadow-2xl min-h-[380px]">
          {/* Header Title inside machine screen */}
          <div className="bg-slate-900/40 p-3 text-center border-b border-slate-850 z-10 w-full">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Máquina Universal de Tracción</span>
            <span className="text-xs font-mono font-extrabold text-white mt-0.5 block">Celda de Carga de 100 kN</span>
          </div>

          {/* Machine frame visual mockup block */}
          <div className="flex-1 flex items-center justify-center py-6 px-10 relative">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-slate-950 opacity-10" style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }} />

            {/* Structural Column rails (Left & Right) */}
            <div className="absolute left-6 top-10 bottom-10 w-4 bg-slate-850 border border-slate-700 rounded shadow" />
            <div className="absolute right-6 top-10 bottom-10 w-4 bg-slate-850 border border-slate-700 rounded shadow" />

            {/* Upper static grip (Grip superior) */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-16 h-8 bg-slate-800 border border-slate-600 flex items-center justify-center rounded-t shadow z-10">
              <span className="text-[8px] font-mono text-slate-400">FIJO</span>
            </div>

            {/* Mobile dynamic lower crosshead grip (Cruceta móvil) */}
            <div 
              className="absolute left-1/2 -translate-x-1/2 w-20 h-10 bg-slate-750 border border-slate-500 flex items-center justify-center rounded-b shadow-lg z-10 transition-all duration-300"
              style={{ 
                top: `${140 + (isTesting ? progress * 0.4 : isBroken ? 35 : 0)}px` 
              }}
            >
              <span className="text-[8px] font-mono text-yellow-500 animate-pulse font-bold uppercase">Móvil</span>
            </div>

            {/* SPECIMEN BODY (The central tensile cylindrical bar bar) */}
            <div 
              className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-300 pointer-events-none"
              style={{
                top: '72px',
                height: `${78 + (isTesting ? progress * 0.4 : isBroken ? 35 : 0)}px`
              }}
            >
              {/* Upper shoulder bar of specimen */}
              <div className="w-12 h-4 bg-slate-400 border border-slate-500 shadow-inner rounded-t" />

              {/* Reduced Gauge body section (stretching/necking dynamic element) */}
              <div className="flex-1 flex flex-col justify-between items-center w-6 relative">
                
                {/* Elastic / plastic body */}
                {!isBroken ? (
                  <div className={`h-full ${getSimulatedSpecimenWidth()} bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400 border-x border-slate-500 transition-all duration-300 relative flex items-center justify-center`}>
                    {/* Heating stress color overlay inside steel bar */}
                    {isTesting && progress > 15 && (
                      <div 
                        className="absolute inset-0 bg-red-600 transition-opacity duration-300" 
                        style={{ opacity: Math.min((progress - 15) / 85, 0.8) }}
                      />
                    )}
                  </div>
                ) : (
                  // Busted fractured pieces visual mockup
                  <div className="w-full h-full flex flex-col justify-between items-center">
                    {/* Upper snapped half */}
                    <div className="w-12 h-[35%] bg-gradient-to-r from-red-600 via-slate-100 to-slate-500 border-x border-b border-dashed border-red-500 rounded-b-xl" />
                    {/* Air gap */}
                    <div className="h-[30%]" />
                    {/* Lower snapped half */}
                    <div className="w-12 h-[35%] bg-gradient-to-r from-red-600 via-slate-100 to-slate-500 border-x border-t border-dashed border-red-500 rounded-a-xl" />
                  </div>
                )}

              </div>

              {/* Lower shoulder bar of specimen */}
              <div className="w-12 h-4 bg-slate-400 border border-slate-500 shadow-inner rounded-b animate-pulse" style={{ animationPlayState: isTesting ? 'running' : 'paused' }} />
            </div>

          </div>

          {/* Specimen Live LCD telemetry strip */}
          <div className="bg-slate-900 px-4 py-3 border-t border-slate-850 flex justify-between items-center text-xs font-mono">
            <div>
              <span className="text-slate-650 block text-[9px] uppercase">Carga Directa:</span>
              <span className="text-slate-200 font-extrabold">{currentForce} kN</span>
            </div>
            <div>
              <span className="text-slate-650 block text-[9px] uppercase">Elongación:</span>
              <span className="text-slate-200 font-extrabold">{currentElongation} mm</span>
            </div>
            <div>
              <span className="text-slate-650 block text-[9px] uppercase">Deformación U:</span>
              <span className="text-teal-400 font-extrabold">{(currentStrain * 100).toFixed(2)} %</span>
            </div>
          </div>
        </div>

        {/* PARTE 3: ESFUERZO / DEFORMACIÓN GRAFICO ACTIVO */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-805 p-6 rounded-3xl flex flex-col justify-between shadow-xl">
          <div>
            <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 block mb-4 flex items-center gap-1">
              <Activity className="w-4 h-4 text-blue-400" />
              Gráfico de Esfuerzo vs Deformación Unitaria
            </span>

            {/* SVG Plot view screen */}
            <div className="bg-slate-950 rounded-2xl p-3 border border-slate-850 h-56 relative overflow-hidden">
              {/* Plot grids */}
              <svg viewBox="0 0 300 230" className="w-full h-full text-slate-800">
                {/* Horizontal reference stress thresholds */}
                <line x1="30" y1="30" x2="290" y2="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
                <line x1="30" y1="90" x2="290" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
                <line x1="30" y1="150" x2="290" y2="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />

                {/* Ultimate strength limits of selected element */}
                {isTesting && (
                  <line 
                    x1="30" 
                    y1={210 - (material.resistenciaTraccion / 650) * 180} 
                    x2="295" 
                    y2={210 - (material.resistenciaTraccion / 650) * 180} 
                    stroke="#b91c1c" 
                    strokeWidth="0.75" 
                    strokeDasharray="4,4" 
                  />
                )}

                {/* Plot axes */}
                <line x1="30" y1="20" x2="30" y2="210" stroke="#475569" strokeWidth="1.5" />
                <line x1="30" y1="210" x2="295" y2="210" stroke="#475569" strokeWidth="1.5" />

                {/* Y Axis text markers */}
                <text x="5" y="34" className="fill-slate-500 font-mono text-[8px]" textAnchor="start">600 MPa</text>
                <text x="5" y="94" className="fill-slate-500 font-mono text-[8px]" textAnchor="start">400 MPa</text>
                <text x="5" y="154" className="fill-slate-500 font-mono text-[8px]" textAnchor="start">200 MPa</text>
                
                {/* X Axis text markers */}
                <text x="30" y="222" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">0%</text>
                <text x="145" y="222" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">25%</text>
                <text x="260" y="222" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">50%</text>

                {/* Simulated Curve drawing path */}
                {plottedPoints.length > 1 && (
                  <path 
                    d={`M ${plottedPoints.map(p => `${p.x},${p.y}`).join(' L ')}`} 
                    fill="none" 
                    stroke="#2563eb" 
                    strokeWidth="3.0" 
                    strokeLinecap="round"
                  />
                )}

                {/* Current drawing dot marker */}
                {plottedPoints.length > 0 && !isBroken && (
                  <circle 
                    cx={plottedPoints[plottedPoints.length - 1].x} 
                    cy={plottedPoints[plottedPoints.length - 1].y} 
                    r="4" 
                    fill="#ef4444" 
                    className="animate-ping" 
                  />
                )}
              </svg>

              {/* Live parameters */}
              <div className="absolute right-3 top-3 bg-slate-900 border border-slate-800 px-2 py-1.5 rounded shadow text-[9px] font-mono space-y-0.5 pointer-events-none z-10 text-slate-350">
                <span className="block"><span className="text-slate-500 font-bold">Esfuerzo:</span> {currentStress} MPa</span>
                <span className="block"><span className="text-slate-500 font-bold">Modo:</span> {currentStress > material.limiteElastico ? <span className="text-red-400">PLÁSTICO</span> : <span className="text-teal-400">ELÁSTICO</span>}</span>
                <span className="block"><span className="text-slate-500 font-bold">Res. Tracción:</span> {material.resistenciaTraccion} MPa</span>
              </div>
            </div>
          </div>

          {/* Test Report outputs */}
          <div className="mt-4 pt-4 border-t border-slate-800/80 flex-1 flex flex-col justify-end">
            {testResult ? (
              <div className="bg-slate-950/80 border border-blue-900/40 p-4 rounded-xl text-xs space-y-2 text-slate-300 shadow-md">
                <div className="flex items-center gap-1.5 text-blue-400 font-bold uppercase tracking-wider text-[10px]">
                  <FileText className="w-3.5 h-3.5" />
                  Reporte de Falla Mecánica ASTM
                </div>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[10px]">
                  <span className="text-slate-500">Esfuerzo Máximo (Rm):</span>
                  <span className="text-white font-extrabold">{material.resistenciaTraccion} MPa</span>

                  <span className="text-slate-500">Límite Fluencia (Rp0.2):</span>
                  <span className="text-white font-extrabold">{material.limiteElastico} MPa</span>

                  <span className="text-slate-500">Carga Máxima Calculada:</span>
                  <span className="text-amber-400 font-extrabold">{testResult.fuerzaMax} kN</span>

                  <span className="text-slate-500">Elongación de Ruptura:</span>
                  <span className="text-blue-400 font-extrabold">{testResult.elongacionFinal} mm</span>
                </div>
                <div className="border-t border-slate-800/60 pt-2 text-[10px]">
                  <span className="text-slate-300">Característica de Ruptura:</span>
                  <p className="text-slate-400 font-semibold mt-0.5 italic">{testResult.tipoFalla}</p>
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-500 italic p-3 text-center flex items-center justify-center gap-1 bg-slate-950/20 rounded-2xl border border-slate-850/60 min-h-[148px]">
                <HelpCircle className="w-4 h-4 text-slate-600" />
                Inicia el ensayo para calcular valores y generar el reporte analítico.
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
