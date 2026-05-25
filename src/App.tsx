import React, { useState } from 'react';
import Header from './components/Header';
import MaterialCard from './components/MaterialCard';
import ComparisonView from './components/ComparisonView';
import LabSimulator from './components/LabSimulator';
import { MATERIALES, Material } from './data';
import { 
  Search, BookOpen, BarChart2, FlaskConical, ChevronRight, 
  Layers, Settings, Hammer, Sparkles, Filter 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'datasheets' | 'comparison' | 'simulator'>('datasheets');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('cobre');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Real-time searches and category filters
  const filteredMaterials = MATERIALES.filter(m => {
    const matchesSearch = m.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.simbolo.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.categoriaNombre.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || m.categoria === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const selectedMaterial = MATERIALES.find(m => m.id === selectedMaterialId) || MATERIALES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* 1. Header with UNCP and FIMM vector seals */}
      <Header />

      {/* 2. Primary Tabs View Controllers */}
      <div className="py-2 px-4 max-w-7xl mx-auto w-full z-40 mt-4">
        <div className="bg-slate-900/60 p-2.5 rounded-2xl border border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl backdrop-blur-md">
          <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-850 w-full sm:w-auto">
            <button
              id="tab-datasheets"
              onClick={() => setActiveTab('datasheets')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-sans font-black rounded-lg transition-all ${
                activeTab === 'datasheets'
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
              }`}
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              Fichas Técnicas
            </button>
            <button
              id="tab-comparison"
              onClick={() => setActiveTab('comparison')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-sans font-black rounded-lg transition-all ${
                activeTab === 'comparison'
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
              }`}
            >
              <BarChart2 className="w-4 h-4 text-blue-400" />
              Comparador de Aleaciones
            </button>
            <button
              id="tab-simulator"
              onClick={() => setActiveTab('simulator')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-sans font-black rounded-lg transition-all ${
                activeTab === 'simulator'
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
              }`}
            >
              <FlaskConical className="w-4 h-4 text-blue-400" />
              Laboratorio de Ensayos
            </button>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs text-slate-400 font-mono">
            <span className="bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">UNCP • FIMM • Catálogo 2026</span>
          </div>
        </div>
      </div>

      {/* 3. Main Dashboard body */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        
        {/* VIEW 1: DATASHEETS (Sidebar selection list + main material card details) */}
        {activeTab === 'datasheets' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar List Selector (Left) */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-5 rounded-3xl flex flex-col gap-4 shadow-xl">
              
              {/* Sidebar Header Title */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-400" />
                  Elementos ({MATERIALES.length} ÍTEMS)
                </span>
                <span className="text-[10px] bg-slate-850 px-2.5 py-0.5 rounded-full font-mono text-slate-400">19 ITEMS</span>
              </div>

              {/* Filters & Search Inputs */}
              <div className="space-y-3">
                {/* Text search bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Buscar elemento o símbolo..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 pl-10 pr-4 text-xs text-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 placeholder:text-slate-600 font-sans"
                  />
                </div>

                {/* Category tags selector */}
                <div className="relative">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 pl-10 pr-4 text-xs text-slate-300 outline-none focus:border-blue-500 font-sans cursor-pointer appearance-none"
                  >
                    <option value="all">Todas las Categorías</option>
                    <option value="metal-puro">Metales Puros</option>
                    <option value="aleacion-cobre">Aleaciones de Cobre</option>
                    <option value="aleacion-aluminio">Aleaciones de Aluminio</option>
                    <option value="metal-ligero">Metales Ligeros</option>
                    <option value="ceramico-tecnico">Cerámicos Especiales</option>
                  </select>
                </div>
              </div>

              {/* List grid */}
              <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1 customize-scrollbar flex-1">
                {filteredMaterials.length > 0 ? (
                  filteredMaterials.map(m => {
                    const isSelected = m.id === selectedMaterialId;
                    return (
                      <button
                        key={m.id}
                        id={`btn-${m.id}`}
                        onClick={() => setSelectedMaterialId(m.id)}
                        className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)] font-bold'
                            : 'bg-slate-950/40 border-slate-800/40 text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <span className={`w-9 h-9 rounded-lg flex items-center justify-center font-mono font-black text-xs ${
                            isSelected ? 'bg-blue-600/30 border-blue-500/50 text-blue-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                          } border`}>
                            {m.simbolo}
                          </span>
                          <div className="truncate">
                            <span className="font-sans font-black block text-slate-200 text-xs md:text-sm leading-snug">{m.nombre.toUpperCase()}</span>
                            <span className="text-[10px] text-slate-500 font-mono truncate block">{m.categoriaNombre.toUpperCase()}</span>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-blue-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-xs text-slate-550 italic">
                    No se encontraron elementos con los parámetros de búsqueda.
                  </div>
                )}
              </div>
            </div>

            {/* Central Info Card Panel (Right) */}
            <div className="lg:col-span-8">
              <MaterialCard material={selectedMaterial} />
            </div>

          </div>
        )}

        {/* VIEW 2: COMPARATOR */}
        {activeTab === 'comparison' && (
          <ComparisonView />
        )}

        {/* VIEW 3: SIMULATOR */}
        {activeTab === 'simulator' && (
          <LabSimulator />
        )}

      </main>

      {/* 4. Footer */}
      <footer className="bg-slate-950 border-t border-slate-850 py-5 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-sans">
            © 2026 Facultad de Ingeniería Metalúrgica y de Materiales — UNCP. Desarrollado con excelencia académica y rigor de ingeniería.
          </p>
          <div className="flex gap-4 font-mono uppercase text-[10px] text-slate-450">
            <span>UTC: 2026-05-25</span>
            <span>Cátedra: Propiedades Mecánicas</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
