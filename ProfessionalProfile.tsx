/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, TrendingUp, DollarSign, MapPin, Calendar, Clock, ClipboardList, ChevronRight, Check, X, Shield, Bell } from 'lucide-react';
import { WorkRequest, Notification } from '../types';

interface WorkerDashboardProps {
  workerName: string;
  rating: number;
  monthlyEarnings: number;
  requests: WorkRequest[];
  notifications: Notification[];
  onAcceptRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  onViewRequestDetails: (req: WorkRequest) => void;
  setView: (view: any) => void;
  onMarkNotificationsRead: () => void;
}

export default function WorkerDashboard({
  workerName,
  rating,
  monthlyEarnings,
  requests,
  notifications,
  onAcceptRequest,
  onRejectRequest,
  onViewRequestDetails,
  setView,
  onMarkNotificationsRead,
}: WorkerDashboardProps) {
  const pendingRequests = requests.filter((r) => r.status === 'PENDING');
  const acceptedRequests = requests.filter((r) => r.status === 'ACCEPTED');
  const unreadNotifications = notifications.filter((n) => !n.isRead);

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-sky-500 to-blue-600 p-6 md:p-8 rounded-3xl text-white shadow-xl shadow-sky-500/10 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-400/20 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

        <div className="space-y-1 z-10">
          <span className="text-sky-100 text-xs font-semibold tracking-wider uppercase px-2.5 py-1 bg-white/10 rounded-full backdrop-blur-sm">
            Panel Profesional Activo
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-1">
            ¡Hola, {workerName}!
          </h1>
          <p className="text-sky-100/90 text-sm">
            Tu perfil está activo y visible para clientes de Villa Cacique y alrededores.
          </p>
        </div>

        <div className="flex gap-2 z-10 self-stretch sm:self-auto">
          <button
            onClick={() => {
              onMarkNotificationsRead();
              setView('WORKER_SETTINGS');
            }}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/35 text-white font-medium px-4 py-3 rounded-2xl backdrop-blur-sm transition-all text-sm border border-white/10"
          >
            <Bell className="w-4 h-4" />
            <span>Ajustes</span>
            {unreadNotifications.length > 0 && (
              <span className="bg-rose-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {unreadNotifications.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* QUICK STATUS METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Rating */}
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4"
        >
          <div className="bg-amber-50 text-amber-500 p-3.5 rounded-2xl">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Calificación</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-2xl font-bold text-slate-800">{rating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">★★★★★</span>
            </div>
          </div>
        </motion.div>

        {/* Monthly Earnings */}
        <motion.div
          whileHover={{ y: -2 }}
          onClick={() => setView('WORKER_STATS')}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 cursor-pointer hover:border-sky-100 group transition-all"
        >
          <div className="bg-emerald-50 text-emerald-500 p-3.5 rounded-2xl group-hover:bg-emerald-100 transition-colors">
            <DollarSign className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <span className="text-xs text-slate-400 font-medium block">Ingresos del Mes</span>
            <span className="text-2xl font-bold text-emerald-600 block mt-0.5">
              ${monthlyEarnings.toLocaleString('es-AR')}
            </span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 transition-colors" />
        </motion.div>

        {/* Level / Badges */}
        <motion.div
          whileHover={{ y: -2 }}
          onClick={() => setView('WORKER_ACHIEVEMENTS')}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 cursor-pointer hover:border-sky-100 group transition-all"
        >
          <div className="bg-purple-50 text-purple-500 p-3.5 rounded-2xl group-hover:bg-purple-100 transition-colors">
            <Shield className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <span className="text-xs text-slate-400 font-medium block">Reputación</span>
            <span className="text-base font-bold text-purple-600 block mt-0.5">
              Excelente
            </span>
            <span className="text-[10px] text-slate-400">3 Logros Completos</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 transition-colors" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PENDING REQUESTS SECTION (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-sky-500" />
              <span>Solicitudes Nuevas</span>
              {pendingRequests.length > 0 && (
                <span className="bg-sky-100 text-sky-600 text-xs px-2 py-0.5 rounded-full font-bold">
                  {pendingRequests.length}
                </span>
              )}
            </h2>
            <button
              onClick={() => setView('WORKER_REQUESTS')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 hover:underline transition-all"
            >
              Ver todas
            </button>
          </div>

          {pendingRequests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center space-y-3">
              <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">¡Al día con los pedidos!</p>
                <p className="text-xs text-slate-400">
                  No tienes nuevas solicitudes pendientes de confirmación.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingRequests.map((req) => (
                <motion.div
                  key={req.id}
                  layoutId={`req-card-${req.id}`}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 bg-sky-50 text-sky-600 rounded-md">
                        {req.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {req.address}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-base">{req.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {req.description}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 pt-1">
                      <span className="flex items-center gap-1 font-medium text-slate-600">
                        👤 {req.clientName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {req.dateTime}
                      </span>
                      <span className="flex items-center gap-1 text-emerald-600 font-bold">
                        ${req.budget.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>

                  <div className="flex sm:flex-row gap-2 w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-50">
                    <button
                      onClick={() => onViewRequestDetails(req)}
                      className="flex-1 md:flex-initial text-xs font-bold text-slate-600 hover:bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl transition-colors"
                    >
                      Ver Detalle
                    </button>
                    <button
                      onClick={() => onRejectRequest(req.id)}
                      className="p-2.5 rounded-xl border border-rose-100 text-rose-500 hover:bg-rose-50 transition-colors"
                      title="Rechazar"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onAcceptRequest(req.id)}
                      className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-green-500 hover:bg-green-600 shadow-md shadow-green-500/10 px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Aceptar</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* CALENDAR / SCHEDULE SUMMARY (1/3 width) */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-500" />
              <span>Próximos Trabajos</span>
            </h2>
            <button
              onClick={() => setView('WORKER_CALENDAR')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 hover:underline transition-all"
            >
              Calendario completo
            </button>
          </div>

          {acceptedRequests.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center space-y-3">
              <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                No tienes trabajos confirmados programados próximamente. ¡Acepta pedidos para comenzar!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {acceptedRequests.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border-l-4 border-l-sky-500 border-y border-r border-slate-100 p-4 shadow-sm hover:shadow-md transition-all space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded uppercase">
                      {job.category}
                    </span>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                      Confirmado
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{job.title}</h4>
                  <div className="space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1 text-slate-600 font-medium">
                      👤 {job.clientName}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.address}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {job.dateTime}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setView('WORKER_MESSAGES')}
                      className="flex-1 text-center bg-sky-50 hover:bg-sky-100 text-sky-600 text-xs font-semibold py-2 rounded-xl transition-colors"
                    >
                      💬 Enviar Mensaje
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
