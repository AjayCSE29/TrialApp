import React from 'react';
import { Star, Check, FileText, ChevronRight } from 'lucide-react';
import { Task, Note } from '../types';

interface FavoritesViewProps {
  tasks: Task[];
  notes: Note[];
  onToggleTask: (id: string) => void;
  onOpenTaskDetail: (task: Task) => void;
  onSelectNote: (id: string) => void;
  onSelectView: (view: any) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  tasks,
  notes,
  onToggleTask,
  onOpenTaskDetail,
  onSelectNote,
  onSelectView,
}) => {
  const favoriteTasks = tasks.filter((t) => t.isFavorite || t.priority === 'high');
  const favoriteNotes = notes.filter((n) => n.isFavorite || n.pinned);

  return (
    <div id="favorites-view" className="flex-1 flex flex-col h-full bg-[#F5F2ED] overflow-y-auto p-6 md:p-8">
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#2D2926] font-serif flex items-center gap-2.5">
            <Star className="w-7 h-7 text-[#C68B77] fill-[#C68B77]" />
            <span>Favorites & Pinned</span>
          </h1>
          <p className="text-sm text-[#7A726A] mt-1">
            Quick access to your most important tasks and starred notes
          </p>
        </div>

        {/* Starred Notes Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-[#2D2926] font-serif flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#8C9A86]" />
            <span>Starred Notes ({favoriteNotes.length})</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {favoriteNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                  onSelectNote(note.id);
                  onSelectView('notes');
                }}
                className="bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#8C9A86] rounded-2xl p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-xs"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#2D2926] group-hover:text-[#51604F] transition-colors">
                      {note.title}
                    </h3>
                    <Star className="w-3.5 h-3.5 fill-[#C68B77] text-[#C68B77]" />
                  </div>
                  <p className="text-xs text-[#7A726A] line-clamp-3 leading-relaxed">
                    {note.content.split('\n')[0]}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#A39C93] pt-2 border-t border-[#F0EBE3]">
                  <span>{note.updatedAt}</span>
                  <span className="text-[#8C9A86] font-medium flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Open note <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority / Starred Tasks Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-[#2D2926] font-serif">
            Priority Tasks ({favoriteTasks.length})
          </h2>

          <div className="flex flex-col gap-2">
            {favoriteTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onOpenTaskDetail(task)}
                className="bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D0C8BC] rounded-2xl p-4 transition-all flex items-center justify-between cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-3.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTask(task.id);
                    }}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                      task.completed
                        ? 'bg-[#8C9A86] border-[#8C9A86]'
                        : 'border-[#C8BFB2] hover:border-[#8C9A86]'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </button>

                  <div className="flex flex-col gap-0.5">
                    <span
                      className={`text-sm font-semibold ${
                        task.completed ? 'text-[#A39C93] line-through' : 'text-[#2D2926]'
                      }`}
                    >
                      {task.title}
                    </span>
                    <span className="text-xs text-[#7A726A]">{task.dateLabel || task.date} {task.time ? `• ${task.time}` : ''}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-[#C68B77] text-[#C68B77]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
