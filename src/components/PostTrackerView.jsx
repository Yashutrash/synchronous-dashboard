import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Calendar, Clock, ExternalLink, Plus, Filter, CheckCircle2, ChevronRight } from 'lucide-react';

export default function PostTrackerView({ 
  posts, 
  onOpenModal, 
  searchQuery = '' 
}) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [brandFilter, setBrandFilter] = useState('ALL');

  const filteredPosts = posts.filter(p => {
    const matchesSearch = p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.contentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.assignedTo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = brandFilter === 'ALL' || p.company === brandFilter;
    return matchesSearch && matchesBrand;
  });

  // Unique brands
  const brands = ['ALL', ...Array.from(new Set(posts.map(p => p.company)))];

  // Group by date/dayLabel
  const groupedByDate = filteredPosts.reduce((acc, post) => {
    if (!acc[post.dayLabel]) {
      acc[post.dayLabel] = {
        date: post.date,
        dayLabel: post.dayLabel,
        badge: post.badge,
        items: []
      };
    }
    acc[post.dayLabel].items.push(post);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Filter and Top Bar */}
      <div className={`p-4 rounded-3xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
        isEmber 
          ? 'bg-zinc-900/60 border-zinc-800' 
          : (isDark ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white border-zinc-200/80 shadow-sm')
      }`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mr-1">
            <Filter className="w-3.5 h-3.5" /> Brand:
          </span>
          {brands.slice(0, 7).map(b => (
            <button
              key={b}
              onClick={() => setBrandFilter(b)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                brandFilter === b
                  ? (isEmber 
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                      : (isDark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'))
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <button
          onClick={() => onOpenModal('track-post')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
            isEmber
              ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25'
              : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Track Post</span>
        </button>
      </div>

      {/* Date-Grouped Post Cards */}
      <div className="space-y-6">
        {Object.keys(groupedByDate).length === 0 ? (
          <div className="p-12 text-center text-zinc-400 font-medium">
            No scheduled posts found matching criteria.
          </div>
        ) : (
          Object.values(groupedByDate).map((group, idx) => {
            const uniqueBrandsCount = new Set(group.items.map(i => i.company)).size;

            return (
              <div
                key={idx}
                className={`rounded-3xl border overflow-hidden transition-all shadow-md ${
                  isEmber
                    ? 'bg-zinc-900/80 border-zinc-800'
                    : (isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200/80')
                }`}
              >
                {/* Header Banner (Identical to recording header) */}
                <div className={`p-4 md:px-6 flex flex-wrap items-center justify-between gap-3 ${
                  isEmber 
                    ? 'bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border-b border-zinc-800' 
                    : (isDark ? 'bg-zinc-800/80 border-b border-zinc-700/60' : 'bg-zinc-950 text-white')
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-sm border border-orange-500/30">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm md:text-base font-extrabold tracking-tight text-white">
                          {group.dayLabel}
                        </h2>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {group.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 font-medium">
                        {group.items.length} POSTS SCHEDULED • ACROSS {uniqueBrandsCount} BRANDS
                      </p>
                    </div>
                  </div>

                  <div className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase text-orange-400 bg-orange-500/10 border border-orange-500/30">
                    DATE: {group.date}
                  </div>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className={`border-b text-[10px] uppercase font-bold tracking-wider ${
                        isDark ? 'border-zinc-800 text-zinc-500' : 'border-zinc-100 text-zinc-400 bg-zinc-50/50'
                      }`}>
                        <th className="py-3 px-5">COMPANY / BRAND</th>
                        <th className="py-3 px-5">CONTENT ID & TITLE</th>
                        <th className="py-3 px-5">POSTING TIME</th>
                        <th className="py-3 px-5">TYPE</th>
                        <th className="py-3 px-5">ASSIGNED TO</th>
                        <th className="py-3 px-5">STATUS</th>
                        <th className="py-3 px-5 text-right">LIVE ASSET</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-medium">
                      {group.items.map((post) => (
                        <tr 
                          key={post.id}
                          className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors"
                        >
                          <td className="py-3.5 px-5 font-bold text-zinc-900 dark:text-white">
                            {post.company}
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-orange-500 dark:text-orange-400">
                              {post.contentId}
                            </div>
                            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 max-w-xs truncate">
                              {post.title}
                            </div>
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/30">
                              <Clock className="w-3 h-3" />
                              {post.time}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-bold tracking-wider uppercase text-[11px]">
                            {post.type}
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200/40 dark:border-blue-900/30">
                              {post.assignedTo}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              <CheckCircle2 className="w-3 h-3" />
                              {post.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <a
                              href={post.liveLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                            >
                              <span>LIVE LINK</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
