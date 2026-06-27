/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Star, MapPin, Briefcase, ChevronRight, Award, ShieldCheck, Flame } from 'lucide-react';
import { Professional } from '../types';
import { SERVICE_CATEGORIES } from '../data';

interface ClientDashboardProps {
  professionals: Professional[];
  onViewProfile: (prof: Professional) => void;
}

export default function ClientDashboard({ professionals, onViewProfile }: ClientDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter professionals
  const filteredProfessionals = professionals.filter((prof) => {
    const matchesSearch =
      prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.zones.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory
      ? prof.category.toLowerCase() === selectedCategory.toLowerCase()
      : true;

    return matchesSearch && matchesCategory;
  });

  const featuredProf = professionals.find((p) => p.isFeatured) || professionals[0];

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* HEADER AND HERO */}
      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 p-6 md:p-8 rounded-3xl text-white shadow-xl shadow-sky-500/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-400/20 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

        <div className="max-w-2xl space-y-4 z-10 relative">
          <span className="text-sky-100 text-xs font-semibold tracking-wider uppercase px-2.5 py-1 bg-white/10 rounded-full backdrop-blur-sm">
            Bienvenido a ServiYa
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            ¿Qué servicio necesitás hoy?
          </h1>
          <p className="text-sky-100/90 text-sm md:text-base leading-relaxed">
            Encontrá los mejores trabajadores matriculados y calificados de tu zona para resolver cualquier urgencia o proyecto en tu hogar.
          </p>

          {/* SEARCH BAR */}
          <div className="bg-white text-slate-800 rounded-2xl p-2 shadow-lg flex items-center gap-2 border border-slate-100 mt-2">
            <Search className="w-5 h-5 text-slate-400 ml-2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ej. Electricista, Plomero, Tres Arroyos..."
              className="w-full bg-transparent border-none outline-none py-2 text-sm text-slate-800 placeholder-slate-400 focus:ring-0"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold px-2.5 py-1 bg-slate-100 rounded-lg transition-colors"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* CATEGORIES SECTION */}
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <h2 className="text-lg font-bold text-slate-800">Explorar por Oficio</h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-xs font-bold text-sky-600 hover:underline"
            >
              Ver todos
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SERVICE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory?.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(isSelected ? null : cat.name)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center group relative cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500 border-sky-500 text-white shadow-md shadow-sky-500/10'
                    : 'bg-white border-slate-100 text-slate-700 hover:border-sky-200 hover:bg-sky-50/20'
                }`}
              >
                <span className="text-2xl mb-2 transition-transform duration-200 group-hover:scale-110">
                  {cat.icon}
                </span>
                <span className="text-xs font-bold block">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FEATURED / OUTSTANDING PROFESSIONAL */}
      {!selectedCategory && !searchTerm && featuredProf && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span>Profesional Destacado</span>
            </h2>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
              Mejor Calificado
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 rounded-full border-4 border-sky-100 overflow-hidden shrink-0">
              <img
                src={featuredProf.imageUrl}
                alt={featuredProf.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-bold text-slate-800">{featuredProf.name}</h3>
                <span className="text-xs font-bold px-2 py-0.5 bg-sky-50 text-sky-600 rounded-md">
                  {featuredProf.category}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-green-50 text-green-700 rounded-md flex items-center gap-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Matriculado
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 max-w-xl">
                {featuredProf.description}
              </p>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <strong className="text-slate-800">{featuredProf.rating}</strong> ({featuredProf.ratingsCount} opiniones)
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  {featuredProf.experienceYears} años de exp.
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {featuredProf.zones}
                </span>
              </div>
            </div>
            <button
              onClick={() => onViewProfile(featuredProf)}
              className="w-full sm:w-auto self-stretch sm:self-center shrink-0 flex items-center justify-center gap-1.5 text-sm font-bold bg-sky-500 hover:bg-sky-600 text-white shadow-md shadow-sky-500/10 px-6 py-3.5 rounded-2xl transition-all"
            >
              <span>Ver Perfil</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* DIRECTORY LIST */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">
          {selectedCategory ? `Profesionales en ${selectedCategory}` : 'Todos los Profesionales'}
          <span className="text-xs font-normal text-slate-400 ml-2">
            ({filteredProfessionals.length} encontrados)
          </span>
        </h2>

        {filteredProfessionals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-3">
            <p className="font-semibold text-slate-700 text-base">No se encontraron profesionales</p>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Prueba cambiando los términos de búsqueda o seleccionando otra categoría de servicio para encontrar un profesional adecuado.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProfessionals.map((prof) => (
              <motion.div
                key={prof.id}
                layoutId={`prof-card-${prof.id}`}
                whileHover={{ y: -2 }}
                onClick={() => onViewProfile(prof)}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-sky-200 transition-all cursor-pointer flex gap-4"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                  <img
                    src={prof.imageUrl}
                    alt={prof.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">
                      {prof.category}
                    </span>
                    <div className="flex items-center gap-0.5 text-xs text-slate-600 font-bold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{prof.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-800 text-base leading-tight">
                    {prof.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {prof.zones}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-1">
                    <span className="text-[11px] text-slate-500 font-medium">
                      {prof.experienceYears} años exp.
                    </span>
                    <span className="text-xs text-emerald-600 font-bold">
                      Est. desde ${prof.priceEstimate.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
