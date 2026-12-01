import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Plus, 
  ExternalLink, 
  MessageSquare, 
  Edit3, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  Play, 
  AlertCircle,
  Eye,
  Filter
} from 'lucide-react';

export default function TasksKanbanView({ 
  tasks, 
  onUpdateTaskColumn, 
  onDeleteTask, 
  onOpenModal, 
  onOpenChat,
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [columnFilter, setColumnFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const columns = [
    { id: 'PENDING', title: 'PENDING', subtitle: 'TASKS WAITING TO BE STARTED', color: 'text-amber-500', badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' },
    { id: 'WORKING', title: 'WORKING', subtitle: 'TASKS IN PROGRESS OR BLOCKED', color: 'text-blue-500', badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300' },
    { id: 'COMPLETED', title: 'COMPLETED', subtitle: 'TASKS FINISHED BY INTERNS', color: 'text-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' },
  ];

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'ALL' || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const visibleColumns = columnFilter === 'ALL' 
    ? columns 
    : columns.filter(c => c.id === columnFilter);

  return (
    <div className="space-y-6">
      {/* Top Filter and Action Bar */}
      <div className={`p-4 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        {/* Column Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'PENDING', 'WORKING', 'COMPLETED'].map((col) => (
            <button
              key={col}
              onClick={() => setColumnFilter(col)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                columnFilter === col
                  ? (isEmber 
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                      : (isDark ? 'bg-white text-zinc-950' : 'bg-zinc-900 text-white'))
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {col === 'ALL' ? 'ALL COLUMNS' : col}
            </button>
          ))}
        </div>

        {/* Priority Filter & Create Button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-zinc-400 font-semibold mr-1">Priority:</span>
            {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  priorityFilter === p
                    ? 'bg-zinc-200 dark:bg-zinc-700 font-bold text-zinc-900 dark:text-white'
                    : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => onOpenModal('create-task')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              isEmber
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25'
                : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Kanban Grid */}
      <div className={`grid grid-cols-1 ${visibleColumns.length === 1 ? 'max-w-xl mx-auto' : 'lg:grid-cols-3'} gap-6`}>
        {visibleColumns.map((col) => {
          const colTasks = filteredTasks.filter(t => t.column === col.id);

          return (
            <div 
              key={col.id} 
              className={`p-4 rounded-3xl border flex flex-col transition-all min-h-[500px] ${
                isEmber 
                  ? 'bg-zinc-900/40 border-zinc-800/80' 
                  : (isDark ? 'bg-zinc-900/50 border-zinc-800/80' : 'bg-zinc-50/70 border-zinc-200/70')
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-200/60 dark:border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-extrabold text-sm tracking-wider uppercase">
                      {col.title}
                    </h2>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${col.badgeBg}`}>
                      {colTasks.length}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-medium tracking-wide mt-0.5">
                    {col.subtitle}
                  </p>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-4 flex-1">
                {colTasks.length === 0 ? (
                  <div className={`p-8 rounded-2xl border text-center my-auto flex flex-col items-center justify-center gap-2 ${
                    isDark ? 'bg-zinc-900/60 border-zinc-800 text-zinc-500' : 'bg-white border-zinc-200 text-zinc-400'
                  }`}>
                    <Clock className="w-6 h-6 opacity-40" />
                    <span className="text-xs font-bold tracking-wider uppercase">
                      NO TASKS IN THIS COLUMN.
                    </span>
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`p-4 rounded-2xl border transition-all duration-200 group flex flex-col justify-between ${
                        isEmber
                          ? 'bg-zinc-900/90 border-zinc-800 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10'
                          : (isDark 
                              ? 'bg-zinc-900/95 border-zinc-800 hover:border-zinc-700 shadow-md' 
                              : 'bg-white border-zinc-200/90 hover:shadow-lg hover:shadow-zinc-200/60 hover:border-zinc-300')
                      }`}
                    >
                      {/* Card Header: Title, Code, Assignee, Edit/Delete */}
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="font-extrabold text-sm leading-tight text-zinc-900 dark:text-white">
                              {task.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[11px] font-bold text-zinc-400 tracking-wider uppercase">
                                {task.assignee}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.2 rounded">
                                {task.code}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => onOpenModal('create-task', task)}
                              title="Edit Task"
                              className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onDeleteTask(task.id)}
                              title="Delete Task"
                              className="p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-zinc-400 hover:text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Detail Info Block */}
                        <div className={`p-3 rounded-xl border text-[11px] space-y-1.5 my-3 ${
                          isDark ? 'bg-zinc-950/60 border-zinc-800/80 text-zinc-300' : 'bg-zinc-50 border-zinc-100 text-zinc-700'
                        }`}>
                          {/* Asset Links */}
                          <div className="flex flex-wrap items-center gap-3 font-semibold">
                            {task.rawAssetUrl && (
                              <a
                                href={task.rawAssetUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-500 hover:underline flex items-center gap-1 text-[10px]"
                              >
                                <span>RAW ASSET</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                            {task.finalOutputUrl && (
                              <a
                                href={task.finalOutputUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-purple-500 hover:underline flex items-center gap-1 text-[10px]"
                              >
                                <span>FINAL OUTPUT</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>

                          {/* Platform & Schedule Info */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold tracking-wider uppercase bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300">
                              {task.platform}
                            </span>
                            <span className="text-[10px] text-zinc-400">
                              SCHEDULED: <strong>{task.scheduledDate}</strong>
                            </span>
                            <span className="text-[10px] text-zinc-400">
                              TIME: <strong>{task.scheduledTime}</strong>
                            </span>
                          </div>

                          <div className="text-[10px] text-zinc-400">
                            TYPE: <strong className="text-zinc-600 dark:text-zinc-300">{task.type}</strong> • EDIT: <strong className="text-zinc-600 dark:text-zinc-300">{task.editStatus}</strong>
                          </div>

                          {/* Admin Note if present */}
                          {task.adminNotes && (
                            <div className="italic text-zinc-500 dark:text-zinc-400 border-l-2 border-orange-500 pl-2 pt-0.5 text-[10px]">
                              "{task.adminNotes}"
                            </div>
                          )}
                        </div>

                        {/* Tags: Priority, Category, Status */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-3">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${
                            task.priority === 'HIGH' 
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' 
                              : task.priority === 'MEDIUM'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                          }`}>
                            {task.priority}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                            {task.category}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {task.statusBadge}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Action Buttons (Start, Done, Chat, Review) */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                        {task.column === 'PENDING' && (
                          <>
                            <button
                              onClick={() => onUpdateTaskColumn(task.id, 'WORKING')}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                            >
                              <Play className="w-2.5 h-2.5" />
                              <span>START</span>
                            </button>
                            <button
                              onClick={() => onUpdateTaskColumn(task.id, 'COMPLETED')}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                            >
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              <span>DONE</span>
                            </button>
                          </>
                        )}

                        {task.column === 'WORKING' && (
                          <button
                            onClick={() => onUpdateTaskColumn(task.id, 'COMPLETED')}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            <span>DONE</span>
                          </button>
                        )}

                        {task.column === 'COMPLETED' && (
                          <button
                            className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 transition-colors"
                          >
                            <Eye className="w-2.5 h-2.5" />
                            <span>REVIEW</span>
                          </button>
                        )}

                        {/* Chat button */}
                        <button
                          onClick={() => onOpenChat(task)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-purple-600 hover:bg-purple-700 text-white transition-colors"
                        >
                          <MessageSquare className="w-2.5 h-2.5" />
                          <span>CHAT ({task.chats ? task.chats.length : 0})</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
