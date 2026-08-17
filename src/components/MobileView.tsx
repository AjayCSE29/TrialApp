import React, { useState } from 'react';
import {
  Calendar,
  CalendarDays,
  FileText,
  User,
  Search,
  Bell,
  Plus,
  Check,
  Clock,
  Tag,
  Star,
  MoreVertical,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, Note, ViewType, Priority } from '../types';
import { FocusLogo } from './FocusLogo';

interface MobileViewProps {
  tasks: Task[];
  notes: Note[];
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
  onToggleTask: (taskId: string) => void;
  onOpenNewEntry: () => void;
  onOpenTaskDetail: (task: Task) => void;
  onSelectNote: (noteId: string) => void;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
}

export const MobileView: React.FC<MobileViewProps> = ({
  tasks,
  notes,
  currentView,
  onSelectView,
  onToggleTask,
  onOpenNewEntry,
  onOpenTaskDetail,
  onSelectNote,
  onOpenCommandPalette,
  onOpenSettings,
}) => {
  const [mobileTab, setMobileTab] = useState<'today' | 'upcoming' | 'notes' | 'profile'>('today');

  const todayTasks = tasks.filter((t) => t.date === 'today' || t.dateLabel === 'Today');
  const completedToday = todayTasks.filter((t) => t.completed).length;
  const totalToday = todayTasks.length;
  const progressPercent = totalToday > 0 ? (completedToday / totalToday) * 100 : 0;

  const handleCheckboxClick = (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    const willBeCompleted = !task.completed;
    onToggleTask(task.id);

    if (willBeCompleted && completedToday + 1 >= totalToday && totalToday > 0) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#8B5CF6', '#EC4899', '#3B82F6'],
        });
      } catch {
        // Safe fallback
      }
    }
  };

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F7EBE8] text-[#C68B77] border border-[#E9C7BE] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C68B77]"></span>
            HIGH
          </span>
        );
      case 'med':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F6EFEA] text-[#B07B57] border border-[#E0CFBF] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B07B57]"></span>
            MED
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF2EA] text-[#63795E] border border-[#C8D9C5] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#63795E]"></span>
            LOW
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-md mx-auto h-screen flex flex-col bg-[#F5F2ED] text-[#2D2926] relative overflow-hidden shadow-2xl border-x border-[#DDD5C7]">
      {/* Top Mobile Bar */}
      <header className="px-5 pt-5 pb-3 flex items-center justify-between bg-[#F5F2ED]/90 backdrop-blur-md z-10 border-b border-[#EAE4DA]">
        <div className="flex items-center gap-3">
          <FocusLogo size="sm" showText={false} />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#2D2926] font-serif leading-tight">Today</h1>
            <p className="text-[10px] font-bold tracking-wider text-[#7A726A] uppercase">
              OCT 24, THURSDAY
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="p-2 text-[#7A726A] hover:text-[#2D2926] rounded-full transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-[#7A726A] hover:text-[#2D2926] rounded-full relative transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="w-2 h-2 rounded-full bg-[#C68B77] absolute top-1.5 right-1.5"></span>
          </button>
        </div>
      </header>

      {/* Main Tab Content */}
      <div className="flex-1 overflow-y-auto px-4 py-2 pb-24 flex flex-col gap-4">
        {mobileTab === 'today' && (
          <>
            {/* Daily Progress Card */}
            <div className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-2xl p-4 flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-[#2D2926] font-serif">Daily Progress</span>
                <span className="text-xs font-bold text-[#7A726A] tracking-wider">
                  {completedToday} / {totalToday} TASKS
                </span>
              </div>
              {/* Progress bar */}
              <div className="w-full h-2 bg-[#EBE5DC] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8C9A86] transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Task list */}
            <div className="flex flex-col gap-3">
              {todayTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onOpenTaskDetail(task)}
                  className={`bg-[#FCFAF7] hover:bg-[#FFFFFF] border rounded-2xl p-4 transition-all cursor-pointer flex flex-col gap-2.5 shadow-xs ${
                    task.completed
                      ? 'border-[#EAE4DA] opacity-60'
                      : 'border-[#DDD5C7]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => handleCheckboxClick(task, e)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors flex-shrink-0 mt-0.5 cursor-pointer ${
                          task.completed
                            ? 'bg-[#8C9A86] border-[#8C9A86]'
                            : 'border-[#C8BFB2] hover:border-[#8C9A86]'
                        }`}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                      </button>

                      <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <span
                          className={`text-sm font-semibold tracking-tight leading-snug ${
                            task.completed ? 'text-[#A39C93] line-through' : 'text-[#2D2926]'
                          }`}
                        >
                          {task.title}
                        </span>

                        {task.description && !task.completed && (
                          <p className="text-xs text-[#7A726A] leading-relaxed line-clamp-2">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      {getPriorityBadge(task.priority)}
                    </div>
                  </div>

                  {/* Bottom details row */}
                  <div className="flex items-center justify-between text-xs text-[#7A726A] pt-1 pl-8">
                    <div className="flex items-center gap-3">
                      {task.time && (
                        <span className="flex items-center gap-1 text-[11px] text-[#7A726A]">
                          <Clock className="w-3 h-3 text-[#8C9A86]" />
                          {task.time}
                        </span>
                      )}

                      {task.tags && task.tags.length > 0 && (
                        <span className="flex items-center gap-1 text-[11px] text-[#7A726A]">
                          <Tag className="w-3 h-3 text-[#8C9A86]" />
                          {task.tags[0]}
                        </span>
                      )}
                    </div>

                    {task.collaborators && task.collaborators.length > 0 && (
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {task.collaborators.map((c) => (
                          <img
                            key={c.id}
                            src={c.avatar}
                            alt={c.name}
                            className="inline-block w-4 h-4 rounded-full ring-1 ring-[#FCFAF7]"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {mobileTab === 'upcoming' && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#2D2926] font-serif">Upcoming Timeline</h2>
            <div className="flex flex-col gap-3">
              {tasks.filter((t) => t.date !== 'today').map((task) => (
                <div
                  key={task.id}
                  onClick={() => onOpenTaskDetail(task)}
                  className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-3.5 flex flex-col gap-1.5 cursor-pointer shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#8C9A86]">{task.dateLabel || task.date}</span>
                    {getPriorityBadge(task.priority)}
                  </div>
                  <h3 className="text-sm font-semibold text-[#2D2926]">{task.title}</h3>
                  {task.time && <span className="text-xs text-[#7A726A]">{task.time}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {mobileTab === 'notes' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#2D2926] font-serif">Quick Notes</h2>
              <span className="text-xs text-[#7A726A]">{notes.length} notes</span>
            </div>
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                  onSelectNote(note.id);
                  onSelectView('notes');
                }}
                className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl p-3.5 flex flex-col gap-1 cursor-pointer shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#2D2926]">{note.title}</h3>
                  <span className="text-[10px] text-[#A39C93]">{note.updatedAt}</span>
                </div>
                <p className="text-xs text-[#7A726A] line-clamp-2">
                  {note.content.split('\n')[0]}
                </p>
              </div>
            ))}
          </div>
        )}

        {mobileTab === 'profile' && (
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-center gap-4 bg-[#FCFAF7] border border-[#DDD5C7] rounded-2xl p-4 shadow-xs">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                alt="Profile"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-[#8C9A86]"
              />
              <div className="flex flex-col">
                <h3 className="text-base font-bold text-[#2D2926] font-serif">Alex Morgan</h3>
                <span className="text-xs text-[#8C9A86] font-medium">Senior Product Strategist</span>
                <span className="text-[11px] text-[#7A726A]">alex.morgan@rooted.internal</span>
              </div>
            </div>

            <button
              onClick={onOpenSettings}
              className="w-full bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#DDD5C7] text-[#2D2926] text-sm font-medium py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              Open Settings & Preferences
            </button>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        id="mobile-fab-button"
        onClick={onOpenNewEntry}
        className="absolute bottom-20 right-5 w-14 h-14 bg-[#8C9A86] hover:bg-[#788772] active:scale-95 text-white rounded-full flex items-center justify-center shadow-lg shadow-[#8C9A86]/40 z-20 cursor-pointer transition-all"
        title="Add New Entry"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* Bottom Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 h-16 bg-[#EBE5DC]/95 backdrop-blur-md border-t border-[#DDD5C7] flex items-center justify-around px-2 z-10">
        <button
          onClick={() => setMobileTab('today')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            mobileTab === 'today' ? 'text-[#51604F] font-bold' : 'text-[#7A726A] hover:text-[#2D2926]'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px]">Today</span>
        </button>

        <button
          onClick={() => setMobileTab('upcoming')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            mobileTab === 'upcoming' ? 'text-[#51604F] font-bold' : 'text-[#7A726A] hover:text-[#2D2926]'
          }`}
        >
          <CalendarDays className="w-5 h-5" />
          <span className="text-[10px]">Upcoming</span>
        </button>

        <button
          onClick={() => setMobileTab('notes')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            mobileTab === 'notes' ? 'text-[#51604F] font-bold' : 'text-[#7A726A] hover:text-[#2D2926]'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-[10px]">Notes</span>
        </button>

        <button
          onClick={() => setMobileTab('profile')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            mobileTab === 'profile' ? 'text-[#51604F] font-bold' : 'text-[#7A726A] hover:text-[#2D2926]'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </button>
      </nav>
    </div>
  );
};
