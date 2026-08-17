import React, { useState } from 'react';
import { Search, Bell, Check, Inbox, Plus, Clock } from 'lucide-react';
import { Task, Priority } from '../types';

interface UpcomingViewProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Partial<Task>) => void;
  onOpenTaskDetail: (task: Task) => void;
  onOpenCommandPalette: () => void;
}

export const UpcomingView: React.FC<UpcomingViewProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
  onOpenTaskDetail,
  onOpenCommandPalette,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addingForDay, setAddingForDay] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('10:00 AM');
  const [newPriority, setNewPriority] = useState<Priority>('med');

  // Days grouping definition
  const upcomingGroups = [
    {
      key: '2026-10-25',
      label: 'Tomorrow, Oct 25',
      dotColor: 'bg-[#8C9A86]',
    },
    {
      key: '2026-10-26',
      label: 'Thursday, Oct 26',
      dotColor: 'bg-[#A39C93]',
    },
    {
      key: '2026-10-27',
      label: 'Friday, Oct 27',
      dotColor: 'border-2 border-[#A39C93]',
    },
  ];

  const handleQuickAdd = (dateKey: string, dateLabel: string) => {
    if (!newTitle.trim()) return;
    onAddTask({
      title: newTitle.trim(),
      date: dateKey,
      dateLabel,
      time: newTime,
      priority: newPriority,
      completed: false,
      tags: ['Work'],
    });
    setNewTitle('');
    setAddingForDay(null);
  };

  const getPriorityStyle = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return {
          border: 'border-l-4 border-[#C68B77]',
          badge: (
            <span className="text-[11px] font-bold text-[#B85C4F] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B85C4F]" />
              HIGH
            </span>
          ),
        };
      case 'med':
        return {
          border: 'border-l-4 border-[#B88B4A]',
          badge: (
            <span className="text-[11px] font-bold text-[#A67838] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A67838]" />
              MED
            </span>
          ),
        };
      case 'low':
        return {
          border: 'border-l-4 border-[#8C9A86]',
          badge: (
            <span className="text-[11px] font-bold text-[#557750] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#557750]" />
              LOW
            </span>
          ),
        };
    }
  };

  return (
    <div id="upcoming-view" className="flex-1 flex flex-col h-full bg-[#F5F2ED] overflow-y-auto">
      <div className="p-6 md:p-8 flex flex-col gap-8 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#2D2926] font-serif">Upcoming</h1>

          <div className="flex items-center gap-3">
            {/* Search Input Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#7A726A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="upcoming-search-input"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 md:w-64 bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86] transition-colors"
              />
            </div>

            <button
              id="btn-upcoming-bell"
              className="relative p-2 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-xl transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
            </button>

            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#DDD5C7] ring-2 ring-[#8C9A86]/25">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="User Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Timeline Day Groups */}
        <div className="flex flex-col gap-8">
          {upcomingGroups.map((group) => {
            const groupTasks = tasks.filter(
              (t) =>
                (t.date === group.key || t.dateLabel?.includes(group.label.split(',')[0])) &&
                (t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase())))
            );

            return (
              <div key={group.key} className="flex flex-col gap-3.5">
                {/* Date Header with dot */}
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${group.dotColor}`}
                  />
                  <h2 className="text-xl font-bold tracking-tight text-[#2D2926] font-serif">
                    {group.label}
                  </h2>
                </div>

                {/* Day Tasks or Empty State */}
                <div className="flex flex-col gap-2.5 pl-5">
                  {groupTasks.length > 0 ? (
                    groupTasks.map((task) => {
                      const style = getPriorityStyle(task.priority);

                      return (
                        <div
                          key={task.id}
                          id={`upcoming-task-${task.id}`}
                          onClick={() => onOpenTaskDetail(task)}
                          className={`group bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D0C8BC] rounded-xl p-4 transition-all cursor-pointer flex items-start justify-between gap-4 shadow-xs ${style.border}`}
                        >
                          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                            {/* Meta row: Priority & Time */}
                            <div className="flex items-center gap-3">
                              {style.badge}
                              {task.time && (
                                <span className="text-xs text-[#7A726A] font-medium flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-[#A39C93]" />
                                  {task.time}
                                </span>
                              )}
                            </div>

                            {/* Title */}
                            <h3 className="text-sm font-semibold text-[#2D2926] group-hover:text-[#51604F] transition-colors">
                              {task.title}
                            </h3>

                            {/* Description */}
                            {task.description && (
                              <p className="text-xs text-[#7A726A] leading-relaxed font-normal">
                                {task.description}
                              </p>
                            )}

                            {/* Collaborator avatars if any */}
                            {task.collaborators && task.collaborators.length > 0 && (
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex -space-x-1.5 overflow-hidden">
                                  {task.collaborators.map((c) => (
                                    <img
                                      key={c.id}
                                      src={c.avatar}
                                      alt={c.name}
                                      title={c.name}
                                      className="inline-block w-4 h-4 rounded-full ring-1 ring-[#FCFAF7]"
                                    />
                                  ))}
                                </div>
                                {task.collaborators.length > 2 && (
                                  <span className="text-[10px] text-[#7A726A] font-medium">
                                    +{task.collaborators.length - 2}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Checkbox on the right */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleTask(task.id);
                            }}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer mt-1 ${
                              task.completed
                                ? 'bg-[#8C9A86] border-[#8C9A86]'
                                : 'border-[#B8B0A4] hover:border-[#8C9A86] bg-white'
                            }`}
                          >
                            {task.completed && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    /* Empty state card */
                    <div className="bg-[#FCFAF7] border border-[#E3DDD2] rounded-xl p-8 text-center flex flex-col items-center justify-center gap-2">
                      <Inbox className="w-7 h-7 text-[#A39C93]" />
                      <p className="text-xs text-[#7A726A]">No tasks scheduled for this day.</p>
                      {addingForDay === group.key ? (
                        <div className="w-full max-w-sm flex flex-col gap-2 mt-2">
                          <input
                            type="text"
                            placeholder="Task title..."
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="w-full bg-[#F3EFE9] border border-[#DDD5C7] rounded-lg px-3 py-1.5 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setAddingForDay(null)}
                              className="text-xs text-[#7A726A] px-2 py-1"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleQuickAdd(group.key, group.label)}
                              className="text-xs bg-[#8C9A86] text-white px-3 py-1 rounded-lg"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          id={`btn-add-task-${group.key}`}
                          onClick={() => setAddingForDay(group.key)}
                          className="text-xs text-[#8C9A86] hover:text-[#51604F] font-medium flex items-center gap-1 mt-1 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add Task</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
