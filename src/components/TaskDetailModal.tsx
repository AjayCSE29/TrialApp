import React, { useState, useEffect } from 'react';
import { X, Clock, Calendar, Tag, Trash2, Check, Star } from 'lucide-react';
import { Task, Priority } from '../types';

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  isOpen,
  onClose,
  onUpdateTask,
  onDeleteTask,
}) => {
  if (!isOpen || !task) return null;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [time, setTime] = useState(task.time || '');
  const [date, setDate] = useState(task.date || 'today');
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [isFavorite, setIsFavorite] = useState(task.isFavorite || false);

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description || '');
    setTime(task.time || '');
    setDate(task.date || 'today');
    setPriority(task.priority);
    setIsFavorite(task.isFavorite || false);
  }, [task]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateTask({
      ...task,
      title: title.trim(),
      description: description.trim() || undefined,
      time: time.trim() || undefined,
      date,
      dateLabel: date === 'today' ? 'Today' : date === '2026-10-25' ? 'Tomorrow, Oct 25' : date,
      priority,
      isFavorite,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-[#F5F2ED] border border-[#DDD5C7] rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DDD5C7] bg-[#EBE5DC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const updated = !task.completed;
                onUpdateTask({ ...task, completed: updated });
              }}
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                task.completed ? 'bg-[#8C9A86] border-[#8C9A86]' : 'border-[#C8BFB2] hover:border-[#8C9A86]'
              }`}
            >
              {task.completed && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            </button>
            <span className="text-xs font-semibold text-[#7A726A]">
              {task.completed ? 'Completed Task' : 'Task Details'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-1.5 text-[#7A726A] hover:text-[#C68B77] rounded-lg transition-colors cursor-pointer"
              title="Favorite"
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-[#C68B77] text-[#C68B77]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                onDeleteTask(task.id);
                onClose();
              }}
              className="p-1.5 text-[#7A726A] hover:text-[#B85C4F] rounded-lg transition-colors cursor-pointer"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSave} className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#4A443F]">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-sm text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#4A443F]">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description..."
              className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86] resize-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#8C9A86]" />
                <span>Date</span>
              </label>
              <select
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
              >
                <option value="today">Today</option>
                <option value="2026-10-25">Tomorrow, Oct 25</option>
                <option value="2026-10-26">Thursday, Oct 26</option>
                <option value="2026-10-27">Friday, Oct 27</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F] flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#8C9A86]" />
                <span>Time Range</span>
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#4A443F]">Priority Level</label>
            <div className="grid grid-cols-3 gap-2">
              {(['high', 'med', 'low'] as Priority[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    priority === p
                      ? p === 'high'
                        ? 'bg-[#F7EBE8] border-2 border-[#C68B77] text-[#C68B77] shadow-xs'
                        : p === 'med'
                        ? 'bg-[#F6EFEA] border-2 border-[#B07B57] text-[#B07B57] shadow-xs'
                        : 'bg-[#EBF2EA] border-2 border-[#63795E] text-[#63795E] shadow-xs'
                      : 'bg-[#FCFAF7] border border-[#DDD5C7] text-[#7A726A] hover:text-[#2D2926]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#DDD5C7] mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-[#7A726A] hover:text-[#2D2926] hover:bg-[#EAE4DA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#8C9A86] hover:bg-[#788772] text-white px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
