/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Briefcase, Calendar, Shield, Clock, Landmark, MessageSquare, ArrowLeft, Send, Check } from 'lucide-react';
import { Professional, WorkRequest, Review } from '../types';

interface ProfessionalProfileProps {
  professional: Professional;
  onBack: () => void;
  onSubmitRequest: (request: Omit<WorkRequest, 'id' | 'status'>) => void;
  onAddReview: (profId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

export default function ProfessionalProfile({
  professional,
  onBack,
  onSubmitRequest,
  onAddReview,
}: ProfessionalProfileProps) {
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // New request form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState(professional.priceEstimate.toString());
  const [address, setAddress] = useState('');
  const [dateTime, setDateTime] = useState('Mañana - 10:00 hs');

  // New review form state
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewStars, setNewReviewStars] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title || !description || !address) return;

    onSubmitRequest({
      clientName: 'Cliente Demo', // Default client user
      category: professional.category,
      title,
      description,
      budget: parseFloat(budget) || professional.priceEstimate,
      address,
      dateTime,
    });

    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setShowOrderModal(false);
      // Clear form
      setTitle('');
      setDescription('');
      setAddress('');
    }, 2000);
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;

    onAddReview(professional.id, {
      author: newReviewAuthor,
      stars: newReviewStars,
      comment: newReviewComment,
    });

    setReviewSuccess(true);
    // Clear review form
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewStars(5);

    setTimeout(() => {
      setReviewSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* BACK BUTTON */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors bg-white border border-slate-100 px-3 py-2 rounded-xl shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a profesionales</span>
      </button>

      {/* WORKER SUMMARY HEADER */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-sky-400 to-sky-600 relative" />

        <div className="px-6 pb-6 relative flex flex-col items-center text-center -mt-16">
          <div className="w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
            <img
              src={professional.imageUrl}
              alt={professional.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="mt-4 space-y-1.5 max-w-xl">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              {professional.name}
            </h1>
            <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider">
              {professional.category}
            </p>

            <div className="flex justify-center items-center gap-1.5">
              <span className="text-amber-500 font-bold flex items-center gap-0.5">
                ★★★★★ <span className="text-slate-800 text-sm ml-1 font-bold">{professional.rating}</span>
              </span>
              <span className="text-slate-400 text-xs">({professional.ratingsCount} valoraciones)</span>
            </div>
          </div>

          <div className="flex gap-2.5 w-full max-w-md mt-6">
            <button
              onClick={() => {
                onSubmitRequest({
                  clientName: 'Cliente Demo',
                  category: professional.category,
                  title: `Consulta de Servicio - ${professional.category}`,
                  description: 'Hola Ramón, quería consultar disponibilidad para un mantenimiento general en mi hogar.',
                  budget: professional.priceEstimate,
                  address: 'Villa Cacique',
                  dateTime: 'Mañana - 10:00 hs',
                });
                alert('¡Consulta enviada! Puedes continuar chateando en la pestaña de mensajes.');
              }}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-3 rounded-2xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contactar</span>
            </button>
            <button
              onClick={() => setShowOrderModal(true)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-500/10 py-3 rounded-2xl transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Solicitar Trabajo</span>
            </button>
          </div>
        </div>
      </div>

      {/* TWO COLUMN CONTENT LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LEFT PROFILE DETAILS COLUMN (2/3 width) */}
        <div className="md:col-span-2 space-y-6">
          {/* PROFILE INFO CARD */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-50">
              <Shield className="w-5 h-5 text-sky-500" />
              <span>Información Profesional</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-400 block font-medium">Experiencia</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  {professional.experienceYears} Años de Trayectoria
                </span>
              </div>
              <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-400 block font-medium">Matrícula Profesional</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <Landmark className="w-4 h-4 text-slate-400" />
                  {professional.matricula}
                </span>
              </div>
              <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-400 block font-medium">Zonas de Trabajo</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {professional.zones}
                </span>
              </div>
              <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-400 block font-medium">Disponibilidad</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {professional.availability}
                </span>
              </div>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-3 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800">Descripción del Servicio</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {professional.description}
            </p>
          </div>

          {/* REVIEWS SECTION */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800">Opiniones de Clientes</h2>

            {/* List existing reviews */}
            <div className="space-y-4">
              {professional.reviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{rev.author}</h4>
                      <div className="text-xs text-amber-500 font-bold">
                        {'★'.repeat(rev.stars)}
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {rev.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>

            {/* Add new review form */}
            <form onSubmit={handleReviewSubmit} className="pt-4 border-t border-slate-100 space-y-4">
              <h3 className="text-sm font-bold text-slate-800">Dejar una Calificación</h3>

              {reviewSuccess && (
                <div className="bg-green-50 border border-green-100 text-green-700 p-3 rounded-xl text-xs font-semibold">
                  ✓ ¡Calificación publicada con éxito! Muchas gracias por tu opinión.
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-medium block">Tu Nombre</label>
                  <input
                    type="text"
                    required
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="Ej. Juan Gómez"
                    className="w-full text-xs bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3 py-2.5 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-medium block">Puntuación</label>
                  <select
                    value={newReviewStars}
                    onChange={(e) => setNewReviewStars(parseInt(e.target.value))}
                    className="w-full text-xs bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3 py-2.5 outline-none"
                  >
                    <option value={5}>★★★★★ (5 estrellas)</option>
                    <option value={4}>★★★★☆ (4 estrellas)</option>
                    <option value={3}>★★★☆☆ (3 estrellas)</option>
                    <option value={2}>★★☆☆☆ (2 estrellas)</option>
                    <option value={1}>★☆☆☆☆ (1 estrella)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium block">Comentario</label>
                <textarea
                  required
                  rows={2}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Escribe tu opinión sobre el servicio recibido..."
                  className="w-full text-xs bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3 py-2.5 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1 text-xs font-bold text-white bg-slate-800 hover:bg-slate-900 px-4 py-2.5 rounded-xl transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publicar Calificación</span>
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN (1/3 width) - PRICING CARD */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider block">
              Precio Orientativo
            </h2>
            <div className="space-y-1">
              <span className="text-3xl font-extrabold text-slate-800 block">
                Desde ${professional.priceEstimate.toLocaleString('es-AR')}
              </span>
              <span className="text-xs text-slate-400 block font-medium">
                Sujeto a modificaciones según presupuesto detallado.
              </span>
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Trabajos garantizados y con factura oficial.</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Calificado con reputación impecable.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REQUEST ORDER MODAL */}
      <AnimatePresence>
        {showOrderModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden relative"
            >
              {orderSuccess ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">¡Solicitud Enviada!</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Tu solicitud de servicio fue enviada con éxito. {professional.name} responderá a la brevedad.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="p-6 md:p-8 space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800">Solicitar Presupuesto</h2>
                    <button
                      type="button"
                      onClick={() => setShowOrderModal(false)}
                      className="text-slate-400 hover:text-slate-600 font-bold text-sm"
                    >
                      Cerrar
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-500 font-bold block">Título del Trabajo</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Ej. Reparar disyuntor roto, Pérdida de agua"
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3.5 py-3 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-500 font-bold block">Descripción Detallada</label>
                    <textarea
                      required
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe qué problema tienes, modelos, o cualquier detalle útil..."
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3.5 py-3 outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs text-slate-500 font-bold block">Presupuesto Estimado ($)</label>
                      <input
                        type="number"
                        required
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="Ej. 30000"
                        className="w-full text-sm bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3.5 py-3 outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-slate-500 font-bold block">Fecha y Hora Preferida</label>
                      <input
                        type="text"
                        required
                        value={dateTime}
                        onChange={(e) => setDateTime(e.target.value)}
                        placeholder="Ej. Mañana - 10:00 hs"
                        className="w-full text-sm bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3.5 py-3 outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-500 font-bold block">Dirección de Trabajo</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ej. Villa Cacique, Buenos Aires"
                      className="w-full text-sm bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3.5 py-3 outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 text-sm font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-500/15 py-3.5 rounded-2xl transition-all mt-4"
                  >
                    <span>Enviar Solicitud</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
