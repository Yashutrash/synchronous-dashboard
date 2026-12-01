import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, Plus, Globe, Clock, ChevronRight, CheckCircle2, DollarSign, Filter } from 'lucide-react';

export default function ClientsProjectsView({ 
  clients, 
  onOpenModal, 
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.lead.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className={`p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div>
          <h1 className="text-xl font-black tracking-tight italic uppercase">
            BRAND <span className="text-orange-500">SYNC MATRIX</span>
          </h1>
          <p className="text-xs text-orange-500/80 font-bold tracking-wider uppercase mt-0.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            ACTIVE PROJECT SURVEILLANCE ACTIVE
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {['ALL', 'IN PREP', 'ACTIVE'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  statusFilter === st
                    ? (isEmber 
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                        : (isDark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'))
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            onClick={() => onOpenModal('add-project')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-md ${
              isEmber
                ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-orange-500/30'
                : 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ ADD NEW UNIT</span>
          </button>
        </div>
      </div>

      {/* Brand Matrix Cards List */}
      <div className="space-y-4">
        {filteredClients.map((item) => (
          <div
            key={item.id}
            className={`p-5 md:px-7 rounded-3xl border transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group ${
              isEmber
                ? 'bg-zinc-900/80 border-zinc-800 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/10'
                : (isDark 
                    ? 'bg-zinc-900/90 border-zinc-800 hover:border-zinc-700 shadow-md' 
                    : 'bg-white border-zinc-200/80 hover:shadow-xl hover:shadow-zinc-200/50')
            }`}
          >
            {/* Left: Icon, Name, Type, Est */}
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                isEmber 
                  ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' 
                  : (isDark ? 'bg-zinc-800 text-zinc-200 border border-zinc-700' : 'bg-zinc-100 text-zinc-700 border border-zinc-200')
              }`}>
                <Briefcase className="w-5 h-5" />
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-black tracking-tight">
                    {item.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                    {item.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-zinc-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{item.type}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{item.estCompletion}</span>
                  </span>
                  <span>•</span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Lead: <strong className="text-zinc-800 dark:text-zinc-200">{item.lead}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Execution Level Progress & Arrow */}
            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
              <div className="text-right">
                <span className="text-[10px] font-extrabold tracking-wider text-zinc-400 uppercase block mb-0.5">
                  EXECUTION LEVEL
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-28 md:w-36 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isEmber ? 'bg-gradient-to-r from-orange-500 to-amber-500' : 'bg-indigo-600 dark:bg-indigo-400'
                      }`}
                      style={{ width: `${item.executionLevel}%` }}
                    />
                  </div>
                  <span className="text-base font-black font-mono">
                    {item.executionLevel}%
                  </span>
                </div>
              </div>

              <button className="w-10 h-10 rounded-2xl flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
