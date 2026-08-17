import React, { useState } from 'react';
import { Search, Check, Clock, Tag, Filter, Plus, Trash2 } from 'lucide-react';
import { Task, Priority } from '../types';

interface AllTasksViewProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onOpenTaskDetail: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onOpenNewEntry: () => void;
}

export const AllTasksView: React.FC<AllTasksViewProps> = ({
  tasks,
  onToggleTask,
  onOpenTaskDetail,
  onDeleteTask,
  onOpenNewEntry,
}) => {
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(search.toLowerCase()));
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'completed' ? task.completed : !task.completed);

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F7EBE8] text-[#C68B77] border border-[#ECD1CA]">
            High
          </span>
        );
      case 'med':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F6EFEA] text-[#B07B57] border border-[#E8D9CE]">
            Med
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EBF2EA] text-[#63795E] border border-[#D5E2D3]">
            Low
          </span>
        );
    }
  };

  return (
    <div id="all-tasks-view" className="flex-1 flex flex-col h-full bg-[#F5F2ED] overflow-y-auto p-6 md:p-8">
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#2D2926] font-serif">All Tasks</h1>
            <p className="text-sm text-[#7A726A] mt-0.5">
              {filteredTasks.length} tasks matching criteria
            </p>
          </div>
          <button
            onClick={onOpenNewEntry}
            className="bg-[#8C9A86] hover:bg-[#788772] text-white font-medium text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#EBE5DC] border border-[#DDD5C7] p-3 rounded-2xl">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#7A726A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search all tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#2D2926] placeholder-[#A39C93] focus:outline-none focus:border-[#8C9A86]"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-[#FCFAF7] border border-[#DDD5C7] rounded-xl px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#8C9A86]"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Only</option>
              <option value="med">Medium Only</option>
              <option value="low">Low Only</option>
            </select>
          </div>
        </div>

        {/* Tasks list */}
        <div className="flex flex-col gap-2.5">
          {filteredTasks.length === 0 ? (
            <div className="bg-[#EBE5DC] border border-[#DDD5C7] rounded-2xl p-12 text-center text-[#7A726A] text-sm">
              No tasks match your filters.
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onOpenTaskDetail(task)}
                className="group bg-[#FCFAF7] hover:bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D0C8BC] rounded-2xl p-4 transition-all flex items-center justify-between cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTask(task.id);
                    }}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer ${
                      task.completed
                        ? 'bg-[#8C9A86] border-[#8C9A86]'
                        : 'border-[#C8BFB2] hover:border-[#8C9A86]'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </button>

                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <span
                      className={`text-sm font-semibold truncate ${
                        task.completed ? 'text-[#A39C93] line-through' : 'text-[#2D2926]'
                      }`}
                    >
                      {task.title}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-[#7A726A]">
                      <span className="text-[#8C9A86] font-medium">{task.dateLabel || task.date}</span>
                      {task.time && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#A39C93]" />
                          {task.time}
                        </span>
                      )}
                      {task.tags && task.tags.length > 0 && (
                        <span className="flex items-center gap-1">
                          <Tag className="w-3 h-3 text-[#A39C93]" />
                          {task.tags.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-3">
                  {getPriorityBadge(task.priority)}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTask(task.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-[#7A726A] hover:text-[#B85C4F] p-1.5 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
