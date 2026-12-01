import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X } from 'lucide-react';

export default function CreateTaskModal({ isOpen, onClose, onSaveTask, editTask = null, members = [] }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const defaultForm = {
    title: '',
    code: `SYN${Math.floor(100 + Math.random() * 900)}`,
    assignee: members[0]?.name || 'Harshit',
    column: 'PENDING',
    priority: 'MEDIUM',
    category: 'CONTENT',
    platform: 'INSTAGRAM',
    type: 'REEL',
    scheduledDate: '24-06-2026',
    scheduledTime: '11:00 AM',
    editStatus: 'IN QUEUE',
    reviewStatus: 'PENDING',
    statusBadge: 'PENDING',
    rawAssetUrl: 'https://drive.google.com/raw-asset',
    finalOutputUrl: '',
    adminNotes: '',
    chats: []
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editTask) {
      setForm({ ...editTask });
    } else {
      setForm({
        ...defaultForm,
        code: `SYN${Math.floor(100 + Math.random() * 900)}`,
        assignee: members[0]?.name || 'Harshit'
      });
    }
  }, [editTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) return;
    onSaveTask({
      ...form,
      id: editTask ? editTask.id : `task_${Date.now()}`
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-50">
      <div className={`w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 md:p-8 relative shadow-2xl transition-all ${
        isEmber 
          ? 'bg-zinc-950 border-orange-500/30 text-white' 
          : (isDark ? 'bg-zinc-900 border-zinc-700 text-white' : 'bg-white border-zinc-200 text-zinc-900')
      }`}>
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-black italic tracking-tight mb-4">
          {editTask ? 'EDIT' : 'CREATE'} <span className="text-orange-500">TASK</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">TASK TITLE</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Intelexa AI Product Video"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">CODE</label>
              <input
                type="text"
                value={form.code}
                onChange={e => setForm({ ...form, code: e.target.value })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">ASSIGNEE</label>
              <select
                value={form.assignee}
                onChange={e => setForm({ ...form, assignee: e.target.value })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                {members.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.department})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">PRIORITY</label>
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">CATEGORY</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="CONTENT">CONTENT</option>
                <option value="DESIGN">DESIGN</option>
                <option value="TECH">TECH</option>
                <option value="GENERAL">GENERAL</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">PLATFORM</label>
              <input
                type="text"
                value={form.platform}
                onChange={e => setForm({ ...form, platform: e.target.value })}
                placeholder="e.g. INSTAGRAM"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">COLUMN</label>
              <select
                value={form.column}
                onChange={e => setForm({ ...form, column: e.target.value, statusBadge: e.target.value === 'COMPLETED' ? 'COMPLETE' : e.target.value === 'WORKING' ? 'IN PROGRESS' : 'PENDING' })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="PENDING">PENDING</option>
                <option value="WORKING">WORKING</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">SCHEDULED DATE</label>
              <input
                type="text"
                value={form.scheduledDate}
                onChange={e => setForm({ ...form, scheduledDate: e.target.value })}
                placeholder="e.g. 24-06-2026"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">SCHEDULED TIME</label>
              <input
                type="text"
                value={form.scheduledTime}
                onChange={e => setForm({ ...form, scheduledTime: e.target.value })}
                placeholder="e.g. 11:00 AM"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">RAW ASSET URL</label>
              <input
                type="url"
                value={form.rawAssetUrl}
                onChange={e => setForm({ ...form, rawAssetUrl: e.target.value })}
                placeholder="https://drive.google.com/..."
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">FINAL OUTPUT URL</label>
              <input
                type="url"
                value={form.finalOutputUrl}
                onChange={e => setForm({ ...form, finalOutputUrl: e.target.value })}
                placeholder="https://drive.google.com/..."
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">ADMIN NOTES / REMARKS</label>
            <textarea
              rows={2}
              value={form.adminNotes}
              onChange={e => setForm({ ...form, adminNotes: e.target.value })}
              placeholder="e.g. Task approved by Admin or changes requested..."
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all active:scale-98"
            >
              SAVE TASK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
