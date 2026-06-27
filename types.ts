/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

import { AppView, UserRole, Professional, WorkRequest, Message, Achievement, Notification, Review } from './types';
import {
  INITIAL_PROFESSIONALS,
  INITIAL_REQUESTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACHIEVEMENTS,
} from './data';

import Navigation from './components/Navigation';
import WorkerDashboard from './components/WorkerDashboard';
import ClientDashboard from './components/ClientDashboard';
import ProfessionalProfile from './components/ProfessionalProfile';
import WorkerRegistration from './components/WorkerRegistration';
import CalendarView from './components/CalendarView';
import StatsView from './components/StatsView';
import Chat from './components/Chat';
import {
  ClientRequestTracking,
  ClientRanking,
  WorkerRequests,
  WorkerRegistrationSuccess,
  WorkerSettings,
} from './components/SecondaryViews';

export default function App() {
  const [view, setView] = useState<AppView>('SPLASH');
  const [role, setRole] = useState<UserRole>('NONE');

  // Global datasets
  const [professionals, setProfessionals] = useState<Professional[]>(INITIAL_PROFESSIONALS);
  const [requests, setRequests] = useState<WorkRequest[]>(INITIAL_REQUESTS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);

  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [currentWorker, setCurrentWorker] = useState<Professional>(INITIAL_PROFESSIONALS[0]); // Default to Ramón Pérez

  // SPLASH SCREEN auto transition
  useEffect(() => {
    if (view === 'SPLASH') {
      const timer = setTimeout(() => {
        setView('SELECTION');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // Handle request submission from Client profile
  const handleClientSubmitRequest = (newReqData: Omit<WorkRequest, 'id' | 'status'>) => {
    const newRequest: WorkRequest = {
      ...newReqData,
      id: `req-${Date.now()}`,
      status: 'PENDING',
    };

    setRequests((prev) => [newRequest, ...prev]);

    // Push notification to worker
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      title: 'Nueva Solicitud',
      description: `${newRequest.clientName} te envió un pedido de ${newRequest.category}.`,
      icon: '📋',
      time: 'Hace 1 seg',
      isRead: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  // Add review from profile page
  const handleAddReview = (profId: string, newReview: Omit<Review, 'id' | 'date'>) => {
    const fullReview: Review = {
      ...newReview,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('es-AR'),
    };

    setProfessionals((prevProfs) =>
      prevProfs.map((p) => {
        if (p.id === profId) {
          const updatedReviews = [fullReview, ...p.reviews];
          const totalStars = updatedReviews.reduce((sum, r) => sum + r.stars, 0);
          const newRating = parseFloat((totalStars / updatedReviews.length).toFixed(1));

          return {
            ...p,
            reviews: updatedReviews,
            ratingsCount: updatedReviews.length,
            rating: newRating,
          };
        }
        return p;
      })
    );
  };

  // Send message with interactive response simulator
  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderRole: role,
      senderName: role === 'CLIENT' ? 'Cliente Demo' : currentWorker.name,
      text,
      timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMessage]);

    // Clear notifications or update read stats
    const updatedNotifications = notifications.map((n) =>
      n.icon === '💬' ? { ...n, isRead: true } : n
    );
    setNotifications(updatedNotifications);

    // Interactive response simulator
    setTimeout(() => {
      const lowercaseText = text.toLowerCase();
      let responseText = 'Perfecto, ya recibí tu mensaje. En breve lo reviso y coordinamos los detalles.';

      if (lowercaseText.includes('precio') || lowercaseText.includes('costo') || lowercaseText.includes('cuanto')) {
        responseText = 'Ofrezco presupuestos detallados sin cargo al visitar tu domicilio para valorar el trabajo.';
      } else if (lowercaseText.includes('hola') || lowercaseText.includes('buenas')) {
        responseText = '¡Hola! ¿Cómo estás? ¿En qué puedo ayudarte hoy respecto al servicio?';
      } else if (lowercaseText.includes('mañana') || lowercaseText.includes('coordinar') || lowercaseText.includes('turno')) {
        responseText = 'Excelente, nos vemos en el horario acordado. Dejo reservado el turno.';
      }

      const responseMessage: Message = {
        id: `msg-sim-${Date.now()}`,
        senderRole: role === 'CLIENT' ? 'WORKER' : 'CLIENT',
        senderName: role === 'CLIENT' ? currentWorker.name : 'Cliente Demo',
        text: responseText,
        timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, responseMessage]);

      // Push a chat notification
      const chatNotification: Notification = {
        id: `notif-chat-${Date.now()}`,
        title: 'Nuevo Mensaje',
        description: `${responseMessage.senderName} te envió una respuesta.`,
        icon: '💬',
        time: 'Hace 1 seg',
        isRead: false,
      };
      setNotifications((prev) => [chatNotification, ...prev]);
    }, 1500);
  };

  // Worker Accepts Request
  const handleAcceptRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'ACCEPTED' } : req))
    );

    // Push notification
    const acceptNotif: Notification = {
      id: `notif-acc-${Date.now()}`,
      title: 'Trabajo Aceptado',
      description: 'El trabajo se programó con éxito en tu agenda.',
      icon: '✅',
      time: 'Hace 1 seg',
      isRead: false,
    };
    setNotifications((prev) => [acceptNotif, ...prev]);
  };

  // Worker Rejects Request
  const handleRejectRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'REJECTED' } : req))
    );
  };

  // Complete job (Simulates completing orders on calendar to win achievements)
  const handleCompleteJob = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'COMPLETED' } : req))
    );

    // Push notification
    const completeNotif: Notification = {
      id: `notif-comp-${Date.now()}`,
      title: '¡Trabajo Completado!',
      description: 'Has sumado el presupuesto a tus ingresos mensuales.',
      icon: '💰',
      time: 'Hace 1 seg',
      isRead: false,
    };
    setNotifications((prev) => [completeNotif, ...prev]);

    // Unlocking next level achievements dynamically if criteria met
    const completedCount = requests.filter((r) => r.status === 'COMPLETED').length + 129;
    if (completedCount >= 130) {
      setAchievements((prev) =>
        prev.map((ach) =>
          ach.id === 'ach4' ? { ...ach, progress: completedCount, isUnlocked: true } : ach
        )
      );
    }
  };

  // Mark all notifications as read
  const handleMarkNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  // Complete worker wizard registration
  const handleRegisterComplete = (newWorker: Professional) => {
    setProfessionals((prev) => [newWorker, ...prev]);
    setCurrentWorker(newWorker);
    setView('WORKER_REG_SUCCESS');
  };

  // View orchestrator
  const renderView = () => {
    switch (view) {
      case 'SPLASH':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-sky-500 text-white p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-center space-y-4"
            >
              <Briefcase className="w-20 h-20 mx-auto text-white filter drop-shadow" />
              <h1 className="text-5xl font-black tracking-wider">ServiYa</h1>
              <p className="text-sky-100 font-medium tracking-wide">Servicios al instante, confianza asegurada</p>
            </motion.div>
          </div>
        );

      case 'SELECTION':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6">
            <div className="w-full max-w-sm space-y-6">
              <div className="text-center space-y-2">
                <Briefcase className="w-14 h-14 mx-auto text-sky-500" />
                <h1 className="text-3xl font-black text-slate-800 tracking-tight">ServiYa</h1>
                <p className="text-sm text-slate-400 font-semibold">¿Necesitás un servicio o querés ofrecer uno?</p>
              </div>

              <div className="space-y-4">
                {/* Need a Service Card */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  onClick={() => {
                    setRole('CLIENT');
                    setView('CLIENT_HOME');
                  }}
                  className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md hover:border-sky-300 transition-all cursor-pointer space-y-3 group"
                >
                  <span className="text-4xl filter drop-shadow block transition-transform group-hover:scale-110">🔧</span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">Necesito un servicio</h3>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed mt-1">
                      Encontrá los mejores trabajadores calificados y de confianza cerca tuyo.
                    </p>
                  </div>
                </motion.div>

                {/* Offer a Service Card */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  onClick={() => {
                    setRole('WORKER');
                    setView('WORKER_REGISTRATION');
                  }}
                  className="bg-white border border-slate-100 rounded-3xl p-6 shadow-md hover:border-sky-300 transition-all cursor-pointer space-y-3 group"
                >
                  <span className="text-4xl filter drop-shadow block transition-transform group-hover:scale-110">👷</span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">Quiero ofrecer mis servicios</h3>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed mt-1">
                      Publicá tu oficio, completá tu registro y conseguí nuevos clientes de inmediato.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        );

      // CLIENT VIEWS
      case 'CLIENT_HOME':
        return (
          <ClientDashboard
            professionals={professionals}
            onViewProfile={(prof) => {
              setSelectedProfessional(prof);
              setView('CLIENT_PROF_PROFILE');
            }}
          />
        );

      case 'CLIENT_PROF_PROFILE':
        return selectedProfessional ? (
          <ProfessionalProfile
            professional={selectedProfessional}
            onBack={() => setView('CLIENT_HOME')}
            onSubmitRequest={handleClientSubmitRequest}
            onAddReview={handleAddReview}
          />
        ) : (
          <div>No se seleccionó profesional</div>
        );

      case 'CLIENT_MESSAGES':
        return (
          <Chat
            messages={messages}
            onSendMessage={handleSendMessage}
            role={role}
            interlocutorName={currentWorker.name}
          />
        );

      case 'CLIENT_REQUEST_TRACKING':
        return <ClientRequestTracking requests={requests} />;

      case 'CLIENT_RANKING':
        return (
          <ClientRanking
            professionals={professionals}
            onViewProfile={(prof) => {
              setSelectedProfessional(prof);
              setView('CLIENT_PROF_PROFILE');
            }}
          />
        );

      // WORKER REGISTRATION WIZARDS
      case 'WORKER_REGISTRATION':
        return <WorkerRegistration onRegisterComplete={handleRegisterComplete} />;

      case 'WORKER_REG_SUCCESS':
        return (
          <WorkerRegistrationSuccess
            newWorker={currentWorker}
            onGoToDashboard={() => setView('WORKER_DASHBOARD')}
          />
        );

      // WORKER VIEWS
      case 'WORKER_DASHBOARD':
        return (
          <WorkerDashboard
            workerName={currentWorker.name}
            rating={currentWorker.rating}
            monthlyEarnings={185000 + requests.filter((r) => r.status === 'COMPLETED').reduce((sum, r) => sum + r.budget, 0)}
            requests={requests}
            notifications={notifications}
            onAcceptRequest={handleAcceptRequest}
            onRejectRequest={handleRejectRequest}
            onViewRequestDetails={(req) => {
              // Direct message to coordinate details
              setView('WORKER_MESSAGES');
            }}
            setView={setView}
            onMarkNotificationsRead={handleMarkNotificationsRead}
          />
        );

      case 'WORKER_REQUESTS':
        return (
          <WorkerRequests
            requests={requests}
            onAcceptRequest={handleAcceptRequest}
            onRejectRequest={handleRejectRequest}
            onViewRequestDetails={() => setView('WORKER_MESSAGES')}
          />
        );

      case 'WORKER_CALENDAR':
        return <CalendarView requests={requests} onCompleteJob={handleCompleteJob} />;

      case 'WORKER_MESSAGES':
        return (
          <Chat
            messages={messages}
            onSendMessage={handleSendMessage}
            role={role}
            interlocutorName="María López"
          />
        );

      case 'WORKER_STATS':
        return (
          <StatsView
            requests={requests}
            achievements={achievements}
            rating={currentWorker.rating}
          />
        );

      case 'WORKER_ACHIEVEMENTS':
        return (
          <StatsView
            requests={requests}
            achievements={achievements}
            rating={currentWorker.rating}
          />
        );

      case 'WORKER_SETTINGS':
        return (
          <WorkerSettings
            worker={currentWorker}
            onLogout={() => {
              setRole('NONE');
              setView('SELECTION');
            }}
          />
        );

      default:
        return null;
    }
  };

  const isSplashOrSelection = view === 'SPLASH' || view === 'SELECTION';

  return (
    <div className={`min-h-screen ${isSplashOrSelection ? '' : 'bg-slate-50/50 flex flex-col md:flex-row'}`}>
      {/* Dynamic responsive Navigation */}
      <Navigation
        currentView={view}
        setView={setView}
        role={role}
        setRole={setRole}
        unreadMessagesCount={notifications.filter((n) => !n.isRead && n.icon === '💬').length}
        pendingRequestsCount={requests.filter((r) => r.status === 'PENDING').length}
      />

      {/* Main viewport */}
      <main className={`flex-1 ${isSplashOrSelection ? '' : 'p-4 md:p-8 max-w-5xl mx-auto w-full'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
