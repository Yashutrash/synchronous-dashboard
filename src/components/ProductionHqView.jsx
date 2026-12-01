import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Film, Plus, ExternalLink, Edit3, Trash2, Star, Filter } from 'lucide-react';

export default function ProductionHqView({ 
  reels, 
  onDeleteReel, 
  onOpenModal, 
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const categories = ['ALL', 'AI AND AUTOMATION', 'SOCIAL MEDIA', 'SEO OPTIMIZATION'];

  const filteredReels = reels.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'ALL' || r.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className={`p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black tracking-tight italic uppercase">
              PRODUCTION <span className="text-orange-500">REELS</span>
            </h1>
          </div>
          <p className="text-xs text-zinc-400 font-medium tracking-wider uppercase mt-0.5">
            MANAGE CATEGORIZED REELS AND VIDEOS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? (isEmber 
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                      : (isDark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'))
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}

          <button
            onClick={() => onOpenModal('add-reel')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
              isEmber
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25'
                : 'bg-orange-500 hover:bg-orange-600 text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ ADD REEL</span>
          </button>
        </div>
      </div>

      {/* Production Table */}
      <div className={`rounded-3xl border overflow-hidden transition-all shadow-md ${
        isEmber 
          ? 'bg-zinc-900/80 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80')
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b text-[10px] uppercase font-bold tracking-wider ${
                isDark ? 'border-zinc-800 text-zinc-500 bg-zinc-950/40' : 'border-zinc-100 text-zinc-400 bg-zinc-50/60'
              }`}>
                <th className="py-3.5 px-6">INDEX</th>
                <th className="py-3.5 px-6">TITLE</th>
                <th className="py-3.5 px-6">CATEGORY</th>
                <th className="py-3.5 px-6">FEATURED</th>
                <th className="py-3.5 px-6">VIDEO LINK</th>
                <th className="py-3.5 px-6">DESCRIPTION</th>
                <th className="py-3.5 px-6 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-medium">
              {filteredReels.map((reel) => (
                <tr 
                  key={reel.id}
                  className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="py-4 px-6 font-bold text-orange-500">
                    {reel.index}
                  </td>
                  <td className="py-4 px-6 font-bold text-zinc-900 dark:text-white max-w-xs">
                    {reel.title}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300 border border-orange-200/50 dark:border-orange-900/40">
                      {reel.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    {reel.featured ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 border border-amber-200/50 dark:border-amber-900/40">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>FEATURED</span>
                      </span>
                    ) : (
                      <span className="text-zinc-400">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <a
                      href={reel.videoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-4 px-6 text-zinc-500 dark:text-zinc-400 text-[11px] max-w-md truncate">
                    {reel.description || '-'}
                  </td>
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => onOpenModal('add-reel', reel)}
                        title="Edit reel"
                        className="p-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onDeleteReel(reel.id)}
                        title="Delete reel"
                        className="p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-zinc-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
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
