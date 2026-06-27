/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, MapPin, Clock, DollarSign, Award, CheckCircle2, ShieldAlert, ArrowRight, UserCheck, ShieldCheck, Mail, Phone, Calendar, ArrowLeft } from 'lucide-react';
import { WorkRequest, Professional } from '../types';

/* ==========================================================
   1. CLIENT REQUEST TRACKING
   ========================================================== */
interface RequestTrackingProps {
  requests: WorkRequest[];
}

export function ClientRequestTracking({ requests }: RequestTrackingProps) {
  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Mis Pedidos</h1>
        <p className="text-xs text-slate-400 font-medium">Seguí en tiempo real el estado de tus servicios contratados</p>
      </div>

      {requests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-3">
          <p className="font-bold text-slate-700 text-base">Aún no realizaste pedidos</p>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Ve al Inicio para buscar profesionales y solicitar presupuestos para tu hogar.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((req) => {
            const isCompleted = req.status === 'COMPLETED';
            const isAccepted = req.status === 'ACCEPTED';
            const isPending = req.status === 'PENDING';
            const isRejected = req.status === 'REJECTED';

            let badgeColor = 'bg-slate-100 text-slate-600';
            let label = 'Desconocido';

            if (isCompleted) {
              badgeColor = 'bg-green-50 text-green-700 border border-green-100';
              label = 'Completado';
            } else if (isAccepted) {
              badgeColor = 'bg-sky-50 text-sky-700 border border-sky-100';
              label = 'En Proceso';
            } else if (isPending) {
              badgeColor = 'bg-amber-50 text-amber-700 border border-amber-100';
              label = 'Pendiente';
            } else if (isRejected) {
              badgeColor = 'bg-rose-50 text-rose-700 border border-rose-100';
              label = 'Rechazado';
            }

            return (
              <div
                key={req.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded uppercase">
                    {req.category}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${badgeColor}`}>
                    {label}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 text-base leading-tight">{req.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {req.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-50">
                  <p className="flex items-center gap-1.5 font-medium text-slate-700">
                    👤 Profesional asignado: Ramón Pérez
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Dirección: {req.address}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Turno: {req.dateTime}
                  </p>
                  <p className="flex items-center gap-1.5 text-emerald-600 font-bold text-sm">
                    Presupuesto estimado: ${req.budget.toLocaleString('es-AR')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


/* ==========================================================
   2. CLIENT RANKING OF PROFESSIONALS
   ========================================================== */
interface ClientRankingProps {
  professionals: Professional[];
  onViewProfile: (prof: Professional) => void;
}

export function ClientRanking({ professionals, onViewProfile }: ClientRankingProps) {
  // Sort by rating desc
  const sortedProfessionals = [...professionals].sort((a, b) => b.rating - a.rating);

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight flex items-center justify-center gap-2">
          <Award className="w-6 h-6 text-amber-500 fill-amber-500" />
          <span>Ranking de Profesionales</span>
        </h1>
        <p className="text-xs text-slate-400 font-medium">Los trabajadores mejor calificados de ServiYa</p>
      </div>

      <div className="space-y-3 max-w-2xl mx-auto">
        {sortedProfessionals.map((prof, index) => {
          const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : null;
          const rank = index + 1;

          return (
            <motion.div
              key={prof.id}
              whileHover={{ y: -1 }}
              onClick={() => onViewProfile(prof)}
              className={`bg-white p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                rank === 2
                  ? 'border-sky-300 shadow-md shadow-sky-500/5'
                  : 'border-slate-100 shadow-sm hover:border-sky-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg md:text-xl font-extrabold text-slate-400 w-8 text-center shrink-0">
                  {rank}°
                </span>
                <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-100 shrink-0 bg-slate-100">
                  <img src={prof.imageUrl} alt={prof.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm md:text-base leading-tight">
                    {prof.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold">{prof.category}</p>
                  <div className="text-xs text-amber-500 font-bold mt-0.5">
                    ★ {prof.rating.toFixed(1)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {medal ? (
                  <span className="text-2xl md:text-3xl filter drop-shadow">{medal}</span>
                ) : null}
                <ArrowRight className="w-5 h-5 text-slate-300" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}


/* ==========================================================
   3. WORKER REQUESTS SCREEN
   ========================================================== */
interface WorkerRequestsProps {
  requests: WorkRequest[];
  onAcceptRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  onViewRequestDetails: (req: WorkRequest) => void;
}

export function WorkerRequests({
  requests,
  onAcceptRequest,
  onRejectRequest,
  onViewRequestDetails,
}: WorkerRequestsProps) {
  const pending = requests.filter((r) => r.status === 'PENDING');
  const accepted = requests.filter((r) => r.status === 'ACCEPTED');
  const completed = requests.filter((r) => r.status === 'COMPLETED');

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Solicitudes de Trabajo</h1>
        <p className="text-xs text-slate-400 font-medium">Administra los trabajos disponibles y coordina con clientes</p>
      </div>

      {/* Pending requests list */}
      <div className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-500 uppercase tracking-wider">Pendientes ({pending.length})</h2>
        {pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
            <p className="text-xs text-slate-400 font-semibold">No hay solicitudes pendientes en este momento.</p>
          </div>
        ) : (
          pending.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded uppercase">
                  {req.category}
                </span>
                <h3 className="font-bold text-slate-800 text-sm md:text-base mt-1">{req.title}</h3>
                <div className="flex flex-wrap gap-x-3 text-xs text-slate-400 pt-1">
                  <span>👤 {req.clientName}</span>
                  <span>📍 {req.address}</span>
                  <span className="text-emerald-600 font-bold">${req.budget.toLocaleString('es-AR')}</span>
                </div>
              </div>

              <div className="flex gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-50">
                <button
                  onClick={() => onViewRequestDetails(req)}
                  className="flex-1 sm:flex-initial text-xs font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 px-3.5 py-2.5 rounded-xl transition-colors"
                >
                  Ver Detalle
                </button>
                <button
                  onClick={() => onAcceptRequest(req.id)}
                  className="flex-1 sm:flex-initial text-xs font-bold text-white bg-green-500 hover:bg-green-600 px-4 py-2.5 rounded-xl transition-colors"
                >
                  Aceptar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Scheduled/Accepted Requests list */}
      <div className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-500 uppercase tracking-wider">Aceptados ({accepted.length})</h2>
        {accepted.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-2xl border-l-4 border-l-sky-500 border-y border-r border-slate-100 p-4 shadow-sm flex justify-between items-center"
          >
            <div>
              <h4 className="font-bold text-slate-800 text-sm">{req.title}</h4>
              <p className="text-xs text-slate-400">Cliente: {req.clientName} | Turno: {req.dateTime}</p>
            </div>
            <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full">
              Confirmado
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ==========================================================
   4. WORKER REGISTRATION SUCCESS
   ========================================================== */
interface SuccessProps {
  newWorker: Professional;
  onGoToDashboard: () => void;
}

export function WorkerRegistrationSuccess({ newWorker, onGoToDashboard }: SuccessProps) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 pb-24 md:pb-6">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xl shadow-slate-100/40 text-center space-y-6">
        <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center text-4xl shadow-lg shadow-green-500/25 mx-auto">
          ✓
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Perfil Creado con Éxito
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            ¡Felicitaciones! Tu perfil ya está disponible para toda la comunidad de ServiYa.
          </p>
        </div>

        <div className="border border-slate-100 rounded-2xl p-4 flex flex-col items-center gap-3">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-sky-400 shadow">
            <img src={newWorker.imageUrl} alt={newWorker.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">{newWorker.name}</h3>
            <p className="text-xs font-bold text-sky-600">{newWorker.category}</p>
          </div>

          <div className="w-full space-y-2 text-xs text-slate-600 text-left pt-2 border-t border-slate-50">
            <p className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-slate-400" /> {newWorker.email}</p>
            <p className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-slate-400" /> {newWorker.phone}</p>
            <p className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> {newWorker.address}</p>
            <p className="flex items-center gap-1.5"><Award className="w-4 h-4 text-slate-400" /> Matrícula: {newWorker.matricula}</p>
          </div>
        </div>

        <button
          onClick={onGoToDashboard}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm py-4 rounded-2xl transition-all shadow-md shadow-sky-500/10"
        >
          🚀 Ir al Panel de Trabajo
        </button>
      </div>
    </div>
  );
}


/* ==========================================================
   5. WORKER SETTINGS SCREEN
   ========================================================== */
interface WorkerSettingsProps {
  worker: Professional;
  onLogout: () => void;
}

export function WorkerSettings({ worker, onLogout }: WorkerSettingsProps) {
  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Configuración</h1>
        <p className="text-xs text-slate-400 font-medium">Administrá tu cuenta profesional</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {/* User Card */}
        <div className="p-6 flex items-center gap-4 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-slate-100 bg-slate-100">
            <img src={worker.imageUrl} alt={worker.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-0.5">
            <h3 className="font-extrabold text-slate-800 text-base leading-tight">
              {worker.name}
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              {worker.category}
            </p>
            <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded uppercase mt-1 inline-block">
              ID: {worker.id}
            </span>
          </div>
        </div>

        {/* Options */}
        <div className="p-4 space-y-1">
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">👤 Editar Perfil</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">📷 Cambiar Foto</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">🔔 Notificaciones</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">💳 Métodos de Pago</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">🔒 Privacidad y Seguridad</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
            <span className="text-xs font-bold text-slate-700">❓ Ayuda y Soporte</span>
            <span className="text-slate-400 font-bold text-base">›</span>
          </div>
        </div>

        {/* Logout Button */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-50">
          <button
            onClick={onLogout}
            className="w-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-bold text-sm py-3.5 rounded-2xl transition-all text-center block shadow-md shadow-rose-500/10"
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}
