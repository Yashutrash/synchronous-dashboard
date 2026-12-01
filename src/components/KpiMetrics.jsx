import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Users, 
  Clock, 
  AlertCircle, 
  Trophy, 
  CheckCircle2, 
  TrendingUp, 
  PlusCircle, 
  Send, 
  Calendar, 
  Film, 
  Briefcase 
} from 'lucide-react';

export default function KpiMetrics({ 
  membersCount = 8, 
  pendingCount = 38, 
  attentionCount = 0, 
  performanceAvg = 84, 
  completedCount = 64,
  onOpenModal 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const kpis = [
    {
      id: 'members',
      label: 'Team Members',
      sublabel: 'ON THE TEAM',
      value: membersCount,
      icon: Users,
      color: 'text-blue-500',
      bgLight: 'bg-blue-50 dark:bg-blue-950/40',
      borderLight: 'border-blue-100 dark:border-blue-900/30',
      trend: '+2 this month'
    },
    {
      id: 'pending',
      label: 'Pending Tasks',
      sublabel: 'TO BE STARTED',
      value: pendingCount,
      icon: Clock,
      color: 'text-purple-500',
      bgLight: 'bg-purple-50 dark:bg-purple-950/40',
      borderLight: 'border-purple-100 dark:border-purple-900/30',
      trend: 'Active backlog'
    },
    {
      id: 'attention',
      label: 'Needs Attention',
      sublabel: 'ACTION NEEDED',
      value: attentionCount,
      icon: AlertCircle,
      color: 'text-rose-500',
      bgLight: 'bg-rose-50 dark:bg-rose-950/40',
      borderLight: 'border-rose-100 dark:border-rose-900/30',
      trend: 'All nominal'
    },
    {
      id: 'performance',
      label: 'Monthly Performance',
      sublabel: 'RESETS MONTHLY',
      value: `${performanceAvg}%`,
      icon: Trophy,
      color: 'text-amber-500',
      bgLight: 'bg-amber-50 dark:bg-amber-950/40',
      borderLight: 'border-amber-100 dark:border-amber-900/30',
      trend: '+12% vs last mo'
    },
    {
      id: 'completed',
      label: 'Completed Tasks',
      sublabel: 'ARCHIVED',
      value: completedCount,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bgLight: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderLight: 'border-emerald-100 dark:border-emerald-900/30',
      trend: 'High throughput'
    }
  ];

  return (
    <div className="w-full space-y-4 mb-6">
      {/* Quick Action Pills Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => onOpenModal('track-post')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
            isEmber
              ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-orange-500/25 ring-1 ring-orange-400/40 hover:brightness-110'
              : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>+ Track Post</span>
        </button>

        <button
          onClick={() => onOpenModal('create-task')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
            isEmber
              ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800'
              : (isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700' : 'bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-sm')
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
          <span>+ Create Task</span>
        </button>

        <button
          onClick={() => onOpenModal('add-member')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
            isEmber
              ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800'
              : (isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700' : 'bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-sm')
          }`}
        >
          <Users className="w-3.5 h-3.5 text-blue-500" />
          <span>+ Add Team Member</span>
        </button>

        <button
          onClick={() => onOpenModal('add-project')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
            isEmber
              ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800'
              : (isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700' : 'bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-sm')
          }`}
        >
          <Briefcase className="w-3.5 h-3.5 text-amber-500" />
          <span>+ Add Client / Project</span>
        </button>

        <button
          onClick={() => onOpenModal('add-reel')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
            isEmber
              ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800'
              : (isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700' : 'bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-sm')
          }`}
        >
          <Film className="w-3.5 h-3.5 text-purple-500" />
          <span>+ Add Reel</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.id}
              className={`p-4 rounded-3xl transition-all duration-300 relative overflow-hidden group border ${
                isEmber
                  ? 'bg-zinc-900/80 border-zinc-800/80 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10'
                  : (isDark 
                      ? 'bg-zinc-900/90 border-zinc-800/80 hover:border-zinc-700 shadow-md' 
                      : 'bg-white border-zinc-200/70 hover:shadow-xl hover:shadow-zinc-200/50 hover:border-zinc-300')
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${kpi.bgLight} ${kpi.borderLight} border`}>
                  <Icon className={`w-4 h-4 ${isEmber ? 'text-orange-400' : kpi.color}`} />
                </div>
                <span className="text-[10px] font-semibold text-zinc-400 tracking-wider uppercase">
                  {kpi.sublabel}
                </span>
              </div>

              <div className="space-y-1">
                <div className={`text-2xl lg:text-3xl font-extrabold tracking-tight ${
                  isEmber ? 'text-white' : (isDark ? 'text-white' : 'text-zinc-900')
                }`}>
                  {kpi.value}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">
                    {kpi.label}
                  </span>
                  <span className={`text-[10px] font-medium ${isEmber ? 'text-orange-400' : 'text-emerald-500 dark:text-emerald-400'}`}>
                    {kpi.trend}
                  </span>
                </div>
              </div>

              {/* Bottom decorative subtle glow */}
              {isEmber && (
                <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-orange-500/10 rounded-full blur-xl group-hover:bg-orange-500/20 transition-all pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
