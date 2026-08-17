import React, { useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Plus,
  Search,
  Bell,
  Check,
  Tag,
  Trash2,
  Filter,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, Priority } from '../types';

interface TodayViewProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (task: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onOpenTaskDetail: (task: Task) => void;
  onOpenCommandPalette: () => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onOpenTaskDetail,
  onOpenCommandPalette,
}) => {
  const [quickTitle, setQuickTitle] = useState('');
  const [quickPriority, setQuickPriority] = useState<Priority>('med');
  const [quickTime, setQuickTime] = useState('');
  const [quickTag, setQuickTag] = useState('Work');
  const [isInputExpanded, setIsInputExpanded] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Filter tasks for Today
  const todayTasks = tasks.filter((t) => {
    const isToday = t.date === 'today' || t.dateLabel === 'Today';
    const matchesSearch =
      t.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchFilter.toLowerCase()));
    const matchesTag = selectedTag === 'All' || (t.tags && t.tags.includes(selectedTag));
    return isToday && matchesSearch && matchesTag;
  });

  const overdueTasks = todayTasks.filter((t) => t.isOverdue && !t.completed);
  const pendingTasks = todayTasks.filter((t) => !t.isOverdue && !t.completed);
  const completedTasks = todayTasks.filter((t) => t.completed);

  const totalToday = todayTasks.length;
  const completedCount = completedTasks.length;
  const progressPercent = totalToday > 0 ? Math.round((completedCount / totalToday) * 100) : 0;

  const handleCheckboxClick = (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    const willBeCompleted = !task.completed;
    onToggleTask(task.id);

    if (willBeCompleted && completedCount + 1 >= totalToday && totalToday > 0) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981'],
        });
      } catch {
        // Safe fallback
      }
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;

    onAddTask({
      title: quickTitle.trim(),
      date: 'today',
      dateLabel: 'Today',
      time: quickTime.trim() || 'Anytime',
      priority: quickPriority,
      tags: [quickTag],
      completed: false,
    });

    setQuickTitle('');
    setQuickTime('');
    setIsInputExpanded(false);
  };

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FBF0EE] text-[#B85C4F] border border-[#F3D5CE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B85C4F]"></span>
            High
          </span>
        );
      case 'med':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FAF4EB] text-[#A67838] border border-[#EEDCBE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A67838]"></span>
            Medium
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0F5EF] text-[#557750] border border-[#D5E3D3]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#557750]"></span>
            Low
          </span>
        );
    }
  };

  // Collect available tags
  const allTags = ['All', ...Array.from(new Set(tasks.flatMap((t) => t.tags || [])))];

  return (
    <div id="today-view" className="flex-1 flex flex-col justify-between h-full bg-[#F5F2ED] overflow-y-auto">
      <div className="p-6 md:p-8 flex flex-col gap-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#2D2926] font-serif">Today</h1>
            <p className="text-sm font-medium text-[#7A726A] mt-0.5">Tuesday, Oct 24</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-today-search"
              onClick={onOpenCommandPalette}
              className="p-2 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-xl transition-colors cursor-pointer"
              title="Search (Cmd+K)"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              id="btn-today-notifications"
              className="relative p-2 text-[#7A726A] hover:text-[#2D2926] hover:bg-[#EAE4DA] rounded-xl transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#C68B77] absolute top-1.5 right-1.5"></span>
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

        {/* Tag filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <Filter className="w-3.5 h-3.5 text-[#8F8880] mr-1 flex-shrink-0" />
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedTag === tag
                  ? 'bg-[#8C9A86] text-white shadow-xs'
                  : 'bg-[#EAE4DA] text-[#6B635B] hover:text-[#2D2926] hover:bg-[#DFD7C9]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Quick Add Task Input Card */}
        <div className="bg-[#FCFAF7] border border-[#E3DDD2] focus-within:border-[#8C9A86] rounded-2xl p-3.5 transition-all shadow-xs">
          {!isInputExpanded ? (
            <div
              id="quick-add-task-trigger"
              onClick={() => setIsInputExpanded(true)}
              className="flex items-center gap-3 text-[#7A726A] hover:text-[#2D2926] cursor-pointer py-1 px-1"
            >
              <Plus className="w-4 h-4 text-[#8C9A86]" />
              <span className="text-sm font-normal">Add a task to Today...</span>
            </div>
          ) : (
            <form onSubmit={handleCreateTask} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Plus className="w-4 h-4 text-[#8C9A86] flex-shrink-0" />
                <input
                  id="input-task-title"
                  type="text"
                  autoFocus
                  placeholder="Task title..."
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#2D2926] placeholder-[#A39C93] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EAE4DA]">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Time (e.g. 10:00 AM)"
                    value={quickTime}
                    onChange={(e) => setQuickTime(e.target.value)}
                    className="bg-[#F3EFE9] border border-[#DDD5C7] rounded-lg px-2.5 py-1 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
                  />

                  {/* Priority selector */}
                  <select
                    value={quickPriority}
                    onChange={(e) => setQuickPriority(e.target.value as Priority)}
                    className="bg-[#F3EFE9] border border-[#DDD5C7] rounded-lg px-2 py-1 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
                  >
                    <option value="high">High Priority</option>
                    <option value="med">Medium Priority</option>
                    <option value="low">Low Priority</option>
                  </select>

                  {/* Tag selector */}
                  <select
                    value={quickTag}
                    onChange={(e) => setQuickTag(e.target.value)}
                    className="bg-[#F3EFE9] border border-[#DDD5C7] rounded-lg px-2 py-1 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
                  >
                    <option value="Work">Work</option>
                    <option value="Design">Design</option>
                    <option value="Personal">Personal</option>
                    <option value="Strategy">Strategy</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsInputExpanded(false)}
                    className="text-xs text-[#7A726A] hover:text-[#2D2926] px-3 py-1 rounded-lg hover:bg-[#EAE4DA]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-xs bg-[#8C9A86] hover:bg-[#788772] text-white px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer"
                  >
                    Add Task
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Overdue Section */}
        {overdueTasks.length > 0 && (
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B85C4F] tracking-wide uppercase px-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Overdue</span>
            </div>

            <div className="flex flex-col gap-2">
              {overdueTasks.map((task) => (
                <div
                  key={task.id}
                  id={`task-overdue-${task.id}`}
                  onClick={() => onOpenTaskDetail(task)}
                  className="group bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#F3D5CE] hover:border-[#E8B7AD] rounded-2xl p-4 transition-all flex items-center justify-between cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={(e) => handleCheckboxClick(task, e)}
                      className="w-5 h-5 rounded-md border border-[#B8B0A4] hover:border-[#8C9A86] flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer bg-white"
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 text-[#8C9A86] stroke-[3]" />}
                    </button>

                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-[#2D2926] group-hover:text-[#8C9A86] transition-colors">
                        {task.title}
                      </span>
                      {task.time && (
                        <div className="flex items-center gap-1.5 text-xs text-[#7A726A]">
                          <Clock className="w-3 h-3 text-[#A39C93]" />
                          <span>{task.time}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {getPriorityBadge(task.priority)}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTask(task.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-[#A39C93] hover:text-[#B85C4F] p-1 rounded-lg transition-all cursor-pointer"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Today Section */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#7A726A] tracking-wide uppercase px-1">
            <span>Today</span>
            <span>{pendingTasks.length} pending</span>
          </div>

          <div className="flex flex-col gap-2">
            {pendingTasks.length === 0 && overdueTasks.length === 0 ? (
              <div className="bg-[#FCFAF7] border border-[#E3DDD2] rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-2">
                <Check className="w-8 h-8 text-[#8C9A86]" />
                <span className="text-sm font-semibold text-[#2D2926]">All caught up for today!</span>
                <span className="text-xs text-[#7A726A]">Add more tasks above or relax and recharge.</span>
              </div>
            ) : (
              pendingTasks.map((task) => (
                <div
                  key={task.id}
                  id={`task-pending-${task.id}`}
                  onClick={() => onOpenTaskDetail(task)}
                  className="group bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D0C8BC] rounded-2xl p-4 transition-all flex items-center justify-between cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={(e) => handleCheckboxClick(task, e)}
                      className="w-5 h-5 rounded-md border border-[#B8B0A4] hover:border-[#8C9A86] flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer bg-white"
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 text-[#8C9A86] stroke-[3]" />}
                    </button>

                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                      <span className="text-sm font-medium text-[#2D2926] group-hover:text-[#51604F] transition-colors truncate">
                        {task.title}
                      </span>

                      {task.description && (
                        <p className="text-xs text-[#7A726A] line-clamp-1">
                          {task.description}
                        </p>
                      )}

                      <div className="flex items-center gap-3 text-xs text-[#7A726A] mt-0.5">
                        {task.time && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#A39C93]" />
                            {task.time}
                          </span>
                        )}

                        {task.tags && task.tags.length > 0 && (
                          <span className="flex items-center gap-1 text-[#7A726A]">
                            <Tag className="w-3 h-3 text-[#A39C93]" />
                            {task.tags.join(', ')}
                          </span>
                        )}

                        {task.collaborators && task.collaborators.length > 0 && (
                          <div className="flex -space-x-1.5 overflow-hidden ml-1">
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
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                    {getPriorityBadge(task.priority)}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTask(task.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-[#A39C93] hover:text-[#B85C4F] p-1 rounded-lg transition-all cursor-pointer"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Completed Section */}
        {completedTasks.length > 0 && (
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#8F8880] tracking-wide uppercase px-1">
              <span>Completed ({completedTasks.length})</span>
            </div>

            <div className="flex flex-col gap-2">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  id={`task-completed-${task.id}`}
                  onClick={() => onOpenTaskDetail(task)}
                  className="group bg-[#EFECE5]/70 border border-[#E2DDD3] rounded-2xl p-4 transition-all flex items-center justify-between cursor-pointer opacity-75 hover:opacity-100"
                >
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={(e) => handleCheckboxClick(task, e)}
                      className="w-5 h-5 rounded-md bg-[#8C9A86] border border-[#8C9A86] flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    </button>

                    <span className="text-sm font-medium text-[#8F8880] line-through">
                      {task.title}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTask(task.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-[#A39C93] hover:text-[#B85C4F] p-1 rounded-lg transition-all cursor-pointer"
                    title="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sleek Progress Footer */}
      <div className="border-t border-[#DDD5C7] bg-[#EBE5DC] px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[#6B635B]">Progress</span>
            <span className="text-[#2D2926]">
              {completedCount} of {totalToday} tasks completed ({progressPercent}%)
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-[#DDD5C7] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#8C9A86] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
