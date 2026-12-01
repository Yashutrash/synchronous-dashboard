import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X } from 'lucide-react';

export default function AddMemberModal({ isOpen, onClose, onAddMember }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('DIGITAL MARKETING');

  useEffect(() => {
    if (isOpen) {
      setName('');
      setEmail('');
      setDepartment('DIGITAL MARKETING');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    const initials = name.charAt(0).toUpperCase();
    const colors = ['bg-orange-500', 'bg-blue-600', 'bg-purple-600', 'bg-rose-500', 'bg-emerald-600', 'bg-amber-600'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    onAddMember({
      id: `m_${Date.now()}`,
      name,
      email,
      department,
      performanceRate: 50,
      activeTasks: 0,
      score: 0,
      avatar: initials,
      avatarBg: randomColor,
      tasks: []
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-50">
      <div className={`w-full max-w-md rounded-3xl border p-6 md:p-8 relative shadow-2xl transition-all ${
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
          ADD <span className="text-orange-500">TEAM MEMBER</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">FULL NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Yash Bansal"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">EMAIL ADDRESS</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="e.g. yash@synchronous.com"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">DEPARTMENT</label>
            <select
              value={department}
              onChange={e => setDepartment(e.target.value)}
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            >
              <option value="TECH">TECH</option>
              <option value="DIGITAL MARKETING">DIGITAL MARKETING</option>
              <option value="CONTENT">CONTENT</option>
              <option value="OPERATIONS">OPERATIONS</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all active:scale-98"
            >
              ADD MEMBER
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
