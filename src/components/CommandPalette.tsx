import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  CheckCircle2,
  FileText,
  Calendar,
  Plus,
  Moon,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { Task, Note, ViewType } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  notes: Note[];
  onSelectView: (view: ViewType) => void;
  onSelectNote: (noteId: string) => void;
  onOpenTaskDetail: (task: Task) => void;
  onOpenNewEntry: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  tasks,
  notes,
  onSelectView,
  onSelectNote,
  onOpenTaskDetail,
  onOpenNewEntry,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.content.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  const quickNavs = [
    { label: 'Go to Today', view: 'today' as ViewType, icon: Calendar },
    { label: 'Go to Upcoming', view: 'upcoming' as ViewType, icon: Calendar },
    { label: 'Go to Notes', view: 'notes' as ViewType, icon: FileText },
    { label: 'Go to All Tasks', view: 'all-tasks' as ViewType, icon: CheckCircle2 },
    { label: 'Open Settings', view: 'settings' as ViewType, icon: SlidersHorizontal },
  ].filter((n) => n.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="command-palette-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#F5F2ED] border border-[#DDD5C7] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Search header */}
        <div className="p-4 border-b border-[#DDD5C7] flex items-center gap-3 bg-[#FCFAF7]">
          <Search className="w-5 h-5 text-[#8C9A86]" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search tasks & notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-[#2D2926] placeholder-[#A39C93] focus:outline-none"
          />
          <kbd className="hidden sm:inline-block text-[10px] bg-[#EBE5DC] text-[#7A726A] px-2 py-0.5 rounded border border-[#DDD5C7]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2 flex flex-col gap-3">
          {/* Quick Actions */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A726A] px-3 py-1 font-serif">
              Quick Actions
            </span>
            <button
              onClick={() => {
                onOpenNewEntry();
                onClose();
              }}
              className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#2D2926] hover:bg-[#EBE5DC] rounded-xl cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Plus className="w-4 h-4 text-[#8C9A86]" />
                <span>Create New Task / Note</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#A39C93]" />
            </button>
          </div>

          {/* Navigation */}
          {quickNavs.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A726A] px-3 py-1 font-serif">
                Navigation
              </span>
              {quickNavs.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.view}
                    onClick={() => {
                      onSelectView(item.view);
                      onClose();
                    }}
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#2D2926] hover:bg-[#EBE5DC] rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#7A726A]" />
                      <span>{item.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#A39C93]" />
                  </button>
                );
              })}
            </div>
          )}

          {/* Notes search */}
          {filteredNotes.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A726A] px-3 py-1 font-serif">
                Notes
              </span>
              {filteredNotes.map((note) => (
                <button
                  key={note.id}
                  onClick={() => {
                    onSelectNote(note.id);
                    onSelectView('notes');
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#2D2926] hover:bg-[#EBE5DC] rounded-xl cursor-pointer text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-[#8C9A86] flex-shrink-0" />
                    <span className="truncate">{note.title}</span>
                  </div>
                  <span className="text-[10px] text-[#A39C93] ml-2">{note.updatedAt}</span>
                </button>
              ))}
            </div>
          )}

          {/* Tasks search */}
          {filteredTasks.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A726A] px-3 py-1 font-serif">
                Tasks
              </span>
              {filteredTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => {
                    onOpenTaskDetail(task);
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#2D2926] hover:bg-[#EBE5DC] rounded-xl cursor-pointer text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#8C9A86] flex-shrink-0" />
                    <span className="truncate">{task.title}</span>
                  </div>
                  <span className="text-[10px] text-[#A39C93] ml-2">{task.dateLabel || task.date}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[#DDD5C7] bg-[#EBE5DC] flex items-center justify-between text-[11px] text-[#7A726A]">
          <div className="flex items-center gap-3">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
          </div>
          <span className="text-[#8C9A86] font-semibold">Rooted Engine</span>
        </div>
      </div>
    </div>
  );
};
