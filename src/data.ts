/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Professional, WorkRequest, Message, Achievement, Notification } from './types';

export const SERVICE_CATEGORIES = [
  { id: 'electricista', name: 'Electricista', icon: '⚡', color: 'from-amber-400 to-yellow-500' },
  { id: 'plomero', name: 'Plomero', icon: '🚿', color: 'from-blue-400 to-sky-500' },
  { id: 'pintor', name: 'Pintor', icon: '🎨', color: 'from-rose-400 to-pink-500' },
  { id: 'aire', name: 'Aire Acondicionado', icon: '❄️', color: 'from-cyan-400 to-teal-500' },
  { id: 'carpintero', name: 'Carpintero', icon: '🪚', color: 'from-orange-400 to-amber-600' },
  { id: 'jardinero', name: 'Jardinero', icon: '🌳', color: 'from-emerald-400 to-green-600' },
];

export const INITIAL_PROFESSIONALS: Professional[] = [
  {
    id: 'ramon-perez',
    name: 'Ramón Pérez',
    email: 'ramonperez@gmail.com',
    phone: '2292 456789',
    address: 'Villa Cacique, Buenos Aires',
    category: 'Electricista',
    rating: 4.9,
    ratingsCount: 128,
    experienceYears: 8,
    matricula: 'MAT-45872',
    zones: 'Villa Cacique y alrededores',
    availability: 'Lunes a Sábados',
    priceEstimate: 25000,
    description: 'Electricista matriculado con 8 años de experiencia en instalaciones eléctricas domiciliarias, comerciales y mantenimiento general de tableros.',
    imageUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400', // premium worker placeholder (or we can use standard UI icons/placeholders since image generation is also available)
    isFeatured: true,
    reviews: [
      { id: 'r1', author: 'María López', stars: 5, comment: 'Excelente trabajo. Muy puntual y resolvió el problema rápidamente con el tablero de mi hogar.', date: '12/06/2026' },
      { id: 'r2', author: 'Carlos Gómez', stars: 5, comment: 'Muy profesional y ordenado. Instaló todos los apliques de luz perfectamente. Lo volvería a contratar.', date: '08/06/2026' },
      { id: 'r3', author: 'Pedro Martínez', stars: 5, comment: 'Realizó la instalación de la bomba perfectamente. Muy recomendable.', date: '05/06/2026' }
    ]
  },
  {
    id: 'carlos-gomez',
    name: 'Carlos Gómez',
    email: 'carlosgomez@gmail.com',
    phone: '2284 987654',
    address: 'Tres Arroyos, Buenos Aires',
    category: 'Plomero',
    rating: 5.0,
    ratingsCount: 94,
    experienceYears: 12,
    matricula: 'MAT-PL-3392',
    zones: 'Tres Arroyos y alrededores',
    availability: 'Lunes a Viernes',
    priceEstimate: 30000,
    description: 'Especialista en cañerías de alta presión, gas fusión, desagües pluviales y cloacales. Atención de urgencias las 24 hs.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    reviews: [
      { id: 'cr1', author: 'Lucía Ortiz', stars: 5, comment: 'Solucionó una pérdida enorme que otros plomeros no podían arreglar. Excelente!', date: '14/06/2026' }
    ]
  },
  {
    id: 'pedro-martinez',
    name: 'Pedro Martínez',
    email: 'pedromartinez@gmail.com',
    phone: '2284 321654',
    address: 'Tres Arroyos, Buenos Aires',
    category: 'Aire Acondicionado',
    rating: 4.8,
    ratingsCount: 82,
    experienceYears: 6,
    matricula: 'MAT-AA-1122',
    zones: 'Tres Arroyos, Villa Cacique',
    availability: 'Lunes a Sábados',
    priceEstimate: 40000,
    description: 'Instalación y mantenimiento oficial de aires acondicionados split y multisplit. Carga de gas ecológico y service oficial multimarca.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    reviews: [
      { id: 'pr1', author: 'Esteban Quito', stars: 5, comment: 'Excelente colocación y muy prolijo el cableado exterior. Dejó todo impecable.', date: '20/06/2026' }
    ]
  },
  {
    id: 'maria-fernandez',
    name: 'María Fernández',
    email: 'mariafernandez@gmail.com',
    phone: '2292 789123',
    address: 'Villa Cacique, Buenos Aires',
    category: 'Pintor',
    rating: 4.7,
    ratingsCount: 65,
    experienceYears: 10,
    matricula: 'MAT-PI-8822',
    zones: 'Villa Cacique, Tandil',
    availability: 'Lunes a Sábados',
    priceEstimate: 20000,
    description: 'Pintura de interiores, exteriores, colocación de empapelados y tratamientos antihumedad de paredes con la más alta prolijidad.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    reviews: [
      { id: 'mr1', author: 'Diana Soler', stars: 5, comment: 'Súper prolija, cuidó todos los muebles y pintó el living rapidísimo.', date: '15/06/2026' }
    ]
  },
  {
    id: 'juan-lopez',
    name: 'Juan López',
    email: 'juanlopez@gmail.com',
    phone: '2292 147258',
    address: 'Villa Cacique, Buenos Aires',
    category: 'Carpintero',
    rating: 4.7,
    ratingsCount: 45,
    experienceYears: 15,
    matricula: 'N/A',
    zones: 'Villa Cacique',
    availability: 'Lunes a Viernes',
    priceEstimate: 35000,
    description: 'Carpintería artesanal de madera, fabricación de amoblamientos de cocina a medida, restauración de aberturas de época.',
    imageUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400',
    reviews: [
      { id: 'jr1', author: 'Gaby Gómez', stars: 4, comment: 'Excelente mueble para la televisión, muy robusto. Demoró un par de días más pero valió la pena.', date: '11/06/2026' }
    ]
  }
];

export const INITIAL_REQUESTS: WorkRequest[] = [
  {
    id: 'req1',
    clientName: 'María López',
    category: 'Plomero',
    title: 'Reparación de cañería',
    description: 'Tengo una pérdida de agua debajo de la pileta de la cocina. Necesito una reparación urgente para evitar daños mayores en el bajo mesada.',
    budget: 30000,
    address: 'Villa Cacique',
    dateTime: 'Mañana - 10:00 hs',
    status: 'PENDING'
  },
  {
    id: 'req2',
    clientName: 'Carlos Gómez',
    category: 'Electricista',
    title: 'Instalación eléctrica',
    description: 'Instalar tomacorrientes nuevos en la cocina y revisar disyuntor principal que salta ocasionalmente.',
    budget: 45000,
    address: 'Tres Arroyos',
    dateTime: 'Hoy - 18:00 hs',
    status: 'PENDING'
  },
  {
    id: 'req3',
    clientName: 'Pedro Martínez',
    category: 'Aire Acondicionado',
    title: 'Instalación de aire acondicionado',
    description: 'Instalar split de 3500 frigorías en dormitorio principal. Incluye soporte de pared y manguera de desagüe.',
    budget: 85000,
    address: 'Tres Arroyos',
    dateTime: '15/06/2026',
    status: 'ACCEPTED'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', senderRole: 'CLIENT', senderName: 'María López', text: 'Hola Ramón, tengo una pérdida de agua debajo de la pileta.', timestamp: '09:15' },
  { id: 'm2', senderRole: 'WORKER', senderName: 'Ramón Pérez', text: 'Hola María. ¿Desde cuándo ocurre?', timestamp: '09:17' },
  { id: 'm3', senderRole: 'CLIENT', senderName: 'María López', text: 'Comenzó ayer y está empeorando.', timestamp: '09:18' },
  { id: 'm4', senderRole: 'WORKER', senderName: 'Ramón Pérez', text: 'Perfecto. Puedo acercarme mañana a las 10:00 hs.', timestamp: '09:20' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Nuevo mensaje', description: 'María López respondió tu consulta.', icon: '💬', time: 'Hace 5 min', isRead: false },
  { id: 'n2', title: 'Trabajo aceptado', description: 'Confirmaste una reparación de cañería.', icon: '✅', time: 'Hace 30 min', isRead: true },
  { id: 'n3', title: 'Pago recibido', description: 'Recibiste $30.000 por un trabajo completado.', icon: '💰', time: 'Hace 2 horas', isRead: true },
  { id: 'n4', title: 'Nueva calificación', description: 'Obtuviste 5 estrellas de un cliente.', icon: '⭐', time: 'Hace 1 día', isRead: true }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ach1', title: '100 Trabajos Completados', description: 'Realizaste más de 100 servicios exitosos.', icon: '🥇', isUnlocked: true, progress: 100, totalTarget: 100 },
  { id: 'ach2', title: 'Calificación Excelente', description: 'Mantener una reputación superior a 4.8.', icon: '⭐', isUnlocked: true, progress: 4.9, totalTarget: 4.8 },
  { id: 'ach3', title: 'Primeros $1.000.000 Ganados', description: 'Superaste el millón de pesos en ingresos.', icon: '💰', isUnlocked: true, progress: 1485000, totalTarget: 1000000 },
  { id: 'ach4', title: 'Camino a los 200', description: 'Completar 200 servicios en total.', icon: '🚀', isUnlocked: false, progress: 128, totalTarget: 200 }
];

export const MONTHLY_EARNINGS = [
  { month: 'Enero', amount: 95000 },
  { month: 'Febrero', amount: 120000 },
  { month: 'Marzo', amount: 185000 },
  { month: 'Abril', amount: 150000 },
  { month: 'Mayo', amount: 210000 }
];
