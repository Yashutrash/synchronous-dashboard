import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Users, 
  Calendar, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  Film, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Flame,
  ExternalLink 
} from 'lucide-react';

export default function OverviewView({ 
  members, 
  tasks, 
  posts, 
  clients, 
  reels, 
  setActiveTab, 
  onOpenModal 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const pendingTasks = tasks.filter(t => t.column === 'PENDING').slice(0, 3);
  const todayPosts = posts.slice(0, 4);
  const topMembers = [...members].sort((a, b) => b.performanceRate - a.performanceRate).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className={`p-6 md:p-8 rounded-3xl border transition-all relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
        isEmber 
          ? 'bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-orange-500/30 text-white shadow-xl shadow-orange-500/10' 
          : (isDark 
              ? 'bg-zinc-900/90 border-zinc-800 text-white' 
              : 'bg-white border-zinc-200/80 text-zinc-900 shadow-xl shadow-zinc-200/40')
      }`}>
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
              isEmber 
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
                : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50'
            }`}>
              SYSTEM READY • 2026 FLEET
            </span>
            <span className="text-xs text-zinc-400 font-medium">Synchronous Digital Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black italic tracking-tight mb-2">
            Welcome back, <span className={isEmber ? 'text-orange-500' : 'text-indigo-600 dark:text-indigo-400'}>System Admin</span>
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
            All 8 team members are synced across 7 enterprise brands. 38 active deliverables in production, with today's social schedule running on schedule.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onOpenModal('track-post')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
              isEmber
                ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-orange-500/30 hover:brightness-110'
                : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Post</span>
          </button>
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold border transition-all ${
              isDark ? 'bg-zinc-800/80 border-zinc-700 text-zinc-200' : 'bg-zinc-100 border-zinc-200 text-zinc-800'
            }`}
          >
            Open Tasks Board →
          </button>
        </div>

        {/* Ambient glow in Ember mode */}
        {isEmber && (
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        )}
      </div>

      {/* 2-Column Main Section: Scheduled Today & Active Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scheduled Posts Today (7 cols) */}
        <div className={`lg:col-span-7 p-6 rounded-3xl border transition-all ${
          isEmber ? 'bg-zinc-900/80 border-zinc-800' : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold tracking-tight">Today's Content Queue</h2>
              <p className="text-xs text-zinc-400">Scheduled posts broadcasting today</p>
            </div>
            <button 
              onClick={() => setActiveTab('post-tracker')}
              className="text-xs font-bold text-orange-500 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {todayPosts.map(post => (
              <div 
                key={post.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isDark ? 'bg-zinc-950/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-100'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-500 font-bold flex items-center justify-center text-xs">
                    {post.company.charAt(0)}
                  </div>
                  <div className="truncate">
                    <div className="font-bold text-xs truncate text-zinc-900 dark:text-white">
                      {post.company} <span className="text-zinc-400 font-normal">({post.contentId})</span>
                    </div>
                    <div className="text-[11px] text-zinc-400 truncate">
                      {post.title}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/50">
                    {post.time}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {post.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Velocity Interns (5 cols) */}
        <div className={`lg:col-span-5 p-6 rounded-3xl border transition-all flex flex-col justify-between ${
          isEmber ? 'bg-zinc-900/80 border-zinc-800' : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-extrabold tracking-tight">Team Velocity</h2>
                <p className="text-xs text-zinc-400">Top performers this week</p>
              </div>
              <button 
                onClick={() => setActiveTab('velocity')}
                className="text-xs font-bold text-orange-500 hover:underline flex items-center gap-1"
              >
                <span>Analytics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3.5">
              {topMembers.map(m => (
                <div key={m.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${m.performanceRate > 70 ? 'bg-emerald-500' : 'bg-orange-500'}`} />
                      <span>{m.name}</span>
                    </span>
                    <span className="font-mono text-zinc-500 dark:text-zinc-400">
                      {m.performanceRate}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        isEmber ? 'bg-gradient-to-r from-orange-500 to-amber-500' : 'bg-indigo-600 dark:bg-indigo-400'
                      }`}
                      style={{ width: `${m.performanceRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-4 flex items-center justify-between text-xs">
            <span className="text-zinc-400">Active Fleet</span>
            <span className="font-bold text-emerald-500">8 Units Operational</span>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Brand Projects & Production Reels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Brand Sync Units */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isEmber ? 'bg-zinc-900/80 border-zinc-800' : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold tracking-tight">Active Brand Sync Units</h2>
              <p className="text-xs text-zinc-400">Client project delivery progress</p>
            </div>
            <button 
              onClick={() => setActiveTab('clients')}
              className="text-xs font-bold text-orange-500 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {clients.slice(0, 3).map(c => (
              <div 
                key={c.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isDark ? 'bg-zinc-950/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-100'
                }`}
              >
                <div>
                  <div className="font-extrabold text-xs text-zinc-900 dark:text-white">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {c.type} • Lead: {c.lead}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-20 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${c.executionLevel}%` }}
                    />
                  </div>
                  <span className="text-xs font-black font-mono">
                    {c.executionLevel}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Production Reels */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isEmber ? 'bg-zinc-900/80 border-zinc-800' : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold tracking-tight">Production Reels Library</h2>
              <p className="text-xs text-zinc-400">Featured visual assets & reels</p>
            </div>
            <button 
              onClick={() => setActiveTab('production')}
              className="text-xs font-bold text-orange-500 hover:underline flex items-center gap-1"
            >
              <span>Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {reels.slice(0, 3).map(r => (
              <div 
                key={r.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isDark ? 'bg-zinc-950/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-100'
                }`}
              >
                <div className="truncate">
                  <div className="font-extrabold text-xs truncate text-zinc-900 dark:text-white">
                    {r.title}
                  </div>
                  <span className="inline-block mt-0.5 px-2 py-0.2 rounded text-[9px] font-bold bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
                    {r.category}
                  </span>
                </div>

                <a
                  href={r.videoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1 shadow-sm shrink-0"
                >
                  <span>Watch</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
