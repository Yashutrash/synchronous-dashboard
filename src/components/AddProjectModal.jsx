import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X } from 'lucide-react';

export default function AddProjectModal({ isOpen, onClose, onAddProject }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [name, setName] = useState('');
  const [type, setType] = useState('CUSTOM WEB APP');
  const [status, setStatus] = useState('IN PREP');
  const [executionLevel, setExecutionLevel] = useState(20);
  const [lead, setLead] = useState('Shash');
  const [budget, setBudget] = useState('$120,000');

  useEffect(() => {
    if (isOpen) {
      setName('');
      setType('CUSTOM WEB APP');
      setStatus('IN PREP');
      setExecutionLevel(20);
      setLead('Shash');
      setBudget('$120,000');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    onAddProject({
      id: `c_${Date.now()}`,
      name,
      type,
      status,
      executionLevel: Number(executionLevel) || 20,
      estCompletion: 'EST. TBD',
      budget,
      lead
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
          ADD <span className="text-orange-500">BRAND SYNC UNIT</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">CLIENT / BRAND NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. SEEME1, Orbit Studio"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">SERVICE / ECOSYSTEM TYPE</label>
            <input
              type="text"
              required
              value={type}
              onChange={e => setType(e.target.value)}
              placeholder="e.g. CUSTOM WEB APP, ENTERPRISE DIGITAL ECOSYSTEM"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">STATUS</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="IN PREP">IN PREP</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">INITIAL EXECUTION %</label>
              <input
                type="number"
                min="0"
                max="100"
                value={executionLevel}
                onChange={e => setExecutionLevel(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">PROJECT LEAD</label>
              <input
                type="text"
                value={lead}
                onChange={e => setLead(e.target.value)}
                placeholder="e.g. Shash"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">BUDGET</label>
              <input
                type="text"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                placeholder="e.g. $120,000"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all active:scale-98"
            >
              CREATE UNIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
