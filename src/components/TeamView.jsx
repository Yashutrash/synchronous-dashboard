import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Plus, Trash2, CheckCircle2, Clock, Award, Filter, ExternalLink } from 'lucide-react';

export default function TeamView({ 
  members, 
  onDeleteMember, 
  onAddTaskToMember, 
  onOpenModal,
  searchQuery = ''
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = departmentFilter === 'ALL' || m.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* Filters Header */}
      <div className={`p-4 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mr-1">
            <Filter className="w-3.5 h-3.5" /> Department:
          </span>
          {['ALL', 'TECH', 'DIGITAL MARKETING', 'OPERATIONS'].map(dept => (
            <button
              key={dept}
              onClick={() => setDepartmentFilter(dept)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                departmentFilter === dept
                  ? (isEmber 
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                      : (isDark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'))
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-zinc-400">
            Showing <strong className={isEmber ? 'text-orange-400' : 'text-zinc-900 dark:text-white'}>{filteredMembers.length}</strong> team members
          </span>
          <button
            onClick={() => onOpenModal('add-member')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              isEmber
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25'
                : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className={`p-5 rounded-3xl border transition-all duration-300 relative group flex flex-col justify-between ${
              isEmber
                ? 'bg-zinc-900/80 border-zinc-800/90 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/10'
                : (isDark 
                    ? 'bg-zinc-900/90 border-zinc-800/80 hover:border-zinc-700 shadow-md' 
                    : 'bg-white border-zinc-200/80 hover:shadow-xl hover:shadow-zinc-200/60 hover:border-zinc-300')
            }`}
          >
            <div>
              {/* Header: Avatar, Name, Email, Dept, Actions */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg text-white shadow-md ${
                    isEmber ? 'bg-gradient-to-tr from-orange-600 to-amber-500' : member.avatarBg
                  }`}>
                    {member.avatar}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base leading-tight tracking-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-medium truncate max-w-[170px]" title={member.email}>
                      {member.email}
                    </p>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40">
                      {member.department}
                    </span>
                  </div>
                </div>

                {/* Top Action Buttons (+ Task, Delete) */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onAddTaskToMember(member)}
                    title="Add task for member"
                    className="p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteMember(member.id)}
                    title="Delete member"
                    className="p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Performance Rate */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="text-zinc-400 tracking-wider uppercase text-[10px]">Performance Rate</span>
                  <span className={isEmber ? 'text-orange-400' : 'text-zinc-800 dark:text-zinc-200'}>
                    {member.performanceRate}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isEmber
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500'
                        : (member.performanceRate > 70 
                            ? 'bg-emerald-500' 
                            : member.performanceRate > 40 ? 'bg-orange-500' : 'bg-rose-500')
                    }`}
                    style={{ width: `${Math.min(100, member.performanceRate)}%` }}
                  />
                </div>
              </div>

              {/* Active & Score Metric Boxes */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`p-3 rounded-2xl border ${
                  isEmber 
                    ? 'bg-zinc-950/60 border-zinc-800/80' 
                    : (isDark ? 'bg-zinc-800/60 border-zinc-800' : 'bg-zinc-50 border-zinc-100')
                }`}>
                  <span className="text-[10px] font-semibold tracking-wider text-zinc-400 uppercase block mb-1">
                    Active
                  </span>
                  <span className="text-xl font-extrabold tracking-tight">
                    {member.activeTasks}
                  </span>
                </div>

                <div className={`p-3 rounded-2xl border ${
                  isEmber 
                    ? 'bg-zinc-950/60 border-zinc-800/80' 
                    : (isDark ? 'bg-zinc-800/60 border-zinc-800' : 'bg-zinc-50 border-zinc-100')
                }`}>
                  <span className="text-[10px] font-semibold tracking-wider text-zinc-400 uppercase block mb-1">
                    Score
                  </span>
                  <span className={`text-xl font-extrabold tracking-tight ${
                    isEmber ? 'text-orange-400' : 'text-emerald-500'
                  }`}>
                    {member.score}
                  </span>
                </div>
              </div>

              {/* Recent Tasks */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-zinc-400 uppercase tracking-wider text-[10px]">Recent Tasks</span>
                  <button 
                    onClick={() => onAddTaskToMember(member)}
                    className="text-[10px] font-bold text-orange-500 hover:text-orange-600 dark:text-orange-400 flex items-center gap-0.5"
                  >
                    + ADD
                  </button>
                </div>

                <div className="space-y-2">
                  {member.tasks.length === 0 ? (
                    <div className="text-xs text-zinc-400 italic py-2 text-center">No recent tasks</div>
                  ) : (
                    member.tasks.slice(0, 3).map((task, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border transition-all text-xs flex items-center justify-between gap-2 ${
                          task.status === 'COMPLETE'
                            ? (isDark 
                                ? 'bg-emerald-950/30 border-emerald-900/40 text-emerald-300' 
                                : 'bg-emerald-50/70 border-emerald-100 text-emerald-800')
                            : (isDark 
                                ? 'bg-zinc-800/40 border-zinc-800/60 text-zinc-300' 
                                : 'bg-orange-50/40 border-orange-100/60 text-zinc-800')
                        }`}
                      >
                        <div className="truncate flex-1">
                          <div className="font-semibold truncate">
                            {task.title} <span className="opacity-60 text-[10px]">({task.id})</span>
                          </div>
                          <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded text-[9px] font-bold tracking-wider uppercase bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                            {task.category}
                          </span>
                        </div>
                        <div className="text-right whitespace-nowrap">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase ${
                            task.status === 'COMPLETE' 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300' 
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300'
                          }`}>
                            {task.status}
                          </span>
                          <div className="text-[9px] text-zinc-400 mt-0.5">{task.date}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
