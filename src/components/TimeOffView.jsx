import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Calendar, Clock, CheckCircle2, XCircle, AlertCircle, Plus, ChevronDown, ChevronUp } from 'lucide-react';

export default function TimeOffView({ 
  timeOffList, 
  onUpdateTimeOffStatus, 
  onAddLeaveRequest,
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [expandedId, setExpandedId] = useState(timeOffList[0]?.id || null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    user: '',
    from: '',
    to: '',
    days: 1,
    reason: ''
  });

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const handleCreateLeave = (e) => {
    e.preventDefault();
    if (!form.user || !form.from || !form.to) return;
    onAddLeaveRequest({
      id: `to_${Date.now()}`,
      user: form.user.toUpperCase(),
      from: form.from,
      to: form.to,
      days: Number(form.days) || 1,
      reason: form.reason || 'Personal leave',
      status: 'PENDING'
    });
    setForm({ user: '', from: '', to: '', days: 1, reason: '' });
    setShowAddForm(false);
  };

  const filteredList = timeOffList.filter(item => 
    item.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className={`p-4 rounded-3xl border flex items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div>
          <h2 className="text-sm font-extrabold tracking-tight">Time Off Requests</h2>
          <p className="text-xs text-zinc-400">Review team leaves, approve or modify statuses</p>
        </div>

        <button
          onClick={() => setShowAddForm(prev => !prev)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
            isEmber
              ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25'
              : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{showAddForm ? 'Cancel' : 'Request Leave'}</span>
        </button>
      </div>

      {/* Add Leave Form Drawer */}
      {showAddForm && (
        <form onSubmit={handleCreateLeave} className={`p-5 rounded-3xl border space-y-4 animate-in fade-in-50 ${
          isEmber ? 'bg-zinc-900 border-orange-500/30' : (isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-zinc-200 shadow-md')
        }`}>
          <h3 className="font-bold text-sm">Submit New Leave Request</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block text-zinc-400 font-semibold mb-1">TEAM MEMBER NAME</label>
              <input
                type="text"
                required
                placeholder="e.g. VAASU"
                value={form.user}
                onChange={e => setForm({ ...form, user: e.target.value })}
                className="w-full p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-400 font-semibold mb-1">FROM DATE</label>
              <input
                type="date"
                required
                value={form.from}
                onChange={e => setForm({ ...form, from: e.target.value })}
                className="w-full p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-400 font-semibold mb-1">TO DATE</label>
              <input
                type="date"
                required
                value={form.to}
                onChange={e => setForm({ ...form, to: e.target.value })}
                className="w-full p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-400 font-semibold mb-1">TOTAL DAYS</label>
              <input
                type="number"
                min="1"
                required
                value={form.days}
                onChange={e => setForm({ ...form, days: e.target.value })}
                className="w-full p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-zinc-400 font-semibold mb-1 text-xs">REASON</label>
            <input
              type="text"
              placeholder="e.g. Medical reasons, personal holiday, etc."
              value={form.reason}
              onChange={e => setForm({ ...form, reason: e.target.value })}
              className="w-full p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 outline-none text-xs"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-full text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-md"
          >
            Submit Request
          </button>
        </form>
      )}

      {/* Leave Requests Cards */}
      <div className="space-y-4">
        {filteredList.map((item) => {
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-3xl border transition-all duration-200 overflow-hidden ${
                isEmber
                  ? 'bg-zinc-900/80 border-zinc-800'
                  : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
              }`}
            >
              {/* Card Header (Collapsed Summary) */}
              <div
                onClick={() => toggleExpand(item.id)}
                className="p-4 md:px-6 flex items-center justify-between cursor-pointer hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm tracking-wide">
                      {item.user}
                    </div>
                    <div className="text-xs text-zinc-400">
                      {item.from} – {item.to} • {item.days} {item.days > 1 ? 'Days' : 'Day'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                    item.status === 'APPROVED'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : item.status === 'PENDING'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}>
                    {item.status}
                  </span>
                  <button className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Card Details (Identical to recording frame) */}
              {isExpanded && (
                <div className="p-5 md:px-6 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 space-y-4">
                  {/* Grid details */}
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">FROM</span>
                      <strong className="text-sm font-extrabold">{item.from}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">TO</span>
                      <strong className="text-sm font-extrabold">{item.to}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">DAYS</span>
                      <strong className="text-sm font-extrabold">{item.days}</strong>
                    </div>
                  </div>

                  {/* Reason block */}
                  <div>
                    <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">REASON</span>
                    <div className={`p-3 rounded-2xl border text-xs italic ${
                      isDark ? 'bg-zinc-950/50 border-zinc-800 text-zinc-300' : 'bg-zinc-50 border-zinc-100 text-zinc-700'
                    }`}>
                      "{item.reason}"
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className="text-xs">
                    <span className="text-zinc-400 font-semibold mr-1">CURRENT STATUS:</span>
                    <strong className={`font-black uppercase ${
                      item.status === 'APPROVED' ? 'text-emerald-500' : item.status === 'PENDING' ? 'text-amber-500' : 'text-rose-500'
                    }`}>
                      {item.status}
                    </strong>
                  </div>

                  {/* Action buttons (APPROVE, SET PENDING, X REJECTED) */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'APPROVED')}
                      className={`px-5 py-2 rounded-2xl text-xs font-bold transition-all ${
                        item.status === 'APPROVED'
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'border border-emerald-500/50 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                      }`}
                    >
                      APPROVE
                    </button>
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'PENDING')}
                      className={`px-5 py-2 rounded-2xl text-xs font-bold transition-all ${
                        item.status === 'PENDING'
                          ? 'bg-amber-500 text-white shadow-md'
                          : 'border border-amber-500/50 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                      }`}
                    >
                      SET PENDING
                    </button>
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'REJECTED')}
                      className={`px-5 py-2 rounded-2xl text-xs font-bold transition-all ${
                        item.status === 'REJECTED'
                          ? 'bg-rose-600 text-white shadow-md'
                          : 'border border-rose-500/50 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                      }`}
                    >
                      ✕ REJECTED
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
