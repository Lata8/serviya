/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Phone, MapPin, Briefcase, Award, Calendar, DollarSign, FileText, Camera, Check } from 'lucide-react';
import { Professional } from '../types';

interface WorkerRegistrationProps {
  onRegisterComplete: (newWorker: Professional) => void;
}

export default function WorkerRegistration({ onRegisterComplete }: WorkerRegistrationProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 11;

  // Form states
  const [name, setName] = useState('Ramón Pérez');
  const [email, setEmail] = useState('ramonperez@gmail.com');
  const [phone, setPhone] = useState('2292 456789');
  const [address, setAddress] = useState('Villa Cacique, Buenos Aires');
  const [category, setCategory] = useState('Electricista Matriculado');
  const [experience, setExperience] = useState('8');
  const [matricula, setMatricula] = useState('Sí - MAT-45872');
  const [zones, setZones] = useState('Villa Cacique y alrededores');
  const [availability, setAvailability] = useState('Lunes a Sábados');
  const [price, setPrice] = useState('25000');
  const [description, setDescription] = useState(
    'Electricista matriculado con 8 años de experiencia en instalaciones eléctricas domiciliarias, comerciales y mantenimiento general.'
  );
  const [photoUrl, setPhotoUrl] = useState(
    'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400'
  );

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Completed, call handler
      const registrationData: Professional = {
        id: `worker-${Date.now()}`,
        name,
        email,
        phone,
        address,
        category: category.split(' ')[0], // Base category name
        rating: 4.9, // initial ratings
        ratingsCount: 1,
        experienceYears: parseInt(experience) || 5,
        matricula,
        zones,
        availability,
        priceEstimate: parseFloat(price) || 20000,
        description,
        imageUrl: photoUrl,
        reviews: [
          {
            id: 'rev-init',
            author: 'Sistema',
            stars: 5,
            comment: 'Perfil profesional verificado correctamente por ServiYa.',
            date: '25/06/2026',
          },
        ],
      };
      onRegisterComplete(registrationData);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progressPercent = (step / totalSteps) * 100;

  // Render input step content
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <User className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu nombre completo?</span>
            </h2>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. Ramón Pérez"
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Mail className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu correo electrónico?</span>
            </h2>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. ramonperez@gmail.com"
            />
          </div>
        );
      case 3:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Phone className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu teléfono?</span>
            </h2>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. 2292 456789"
            />
          </div>
        );
      case 4:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <MapPin className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu dirección o localidad?</span>
            </h2>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. Villa Cacique, Buenos Aires"
            />
          </div>
        );
      case 5:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Briefcase className="w-5 h-5 text-sky-500" />
              <span>¿Qué oficio ofrecés?</span>
            </h2>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
            >
              <option value="Electricista Matriculado">⚡ Electricista</option>
              <option value="Plomero Profesional">🚿 Plomero</option>
              <option value="Pintor">🎨 Pintor</option>
              <option value="Aire Acondicionado">❄️ Aire Acondicionado</option>
              <option value="Carpintero">🪚 Carpintero</option>
              <option value="Jardinero">🌳 Jardinero</option>
            </select>
          </div>
        );
      case 6:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-sky-500" />
              <span>¿Cuántos años de experiencia tenés?</span>
            </h2>
            <input
              type="number"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. 8"
            />
          </div>
        );
      case 7:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-sky-500" />
              <span>¿Tenés matrícula profesional?</span>
            </h2>
            <input
              type="text"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. Sí - MAT-45872"
            />
          </div>
        );
      case 8:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <MapPin className="w-5 h-5 text-sky-500" />
              <span>¿En qué zonas trabajás?</span>
            </h2>
            <input
              type="text"
              value={zones}
              onChange={(e) => setZones(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. Villa Cacique y alrededores"
            />
          </div>
        );
      case 9:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu disponibilidad de horarios?</span>
            </h2>
            <input
              type="text"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. Lunes a Sábados (8:00 hs - 18:00 hs)"
            />
          </div>
        );
      case 10:
        return (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              <DollarSign className="w-5 h-5 text-sky-500" />
              <span>¿Cuál es tu precio orientativo de servicio? ($)</span>
            </h2>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-slate-800 font-medium outline-none transition-all"
              placeholder="Ej. 25000"
            />
          </div>
        );
      case 11:
        return (
          <div className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-sky-500" />
                <span>Descripción profesional</span>
              </h2>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-xs text-slate-800 outline-none transition-all resize-none"
                placeholder="Cuéntanos sobre tu especialidad, experiencia..."
              />
            </div>

            <div className="space-y-2 pt-2">
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
                <Camera className="w-5 h-5 text-sky-500" />
                <span>Subí tu foto de perfil</span>
              </h2>
              <p className="text-xs text-slate-400">
                Agrega una foto o utiliza una demo precargada para generar máxima confianza.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-2 border-slate-200 overflow-hidden shrink-0 bg-slate-100">
                  <img
                    src={photoUrl}
                    alt="Previsualización"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <input
                    type="text"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-xl px-3 py-2 text-xs text-slate-600 outline-none transition-all"
                    placeholder="URL de foto o ruta"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoUrl(
                          'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400'
                        )
                      }
                      className="text-[10px] font-bold text-sky-600 hover:bg-sky-50 px-2 py-1 rounded"
                    >
                      Demo Ramón
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoUrl(
                          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
                        )
                      }
                      className="text-[10px] font-bold text-sky-600 hover:bg-sky-50 px-2 py-1 rounded"
                    >
                      Demo María
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 pb-24 md:pb-6">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xl shadow-slate-100/40 flex flex-col min-h-[480px]">
        {/* LOGO */}
        <div className="text-center mb-5">
          <span className="text-4xl filter drop-shadow">👷</span>
        </div>

        {/* PROGRESS BAR */}
        <div className="space-y-2 mb-6">
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <motion.div
              className="bg-sky-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="flex justify-between items-center text-xs text-slate-400 font-bold">
            <span>Paso {step} de {totalSteps}</span>
            <span className="text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Check className="w-3 h-3" /> Listo para completar
            </span>
          </div>
        </div>

        {/* STEP CONTENT WITH TRANSITIONS */}
        <div className="flex-1 flex flex-col justify-center py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="flex gap-3 pt-6 border-t border-slate-50 mt-6 shrink-0">
          {step > 1 && (
            <button
              onClick={handlePrev}
              className="px-4 py-3.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-bold rounded-2xl transition-colors"
            >
              Anterior
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm py-3.5 rounded-2xl transition-all shadow-md shadow-sky-500/10"
          >
            {step === totalSteps ? '🚀 Finalizar Registro' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  );
}
