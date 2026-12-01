import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X, Calendar, Clock } from 'lucide-react';

export default function TrackPostModal({ isOpen, onClose, onAddPost }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [company, setCompany] = useState('BoxFox');
  const [contentId, setContentId] = useState('SYN50');
  const [scheduledDate, setScheduledDate] = useState('2026-06-18');
  const [postType, setPostType] = useState('Static Post');
  const [postingTime, setPostingTime] = useState('11:00 AM');

  if (!isOpen) return null;

  // Auto calculate day of week
  const getDayOfWeek = (dateStr) => {
    if (!dateStr) return 'Select Date to Auto-Fill Day';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { weekday: 'long' });
    } catch {
      return 'Select Date to Auto-Fill Day';
    }
  };

  const autoDay = getDayOfWeek(scheduledDate);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedDate = scheduledDate.split('-').reverse().join('-'); // dd-mm-yyyy
    const dayLabel = `${autoDay.toUpperCase()}, ${formattedDate}`;

    onAddPost({
      id: `post_${Date.now()}`,
      date: formattedDate,
      dayLabel,
      badge: 'JUNE-26',
      company,
      contentId,
      title: `${postType} for ${company}`,
      time: postingTime,
      type: postType.toUpperCase(),
      assignedTo: 'Vaishnavi',
      status: 'SCHEDULED',
      liveLink: 'https://instagram.com/sync'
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
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header (Exact typography from recording frame) */}
        <div className="mb-6">
          <h2 className="text-2xl font-black italic tracking-tight">
            TRACK<span className="text-orange-500">POST</span>
          </h2>
          <p className="text-[11px] font-extrabold tracking-wider text-zinc-400 uppercase mt-0.5">
            APPEND DIRECTLY TO GOOGLE SHEETS
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 text-[10px]">
                COMPANY NAME
              </label>
              <select
                value={company}
                onChange={e => setCompany(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              >
                <option value="BoxFox">BoxFox</option>
                <option value="Bworth">Bworth</option>
                <option value="Closet rush">Closet rush</option>
                <option value="EyeLoveYou">EyeLoveYou</option>
                <option value="Rym">Rym</option>
                <option value="Synchronous">Synchronous</option>
                <option value="Vegavruddhi">Vegavruddhi</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 text-[10px]">
                CONTENT ID
              </label>
              <input
                type="text"
                required
                value={contentId}
                onChange={e => setContentId(e.target.value)}
                placeholder="e.g. SYN100"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 text-[10px]">
                SCHEDULED DATE
              </label>
              <input
                type="date"
                required
                value={scheduledDate}
                onChange={e => setScheduledDate(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-orange-500 uppercase tracking-wider mb-1.5 text-[10px]">
                DAY (AUTO)
              </label>
              <div className={`w-full p-3 rounded-2xl border font-bold text-zinc-500 dark:text-zinc-400 ${
                isDark ? 'bg-zinc-900/50 border-zinc-800' : 'bg-zinc-100/70 border-zinc-200'
              }`}>
                {autoDay}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 text-[10px]">
                POST TYPE
              </label>
              <input
                type="text"
                required
                value={postType}
                onChange={e => setPostType(e.target.value)}
                placeholder="e.g. Static Post, Reel, Carousel"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 text-[10px]">
                POSTING TIME
              </label>
              <input
                type="text"
                required
                value={postingTime}
                onChange={e => setPostingTime(e.target.value)}
                placeholder="e.g. 11:00 AM"
                className={`w-full p-3 rounded-2xl border outline-none font-bold ${
                  isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all active:scale-98"
            >
              ADD TO POST TRACKER
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
