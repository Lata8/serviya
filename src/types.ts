/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'CLIENT' | 'WORKER' | 'NONE';

export type AppView =
  | 'SPLASH'
  | 'SELECTION'
  | 'CLIENT_HOME'
  | 'CLIENT_PROF_PROFILE'
  | 'CLIENT_MESSAGES'
  | 'CLIENT_REQUEST_TRACKING'
  | 'CLIENT_RANKING'
  | 'WORKER_REGISTRATION'
  | 'WORKER_REG_SUCCESS'
  | 'WORKER_DASHBOARD'
  | 'WORKER_REQUESTS'
  | 'WORKER_MESSAGES'
  | 'WORKER_CALENDAR'
  | 'WORKER_STATS'
  | 'WORKER_ACHIEVEMENTS'
  | 'WORKER_SETTINGS';

export interface Review {
  id: string;
  author: string;
  stars: number;
  comment: string;
  date: string;
}

export interface Professional {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  ratingsCount: number;
  experienceYears: number;
  matricula: string;
  zones: string;
  availability: string;
  priceEstimate: number;
  description: string;
  imageUrl: string;
  reviews: Review[];
  isFeatured?: boolean;
}

export interface WorkRequest {
  id: string;
  clientName: string;
  category: string;
  title: string;
  description: string;
  budget: number;
  address: string;
  dateTime: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
}

export interface Message {
  id: string;
  senderRole: 'CLIENT' | 'WORKER';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  icon: string;
  time: string;
  isRead: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  progress: number;
  totalTarget: number;
}
