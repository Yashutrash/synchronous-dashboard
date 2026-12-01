import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { TrendingUp, Award, Zap, Sparkles, Shield, Cpu, Activity, AlertTriangle } from 'lucide-react';

export default function VelocityAnalyticsView({ members, aiInsights }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  return (
    <div className="space-y-6">
      {/* Top 2 Columns: Team Velocity & Recognition Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Team Velocity Horizontal Bars (7 cols) */}
        <div className={`lg:col-span-7 p-6 rounded-3xl border transition-all ${
          isEmber 
            ? 'bg-zinc-900/80 border-zinc-800' 
            : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-black italic uppercase tracking-tight">
                TEAM <span className="text-orange-500">VELOCITY</span>
              </h2>
              <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mt-0.5">
                INTERN TASK EXECUTION MATRIX
              </p>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>LIVE SYNC</span>
            </div>
          </div>

          {/* Execution Bars */}
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                    {member.name}
                  </span>
                  <span className={isEmber ? 'text-orange-400 font-mono' : 'text-zinc-800 dark:text-zinc-200 font-mono'}>
                    {member.performanceRate}%
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-zinc-100 dark:bg-zinc-800/80 overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isEmber
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 shadow-md shadow-orange-500/30'
                        : (member.performanceRate > 75 
                            ? 'bg-emerald-500' 
                            : member.performanceRate > 40 ? 'bg-orange-500' : 'bg-rose-500')
                    }`}
                    style={{ width: `${Math.max(4, member.performanceRate)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recognition Cards (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
          {/* Intern of the Week */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden flex flex-col justify-between min-h-[170px]">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md text-white border border-white/20 mb-3">
                ELITE RECOGNITION
              </span>
              <h3 className="text-2xl font-black italic uppercase tracking-tight">
                INTERN OF <br />THE WEEK
              </h3>
            </div>

            <div className="relative z-10 pt-4 flex items-center justify-between">
              <p className="text-xs font-semibold text-blue-100 tracking-wide uppercase">
                Vaishnavi • 84% Velocity
              </p>
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
                ★
              </div>
            </div>

            {/* Background design */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
          </div>

          {/* Intern of the Month */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-orange-600 via-red-600 to-rose-700 text-white shadow-xl shadow-orange-600/20 relative overflow-hidden flex flex-col justify-between min-h-[170px]">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md text-white border border-white/20 mb-3">
                LEGACY ACHIEVEMENT
              </span>
              <h3 className="text-2xl font-black italic uppercase tracking-tight">
                INTERN OF <br />THE MONTH
              </h3>
            </div>

            <div className="relative z-10 pt-4 flex items-center justify-between">
              <p className="text-xs font-semibold text-orange-100 tracking-wide uppercase">
                Vaasu • Full Stack Automation
              </p>
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Background design */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom 2 Columns: AI Tactical Insights & Workspace Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AI Tactical Insights (8 cols) */}
        <div className={`lg:col-span-8 p-6 rounded-3xl border transition-all ${
          isEmber 
            ? 'bg-zinc-900/80 border-zinc-800' 
            : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
        }`}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 flex items-center justify-center">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-black italic uppercase tracking-tight">
                  AI TACTICAL <span className="text-blue-500">INSIGHTS</span>
                </h3>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  REAL-TIME WORKLOAD OPTIMIZATION ENGINE
                </p>
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-indigo-400">v2.4 Active</span>
          </div>

          <div className="space-y-3">
            {aiInsights.map((insight) => (
              <div
                key={insight.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                  isDark ? 'bg-zinc-950/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  {insight.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-extrabold text-xs tracking-wider uppercase">
                      {insight.member}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                      insight.status === 'Nominal' 
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' 
                        : insight.status === 'Attention' 
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' 
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    }`}>
                      {insight.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    {insight.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workspace Parameters (4 cols) */}
        <div className={`lg:col-span-4 p-6 rounded-3xl border transition-all flex flex-col justify-between ${
          isEmber 
            ? 'bg-zinc-900/80 border-zinc-800' 
            : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-zinc-950 text-white shadow-xl')
        }`}>
          <div>
            <h3 className="text-base font-black italic uppercase tracking-tight text-white mb-1">
              WORKSPACE <span className="text-orange-500">PARAMETERS</span>
            </h3>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-6">
              SYSTEM HARDWARE & CLOUD ALLOCATION
            </p>

            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                  FLEET CAPACITY
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-white">8 Units</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    OPERATIONAL
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                  TARGET ASSETS
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-white">7 Brands</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    SYNCED
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>Cluster Status</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              99.98% Uptime
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
