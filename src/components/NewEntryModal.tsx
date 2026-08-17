import React, { useState } from 'react';
import { X, CheckSquare, FileText, Calendar, Clock, Tag } from 'lucide-react';
import { Priority, Task, Note } from '../types';

interface NewEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Partial<Task>) => void;
  onCreateNote: (title: string, content: string, category: string) => void;
}

export const NewEntryModal: React.FC<NewEntryModalProps> = ({
  isOpen,
  onClose,
  onAddTask,
  onCreateNote,
}) => {
  const [entryType, setEntryType] = useState<'task' | 'note'>('task');

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskDate, setTaskDate] = useState('today');
  const [taskDateLabel, setTaskDateLabel] = useState('Today');
  const [taskTime, setTaskTime] = useState('10:00 AM');
  const [taskPriority, setTaskPriority] = useState<Priority>('med');
  const [taskTag, setTaskTag] = useState('Work');

  // Note form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState('General');

  if (!isOpen) return null;

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    onAddTask({
      title: taskTitle.trim(),
      description: taskDescription.trim() || undefined,
      date: taskDate,
      dateLabel: taskDateLabel,
      time: taskTime.trim() || 'Anytime',
      priority: taskPriority,
      tags: [taskTag],
      completed: false,
    });

    setTaskTitle('');
    setTaskDescription('');
    onClose();
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;

    onCreateNote(
      noteTitle.trim(),
      noteContent.trim() || 'Start drafting your ideas here...',
      noteCategory
    );

    setNoteTitle('');
    setNoteContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="new-entry-modal-dialog"
        className="w-full max-w-lg bg-[#F5F2ED] border border-[#DDD5C7] rounded-2xl shadow-xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#DDD5C7] flex items-center justify-between bg-[#EBE5DC]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setEntryType('task')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                entryType === 'task'
                  ? 'bg-[#8C9A86] text-white shadow-xs'
                  : 'text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9]'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>New Task</span>
            </button>
            <button
              onClick={() => setEntryType('note')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                entryType === 'note'
                  ? 'bg-[#8C9A86] text-white shadow-xs'
                  : 'text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>New Note</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#DFD7C9] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Task Form */}
        {entryType === 'task' ? (
          <form onSubmit={handleTaskSubmit} className="p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F]">Task Title</label>
              <input
                type="text"
                autoFocus
                required
                placeholder="What needs to get done?"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-sm text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F]">Description (Optional)</label>
              <textarea
                rows={2}
                placeholder="Add context, links, or notes..."
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86] resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#4A443F] flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#8C9A86]" />
                  <span>Scheduled Date</span>
                </label>
                <select
                  value={taskDate}
                  onChange={(e) => {
                    setTaskDate(e.target.value);
                    if (e.target.value === 'today') setTaskDateLabel('Today');
                    else if (e.target.value === '2026-10-25') setTaskDateLabel('Tomorrow, Oct 25');
                    else if (e.target.value === '2026-10-26') setTaskDateLabel('Thursday, Oct 26');
                    else setTaskDateLabel(e.target.value);
                  }}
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
                  <span>Time</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 14:00 - 15:30"
                  value={taskTime}
                  onChange={(e) => setTaskTime(e.target.value)}
                  className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#4A443F]">Priority</label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as Priority)}
                  className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
                >
                  <option value="high">High Priority</option>
                  <option value="med">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#4A443F] flex items-center gap-1">
                  <Tag className="w-3 h-3 text-[#8C9A86]" />
                  <span>Category Tag</span>
                </label>
                <select
                  value={taskTag}
                  onChange={(e) => setTaskTag(e.target.value)}
                  className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
                >
                  <option value="Work">Work</option>
                  <option value="Design">Design</option>
                  <option value="Personal">Personal</option>
                  <option value="Strategy">Strategy</option>
                  <option value="Engineering">Engineering</option>
                </select>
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
                Create Task
              </button>
            </div>
          </form>
        ) : (
          /* Note Form */
          <form onSubmit={handleNoteSubmit} className="p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F]">Note Title</label>
              <input
                type="text"
                autoFocus
                required
                placeholder="Give your note a title..."
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-sm text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F]">Category</label>
              <select
                value={noteCategory}
                onChange={(e) => setNoteCategory(e.target.value)}
                className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
              >
                <option value="General">General</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="Team">Team</option>
                <option value="Clients">Clients</option>
                <option value="Personal">Personal</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#4A443F]">Note Content</label>
              <textarea
                rows={5}
                placeholder="Write your note markdown or thoughts here..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3.5 py-2 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86] resize-none leading-relaxed"
              />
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
                Save Note
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
