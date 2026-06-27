/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Calendar, MessageSquare, ClipboardList, BarChart3, Award, TrendingUp, Settings, LogOut, Briefcase } from 'lucide-react';
import { AppView, UserRole } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  unreadMessagesCount: number;
  pendingRequestsCount: number;
}

export default function Navigation({
  currentView,
  setView,
  role,
  setRole,
  unreadMessagesCount,
  pendingRequestsCount,
}: NavigationProps) {
  const handleLogout = () => {
    setRole('NONE');
    setView('SELECTION');
  };

  if (role === 'NONE' || currentView === 'SPLASH' || currentView === 'SELECTION') {
    return null;
  }

  // Client Navigation items
  const clientTabs = [
    { view: 'CLIENT_HOME' as AppView, label: 'Inicio', icon: Home },
    { view: 'CLIENT_REQUEST_TRACKING' as AppView, label: 'Mis Pedidos', icon: ClipboardList, badge: 0 },
    { view: 'CLIENT_MESSAGES' as AppView, label: 'Mensajes', icon: MessageSquare, badge: unreadMessagesCount },
    { view: 'CLIENT_RANKING' as AppView, label: 'Ranking', icon: TrendingUp },
  ];

  // Worker Navigation items
  const workerTabs = [
    { view: 'WORKER_DASHBOARD' as AppView, label: 'Panel', icon: Home },
    { view: 'WORKER_REQUESTS' as AppView, label: 'Solicitudes', icon: ClipboardList, badge: pendingRequestsCount },
    { view: 'WORKER_CALENDAR' as AppView, label: 'Calendario', icon: Calendar },
    { view: 'WORKER_MESSAGES' as AppView, label: 'Mensajes', icon: MessageSquare, badge: unreadMessagesCount },
    { view: 'WORKER_STATS' as AppView, label: 'Estadísticas', icon: BarChart3 },
    { view: 'WORKER_ACHIEVEMENTS' as AppView, label: 'Logros', icon: Award },
    { view: 'WORKER_SETTINGS' as AppView, label: 'Ajustes', icon: Settings },
  ];

  const tabs = role === 'CLIENT' ? clientTabs : workerTabs;

  return (
    <>
      {/* SIDEBAR FOR DESKTOP (md and above) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 h-screen sticky top-0 shrink-0 shadow-sm">
        <div className="p-6 flex items-center gap-3 border-b border-slate-50">
          <div className="bg-sky-500 text-white p-2.5 rounded-xl shadow-md shadow-sky-500/20">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">ServiYa</h1>
            <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full mt-1 inline-block">
              {role === 'CLIENT' ? 'Cliente' : 'Profesional'}
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentView === tab.view || 
              (tab.view === 'WORKER_DASHBOARD' && currentView === 'WORKER_REG_SUCCESS') ||
              (tab.view === 'CLIENT_HOME' && currentView === 'CLIENT_PROF_PROFILE');

            return (
              <button
                key={tab.view}
                onClick={() => setView(tab.view)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all duration-200 group text-sm ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/15'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                  }`} />
                  <span>{tab.label}</span>
                </div>
                {tab.badge && tab.badge > 0 ? (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white text-sky-600' : 'bg-rose-500 text-white'
                  }`}>
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 font-medium transition-all duration-200 text-sm group"
          >
            <LogOut className="w-5 h-5 text-slate-400 group-hover:text-rose-500 transition-transform duration-200 group-hover:translate-x-0.5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* BOTTOM NAV BAR FOR MOBILE (below md) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 px-2 py-1 z-50 shadow-lg flex justify-around items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.view || 
            (tab.view === 'WORKER_DASHBOARD' && currentView === 'WORKER_REG_SUCCESS') ||
            (tab.view === 'CLIENT_HOME' && currentView === 'CLIENT_PROF_PROFILE');

          return (
            <button
              key={tab.view}
              onClick={() => setView(tab.view)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all relative ${
                isActive ? 'text-sky-500' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-medium mt-1 truncate max-w-[65px]">{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 bg-sky-500 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
