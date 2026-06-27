/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { DollarSign, ClipboardCheck, Star, Award, TrendingUp, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';
import { Achievement, WorkRequest } from '../types';

interface StatsViewProps {
  requests: WorkRequest[];
  achievements: Achievement[];
  rating: number;
}

export default function StatsView({ requests, achievements, rating }: StatsViewProps) {
  // Compute dynamically based on state
  const completedJobs = requests.filter((r) => r.status === 'COMPLETED');
  const acceptedJobs = requests.filter((r) => r.status === 'ACCEPTED');
  const pendingJobs = requests.filter((r) => r.status === 'PENDING');

  const baseEarnings = 1485000;
  const newEarnings = completedJobs.reduce((sum, job) => sum + job.budget, 0);
  const totalEarnings = baseEarnings + newEarnings;

  const baseCompletedCount = 128;
  const totalCompletedCount = baseCompletedCount + completedJobs.length;

  const totalRequestsCount = requests.length;
  const acceptanceRate = totalRequestsCount > 0 
    ? Math.round(((requests.filter(r => r.status !== 'REJECTED').length) / totalRequestsCount) * 100)
    : 100;

  // Monthly earnings list
  const monthlyData = [
    { month: 'Enero', amount: 95000, pct: 45 },
    { month: 'Febrero', amount: 120000, pct: 60 },
    { month: 'Marzo', amount: 185000, pct: 88 },
    { month: 'Abril', amount: 150000, pct: 72 },
    { month: 'Mayo', amount: 210000, pct: 100 },
    { month: 'Junio (Actual)', amount: 185000 + newEarnings, pct: 90 },
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-sky-500" />
          <span>Estadísticas</span>
        </h1>
        <p className="text-xs text-slate-400 font-medium">Resumen detallado de tu desempeño y actividad profesional</p>
      </div>

      {/* CORE STATS BENTO GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Earnings */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Ingresos Totales</span>
            <DollarSign className="w-5 h-5 text-green-500 bg-green-50 p-1 rounded-lg" />
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl md:text-3xl font-black text-slate-800 block">
              ${totalEarnings.toLocaleString('es-AR')}
            </span>
            <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full inline-block">
              +${newEarnings.toLocaleString('es-AR')} este mes
            </span>
          </div>
        </div>

        {/* Completed Jobs */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Servicios Realizados</span>
            <ClipboardCheck className="w-5 h-5 text-sky-500 bg-sky-50 p-1 rounded-lg" />
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl md:text-3xl font-black text-slate-800 block">
              {totalCompletedCount}
            </span>
            <span className="text-[10px] text-sky-600 font-bold bg-sky-50 px-2 py-0.5 rounded-full inline-block">
              {completedJobs.length} agregados hoy
            </span>
          </div>
        </div>

        {/* Reputation */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Reputación Promedio</span>
            <Star className="w-5 h-5 text-amber-500 bg-amber-50 p-1 rounded-lg fill-amber-500" />
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl md:text-3xl font-black text-slate-800 block">
              {rating.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400 font-bold flex items-center gap-0.5">
              ★★★★★ <strong className="text-slate-700 ml-1">Impecable</strong>
            </span>
          </div>
        </div>

        {/* Acceptance Rate */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tasa de Aceptación</span>
            <CheckCircle className="w-5 h-5 text-purple-500 bg-purple-50 p-1 rounded-lg" />
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-slate-800 block">
              {acceptanceRate}%
            </span>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full" style={{ width: `${acceptanceRate}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* MONTHLY EARNINGS CHART */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-5">
          <div className="flex justify-between items-baseline">
            <h2 className="text-lg font-bold text-slate-800">Historial Económico</h2>
            <span className="text-xs text-slate-400 font-bold">Ganancias Mensuales</span>
          </div>

          <div className="space-y-3.5">
            {monthlyData.map((data, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{data.month}</span>
                  <span className="text-emerald-600">${data.amount.toLocaleString('es-AR')}</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${data.pct}%` }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-sky-500 h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS BLOCK */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-baseline">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-sky-500" />
              <span>Mis Logros</span>
            </h2>
            <span className="text-xs text-slate-400 font-bold">Reconocimientos de ServiYa</span>
          </div>

          <div className="space-y-3">
            {achievements.map((ach) => {
              const displayProgress = ach.id === 'ach4' ? totalCompletedCount : ach.progress;
              const isUnlockedNow = displayProgress >= ach.totalTarget;

              return (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border flex gap-4 items-center transition-all ${
                    isUnlockedNow
                      ? 'bg-emerald-50/30 border-emerald-100'
                      : 'bg-white border-slate-100'
                  }`}
                >
                  <span className="text-3xl filter drop-shadow">{ach.icon}</span>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-bold text-slate-800 text-sm leading-tight">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {ach.description}
                    </p>

                    {/* Progress indicator */}
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isUnlockedNow ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          style={{
                            width: `${Math.min((displayProgress / ach.totalTarget) * 100, 100)}%`,
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-extrabold text-slate-500 shrink-0">
                        {ach.id === 'ach3'
                          ? `$${totalEarnings.toLocaleString('es-AR')}`
                          : displayProgress.toLocaleString('es-AR')}{' '}
                        / {ach.id === 'ach3' ? '1M' : ach.totalTarget.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isUnlockedNow ? (
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-100 flex items-center gap-0.5">
                        <Sparkles className="w-3 h-3" /> Desbloqueado
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
                        En curso
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
