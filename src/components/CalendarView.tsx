/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar as CalendarIcon, MapPin, Clock, DollarSign, CheckCircle2, Award } from 'lucide-react';
import { WorkRequest } from '../types';

interface CalendarViewProps {
  requests: WorkRequest[];
  onCompleteJob: (id: string) => void;
}

export default function CalendarView({ requests, onCompleteJob }: CalendarViewProps) {
  const acceptedJobs = requests.filter((r) => r.status === 'ACCEPTED');
  const completedJobs = requests.filter((r) => r.status === 'COMPLETED');

  // Hardcoded calendar status lists to replicate original design perfectly
  const disponibles = [4, 5, 11, 18, 19];
  const ocupados = [6, 7, 13, 14, 20, 21];
  const hoy = 12;

  // Generate 21 calendar days for June 2026
  const days = Array.from({ length: 21 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div className="flex justify-between items-baseline">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-sky-500" />
            <span>Calendario</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">Gestioná tus trabajos programados y disponibilidad</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CALENDAR BLOCK (2/3 width) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
          <div className="text-center font-extrabold text-lg text-slate-800 pb-3 border-b border-slate-50">
            Junio 2026
          </div>

          {/* Grid Headers */}
          <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
            <span>Lun</span>
            <span>Mar</span>
            <span>Mié</span>
            <span>Jue</span>
            <span>Vie</span>
            <span>Sáb</span>
            <span>Dom</span>
          </div>

          {/* Grid Days */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => {
              const isHoy = day === hoy;
              const isDisponible = disponibles.includes(day);
              const isOcupado = ocupados.includes(day);

              let bgClass = 'bg-slate-50 text-slate-700 hover:bg-slate-100';
              if (isHoy) {
                bgClass = 'bg-sky-500 text-white shadow-md shadow-sky-500/20';
              } else if (isDisponible) {
                bgClass = 'bg-emerald-50 text-emerald-700 border border-emerald-100';
              } else if (isOcupado) {
                bgClass = 'bg-rose-50 text-rose-700 border border-rose-100';
              }

              return (
                <motion.div
                  key={day}
                  whileHover={{ scale: 1.05 }}
                  className={`h-11 md:h-14 flex flex-col justify-center items-center rounded-2xl font-extrabold text-sm md:text-base cursor-pointer transition-all relative ${bgClass}`}
                >
                  <span>{day}</span>
                  {/* Status subtitle in small screens if selected */}
                  {isDisponible && (
                    <span className="text-[7px] text-emerald-500 font-bold uppercase hidden md:inline-block">
                      Libre
                    </span>
                  )}
                  {isOcupado && (
                    <span className="text-[7px] text-rose-500 font-bold uppercase hidden md:inline-block">
                      Lleno
                    </span>
                  )}
                  {isHoy && (
                    <span className="text-[7px] text-sky-100 font-bold uppercase hidden md:inline-block">
                      Hoy
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* LEGEND indicators */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-slate-50 text-xs text-slate-500 justify-center">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-sky-500 rounded-full" /> Hoy
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-emerald-100 border border-emerald-200 rounded-full" /> Disponible
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-rose-100 border border-rose-200 rounded-full" /> Ocupado
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-slate-100 rounded-full" /> Sin Turnos
            </span>
          </div>
        </div>

        {/* WORK MANAGER (1/3 width) */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800">Trabajos Agendados</h2>

          {acceptedJobs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center space-y-3">
              <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto text-xl">
                ✓
              </div>
              <div>
                <p className="font-semibold text-slate-700">Agenda Despejada</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  No tienes trabajos pendientes para hoy o mañana. ¡Buen descanso!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {acceptedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border-l-4 border-l-sky-500 border-y border-r border-slate-100 p-4 shadow-sm space-y-3 hover:shadow-md transition-all"
                >
                  <div>
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded uppercase">
                      {job.category}
                    </span>
                    <h3 className="font-bold text-slate-800 text-sm mt-1">{job.title}</h3>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500 border-y border-slate-50 py-2">
                    <p className="flex items-center gap-1 text-slate-600 font-medium">
                      👤 {job.clientName}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.address}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {job.dateTime}
                    </p>
                    <p className="flex items-center gap-1.5 text-emerald-600 font-bold">
                      <DollarSign className="w-3.5 h-3.5" />
                      ${job.budget.toLocaleString('es-AR')}
                    </p>
                  </div>

                  <button
                    onClick={() => onCompleteJob(job.id)}
                    className="w-full flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold text-xs py-2.5 rounded-xl transition-colors shadow-md shadow-green-500/10"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Marcar como Completado</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* HISTORIC COMPLETED JOBS LIST */}
          {completedJobs.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pt-2">
                Trabajos Completados ({completedJobs.length})
              </h3>
              {completedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 flex justify-between items-center"
                >
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-slate-700 text-xs">{job.title}</h4>
                    <p className="text-[10px] text-slate-400">Cliente: {job.clientName}</p>
                  </div>
                  <span className="text-xs font-bold text-green-600 flex items-center gap-0.5">
                    +${job.budget.toLocaleString('es-AR')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
