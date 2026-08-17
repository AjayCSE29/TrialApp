export type Priority = 'high' | 'med' | 'low';

export type TaskTag = 'Work' | 'Design' | 'Personal' | 'Strategy' | 'Engineering' | string;

export interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  date: string; // e.g. '2026-10-24' or relative label 'today', 'tomorrow', etc.
  dateLabel?: string; // e.g. 'Today', 'Tomorrow, Oct 25', 'Thursday, Oct 26'
  time?: string; // e.g. '8:00 AM', '14:00 - 15:30', '09:00 AM - 10:30 AM', 'Anytime'
  priority: Priority;
  completed: boolean;
  isOverdue?: boolean;
  tags?: string[];
  collaborators?: Collaborator[];
  isFavorite?: boolean;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category?: string;
  updatedAt: string;
  isFavorite?: boolean;
  pinned?: boolean;
}

export type ViewType = 'today' | 'upcoming' | 'all-tasks' | 'notes' | 'favorites' | 'settings' | 'profile';
