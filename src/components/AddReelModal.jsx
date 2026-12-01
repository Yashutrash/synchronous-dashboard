import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X } from 'lucide-react';

export default function AddReelModal({ isOpen, onClose, onAddReel, editReel = null }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const defaultForm = {
    index: 1,
    title: '',
    category: 'AI AND AUTOMATION',
    featured: false,
    videoLink: 'https://synchronous.digital/reels/new-reel',
    description: ''
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editReel) {
      setForm({ ...editReel });
    } else {
      setForm(defaultForm);
    }
  }, [editReel, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) return;
    onAddReel({
      ...form,
      id: editReel ? editReel.id : `r_${Date.now()}`
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-50">
      <div className={`w-full max-w-lg rounded-3xl border p-6 md:p-8 relative shadow-2xl transition-all ${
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
          {editReel ? 'EDIT' : 'ADD'} <span className="text-orange-500">PRODUCTION REEL</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">REEL TITLE</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Nike Air Max - Conceptual Video"
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">CATEGORY</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="AI AND AUTOMATION">AI AND AUTOMATION</option>
                <option value="SOCIAL MEDIA">SOCIAL MEDIA</option>
                <option value="SEO OPTIMIZATION">SEO OPTIMIZATION</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">INDEX PRIORITY</label>
              <input
                type="number"
                min="1"
                max="10"
                value={form.index}
                onChange={e => setForm({ ...form, index: Number(e.target.value) })}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">VIDEO LINK URL</label>
            <input
              type="url"
              required
              value={form.videoLink}
              onChange={e => setForm({ ...form, videoLink: e.target.value })}
              placeholder="https://..."
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-1 text-[10px]">DESCRIPTION</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Brief summary of creative concepts and visual treatment..."
              className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
              }`}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="featured"
              checked={form.featured}
              onChange={e => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 rounded text-orange-500 cursor-pointer"
            />
            <label htmlFor="featured" className="text-xs font-bold text-zinc-400 cursor-pointer">
              Mark as Featured Reel ★
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all active:scale-98"
            >
              SAVE REEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
