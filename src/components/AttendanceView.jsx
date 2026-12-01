import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { UserCheck, Users, Calendar, Clock, AlertCircle, RefreshCw, Check, X, Coffee } from 'lucide-react';

export default function AttendanceView({ 
  attendance, 
  onToggleAttendance,
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [selectedDate, setSelectedDate] = useState('2026-11-30');

  const filtered = attendance.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const total = attendance.length;
  const presentCount = attendance.filter(a => a.status === 'PRESENT').length;
  const onLeaveCount = attendance.filter(a => a.status === 'ON LEAVE').length;
  const absentCount = attendance.filter(a => a.status === 'ABSENT').length;
  const pendingCount = attendance.filter(a => a.status === 'PENDING').length;

  const statCards = [
    { label: 'TOTAL INTERNS', value: total, icon: Users, color: 'text-zinc-600 dark:text-zinc-200' },
    { label: 'PRESENT', value: presentCount, icon: UserCheck, color: 'text-emerald-500' },
    { label: 'ON LEAVE', value: onLeaveCount, icon: Coffee, color: 'text-blue-500' },
    { label: 'ABSENT', value: absentCount, icon: AlertCircle, color: 'text-rose-500' },
    { label: 'PENDING', value: pendingCount, icon: Clock, color: 'text-amber-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Date Filter */}
      <div className={`p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div>
          <h1 className="text-xl font-black italic tracking-tight uppercase">
            ATTENDANCE <span className="text-orange-500">HQ</span>
          </h1>
          <p className="text-xs text-zinc-400 font-bold tracking-wider uppercase mt-0.5">
            DAILY INTERN ROSTER — PRESENT / ON LEAVE / ABSENT
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={`pl-3 pr-4 py-2 rounded-2xl text-xs font-bold border outline-none ${
                isDark 
                  ? 'bg-zinc-800 border-zinc-700 text-white' 
                  : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <button
            onClick={() => {}}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-md active:scale-95 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>REFRESH</span>
          </button>
        </div>
      </div>

      {/* KPI Stats 5-column grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`p-4 rounded-3xl border transition-all ${
                isEmber 
                  ? 'bg-zinc-900/80 border-zinc-800' 
                  : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </span>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div className={`text-2xl md:text-3xl font-black italic ${stat.color}`}>
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance Trends Bar Chart */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isEmber 
          ? 'bg-zinc-900/80 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-black italic uppercase tracking-wider">
              ATTENDANCE TRENDS
            </h3>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mt-0.5">
              VISUALIZING DAILY PRESENCE (LAST 7 DAYS)
            </p>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
            Last 7 Days
          </span>
        </div>

        {/* Bar chart mockup */}
        <div className="h-44 flex items-end justify-between gap-3 pt-6 border-b border-zinc-200 dark:border-zinc-800">
          {[
            { day: 'Mon 24', present: 7, absent: 1 },
            { day: 'Tue 25', present: 8, absent: 0 },
            { day: 'Wed 26', present: 6, absent: 2 },
            { day: 'Thu 27', present: 7, absent: 1 },
            { day: 'Fri 28', present: 8, absent: 0 },
            { day: 'Sat 29', present: 5, absent: 3 },
            { day: 'Sun 30 (Today)', present: presentCount, absent: absentCount },
          ].map((bar, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
              <div className="w-full max-w-[48px] rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 flex flex-col justify-end p-1 h-32 relative overflow-hidden">
                <div 
                  className={`w-full rounded-xl transition-all duration-500 ${
                    isEmber 
                      ? 'bg-gradient-to-t from-orange-600 to-amber-500' 
                      : 'bg-emerald-500'
                  }`}
                  style={{ height: `${Math.max(10, (bar.present / 8) * 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-zinc-400 tracking-wider">
                {bar.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Roster Table with Live Status Toggle */}
      <div className={`rounded-3xl border overflow-hidden transition-all shadow-md ${
        isEmber 
          ? 'bg-zinc-900/80 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80')
      }`}>
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-extrabold text-sm uppercase tracking-wide">
            Today's Member Roster
          </h3>
          <span className="text-xs text-zinc-400">
            Click status to toggle: Present / Absent / Leave
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b text-[10px] uppercase font-bold tracking-wider ${
                isDark ? 'border-zinc-800 text-zinc-500 bg-zinc-950/40' : 'border-zinc-100 text-zinc-400 bg-zinc-50/60'
              }`}>
                <th className="py-3 px-6">NAME</th>
                <th className="py-3 px-6">DEPARTMENT</th>
                <th className="py-3 px-6">CHECK-IN</th>
                <th className="py-3 px-6">STATUS</th>
                <th className="py-3 px-6">REMARKS</th>
                <th className="py-3 px-6 text-right">QUICK ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-medium">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="py-3.5 px-6 font-extrabold text-zinc-900 dark:text-white">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-6">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                      {row.department}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 font-mono text-zinc-400">
                    {row.checkIn}
                  </td>
                  <td className="py-3.5 px-6">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      row.status === 'PRESENT'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : row.status === 'ON LEAVE'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-zinc-400 text-[11px]">
                    {row.notes}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onToggleAttendance(row.id, 'PRESENT')}
                        className={`p-1.5 rounded-xl text-xs font-bold transition-all ${
                          row.status === 'PRESENT'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-emerald-500'
                        }`}
                        title="Mark Present"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onToggleAttendance(row.id, 'ON LEAVE')}
                        className={`p-1.5 rounded-xl text-xs font-bold transition-all ${
                          row.status === 'ON LEAVE'
                            ? 'bg-blue-600 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-blue-500'
                        }`}
                        title="Mark On Leave"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onToggleAttendance(row.id, 'ABSENT')}
                        className={`p-1.5 rounded-xl text-xs font-bold transition-all ${
                          row.status === 'ABSENT'
                            ? 'bg-rose-600 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-rose-500'
                        }`}
                        title="Mark Absent"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
