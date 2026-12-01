import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Settings, 
  Plus, 
  ArrowUpRight, 
  Upload, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Check, 
  Trash2, 
  Pin, 
  MessageSquare, 
  ExternalLink,
  Flame,
  Clock,
  Sparkles,
  Calendar,
  Users,
  CheckSquare,
  Film,
  Briefcase,
  TrendingUp,
  UserCheck,
  Coffee,
  Play,
  Eye,
  Star,
  Edit3
} from 'lucide-react';

export default function EmberApp({ 
  tasks, 
  onUpdateTaskColumn, 
  onOpenTaskModal,
  onDeleteTask,
  posts, 
  onOpenPostModal,
  members, 
  attendance, 
  onToggleAttendance,
  reels,
  onDeleteReel,
  timeOffList,
  onUpdateTimeOffStatus,
  onAddLeaveRequest,
  clients,
  onOpenClientModal,
  onOpenReelModal,
  onOpenMemberModal,
  onDeleteMember,
  onOpenChat
}) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeDay, setActiveDay] = useState('Mon, 30');
  const [showSchedulePopup, setShowSchedulePopup] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [taskColumnFilter, setTaskColumnFilter] = useState('ALL');
  const [taskPriorityFilter, setTaskPriorityFilter] = useState('ALL');
  const [brandFilter, setBrandFilter] = useState('ALL');
  const [reelCategoryFilter, setReelCategoryFilter] = useState('ALL');
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveForm, setLeaveForm] = useState({ user: 'VAASU', from: '', to: '', days: 1, reason: '' });

  // Client project execution levels with interactive +10% progress
  const [clientUnits, setClientUnits] = useState(clients);

  // Sync clientUnits when clients prop changes
  React.useEffect(() => {
    setClientUnits(clients);
  }, [clients]);

  const handleIncreaseClientProgress = (id) => {
    setClientUnits(prev => prev.map(c => {
      if (c.id === id) {
        const next = Math.min(100, c.executionLevel + 10);
        return { ...c, executionLevel: next, status: next === 100 ? 'COMPLETED' : 'ACTIVE' };
      }
      return c;
    }));
  };

  const handleCreateLeaveSubmit = (e) => {
    e.preventDefault();
    if (!leaveForm.user || !leaveForm.from || !leaveForm.to) return;
    onAddLeaveRequest({
      id: `to_${Date.now()}`,
      user: leaveForm.user.toUpperCase(),
      from: leaveForm.from,
      to: leaveForm.to,
      days: Number(leaveForm.days) || 1,
      reason: leaveForm.reason || 'Personal leave',
      status: 'PENDING'
    });
    setLeaveForm({ user: 'VAASU', from: '', to: '', days: 1, reason: '' });
    setShowLeaveForm(false);
  };

  const tabs = [
    'Overview', 
    'Team', 
    'Tasks', 
    'Post Tracker', 
    'Time Off', 
    'Production HQ', 
    'Brand Sync', 
    'Attendance'
  ];

  const pendingCount = tasks.filter(t => t.column === 'PENDING').length;
  const completedCount = tasks.filter(t => t.column === 'COMPLETED').length;

  // Filter tasks
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesColumn = taskColumnFilter === 'ALL' || t.column === taskColumnFilter;
    const matchesPriority = taskPriorityFilter === 'ALL' || t.priority === taskPriorityFilter;
    return matchesSearch && matchesColumn && matchesPriority;
  });

  // Filter members
  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter posts
  const filteredPosts = posts.filter(p => {
    const matchesSearch = p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.contentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = brandFilter === 'ALL' || p.company === brandFilter;
    return matchesSearch && matchesBrand;
  });

  // Unique brands
  const brands = ['ALL', ...Array.from(new Set(posts.map(p => p.company)))];

  // Filter reels
  const filteredReels = reels.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = reelCategoryFilter === 'ALL' || r.category === reelCategoryFilter;
    return matchesSearch && matchesCat;
  });

  // Filter clients
  const filteredClients = clientUnits.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lead.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#0d0e12] text-white min-h-[850px] flex flex-col justify-between">
      <div>
        {/* Top Header Bar (Exact match to niggamarda.mp4) */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Brand Pill */}
          <div 
            onClick={() => setActiveTab('Overview')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#181920] border border-white/5 text-sm font-bold shadow-md cursor-pointer hover:border-[#ff5722]/30 transition-all"
          >
            <span className="text-[#ff5722] text-base font-black">✦</span>
            <span>Ember</span>
            <span className="text-[10px] uppercase font-bold text-zinc-500 bg-[#121318] px-2 py-0.5 rounded-full border border-white/5">Ops</span>
          </div>

          {/* Center Pill Segmented Navigation (Exact from video) */}
          <nav className="flex items-center p-1 rounded-full bg-[#16171d] border border-white/5 shadow-inner overflow-x-auto no-scrollbar max-w-full">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-zinc-950 font-bold shadow-md scale-100'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenTaskModal()}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#ff5722] hover:bg-[#e64a19] text-white shadow-md shadow-[#ff5722]/20 flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Task</span>
            </button>

            {/* Sun/Moon Slider */}
            <div className="flex items-center p-1 rounded-full bg-[#16171d] border border-white/5">
              <span className="w-5 h-5 flex items-center justify-center text-xs text-zinc-500">☼</span>
              <span className="w-6 h-6 rounded-full bg-white text-zinc-950 flex items-center justify-center text-xs font-bold shadow-sm">☾</span>
            </div>

            {/* Bell button */}
            <button className="relative w-9 h-9 rounded-full bg-[#16171d] border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
            </button>

            {/* Avatar */}
            <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/10 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                alt="Admin" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* =================================================== */}
        {/* VIEW 1: EMBER OVERVIEW (Exact Cards from Video)     */}
        {/* =================================================== */}
        {activeTab === 'Overview' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            {/* Search and Top 3 Big Metrics */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              {/* Giant Search Pill */}
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search something..."
                  className="bg-transparent text-2xl sm:text-3xl font-normal tracking-tight text-white placeholder-zinc-500 outline-none w-full sm:w-80"
                />
                <button className="w-10 h-10 rounded-full bg-[#1c1d25] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors shadow-md shrink-0">
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {/* 3 Large Stat Metrics (Synchronous operations data) */}
              <div className="flex items-center gap-8 sm:gap-12">
                <div>
                  <div className="text-[11px] text-zinc-400 font-medium">Pending Tasks</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-3xl font-extrabold text-white">{pendingCount}</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#14291f] text-[#22c55e] border border-[#22c55e]/20">+18%</span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-zinc-400 font-medium">Fleet Capacity</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-3xl font-extrabold text-white">{members.length} Units</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#14291f] text-[#22c55e] border border-[#22c55e]/20">Active</span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-zinc-400 font-medium">Completed Tasks</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-3xl font-extrabold text-white">{completedCount}</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#14291f] text-[#22c55e] border border-[#22c55e]/20">+12%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Row: 4 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              {/* Card 1: Integrations Tools (Semi-circle Gauge) - 4 cols */}
              <div className="lg:col-span-4 p-5 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-bold text-white">Automation & Tools</h2>
                    <button 
                      onClick={() => onOpenTaskModal()}
                      className="w-6 h-6 rounded-full bg-[#1f2029] flex items-center justify-center text-zinc-400 hover:text-white"
                      title="New Task"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-[11px] text-zinc-400">Avg Response Time:</div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-extrabold text-white">368</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#14291f] text-[#22c55e] border border-[#22c55e]/20">👍 Fast</span>
                  </div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Second</div>

                  {/* SVG Semi-Circle Gauge Chart */}
                  <div className="relative flex items-center justify-center py-2">
                    <svg className="w-48 h-24" viewBox="0 0 200 100">
                      <path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        fill="none"
                        stroke="#262835"
                        strokeWidth="24"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 20 100 A 80 80 0 0 1 110 25"
                        fill="none"
                        stroke="#ff5722"
                        strokeWidth="24"
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_12px_rgba(255,87,34,0.6)]"
                      />
                      <polygon points="100,85 108,45 100,35 92,45" fill="#ffffff" />
                      <circle cx="100" cy="85" r="7" fill="#ffffff" />
                    </svg>
                  </div>
                </div>

                {/* Bottom App Notification Badges */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                  <div className="relative w-8 h-8 rounded-full bg-[#1f2029] flex items-center justify-center text-xs">
                    💬
                    <span className="absolute -top-1 -right-1 px-1 rounded-full text-[8px] font-bold bg-[#f43f5e] text-white">10</span>
                  </div>
                  <div className="relative w-8 h-8 rounded-full bg-[#1f2029] flex items-center justify-center text-xs">
                    ✈
                    <span className="absolute -top-1 -right-1 px-1 rounded-full text-[8px] font-bold bg-[#f43f5e] text-white">8</span>
                  </div>
                  <div className="relative w-8 h-8 rounded-full bg-[#1f2029] flex items-center justify-center text-xs">
                    🎮
                    <span className="absolute -top-1 -right-1 px-1 rounded-full text-[8px] font-bold bg-[#f43f5e] text-white">4</span>
                  </div>
                  {/* Slack Application Pill */}
                  <div className="flex-1 flex items-center justify-between px-3 py-1.5 rounded-full bg-[#1a1b23] border border-white/5 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-amber-400 font-bold">#</span>
                      <span className="font-semibold text-white">Synchronous Slack</span>
                    </div>
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#f43f5e] text-white">16</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Manage Quotes / Track Post (Radiant Orange Card) - 3 cols */}
              <div className="lg:col-span-3 p-6 rounded-3xl bg-gradient-to-b from-[#ff6026] via-[#f75217] to-[#e64a19] text-white shadow-xl shadow-[#ff5722]/20 flex flex-col justify-between min-h-[260px] relative overflow-hidden group">
                <div>
                  <div className="flex items-start justify-between">
                    <h2 className="text-xl font-bold leading-tight">
                      Schedule <br />Posts
                    </h2>
                    <button 
                      onClick={() => setActiveTab('Post Tracker')}
                      className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                      title="View all posts"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4">
                    <button 
                      onClick={() => onOpenPostModal()}
                      className="px-4 py-2 rounded-full text-xs font-bold bg-white text-zinc-950 shadow-md hover:bg-zinc-100 transition-all active:scale-95 flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Track Post</span>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-5xl font-black tracking-tight">{posts.length}</div>
                  <div className="text-xs text-white/80 font-medium mt-1">Scheduled across 7 brands</div>
                </div>

                <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              </div>

              {/* Card 3: Meeting & Tactical Notes - 2.5 cols */}
              <div className="lg:col-span-2.5 p-5 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-white">Tactical Notes</h2>
                    <button 
                      onClick={() => setActiveTab('Time Off')}
                      className="w-6 h-6 rounded-full bg-[#1f2029] flex items-center justify-center text-zinc-400 hover:text-white"
                      title="View Time Off"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#191b24] border border-white/5 space-y-2">
                    <div className="text-[10px] text-zinc-500 font-semibold">2h ago</div>
                    <div className="text-xs font-bold text-white leading-snug">
                      Brainstorming for Intelexa AI Reel & Cutoffs
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
                      <span>Harshit • SYN96</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-zinc-500 text-center pt-2">
                  All systems operational • 99.9%
                </div>
              </div>

              {/* Card 4: Most Clients by Country - 2.5 cols */}
              <div className="lg:col-span-2.5 p-5 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs font-bold text-white">Active Brand Assets</h2>
                    <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                  </div>

                  <div className="h-24 w-full flex items-center justify-center relative my-2">
                    <svg className="w-full h-full opacity-30" viewBox="0 0 100 60">
                      <path d="M 10 30 Q 30 10 50 30 T 90 30" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M 20 50 Q 50 20 80 50" fill="none" stroke="#ff5722" strokeWidth="2" />
                      <circle cx="50" cy="30" r="4" fill="#ff5722" />
                      <circle cx="75" cy="45" r="3" fill="#ffffff" />
                    </svg>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <span className="text-2xl font-black text-white">{clientUnits.length}</span>
                      <span className="text-[10px] text-zinc-400 block -mt-1">Synced Brands</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('Brand Sync')}
                    className="w-7 h-7 rounded-full bg-white text-zinc-950 flex items-center justify-center text-xs font-bold"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row: 2 Cards (Project Deals / Velocity & Meeting Schedule) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Project Deliverables Striped Bar Chart (6 cols) */}
              <div className="lg:col-span-6 p-6 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-white cursor-pointer">
                    <span>Deliverable Velocity</span>
                    <span className="text-xs text-zinc-400">▾</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1a1b23] border border-white/5 text-zinc-300 flex items-center gap-1.5 cursor-pointer">
                      <span>Last 7 months</span>
                      <span className="text-[10px] text-zinc-500">▾</span>
                    </div>
                    <button className="w-7 h-7 rounded-full bg-[#1a1b23] border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white">
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Striped Diagonal Bars Chart (Exact from video) */}
                <div className="h-56 flex items-end justify-between gap-3 pt-6 relative">
                  <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-zinc-600 font-mono pointer-events-none">
                    <span>250</span>
                    <span>200</span>
                    <span>150</span>
                    <span>100</span>
                    <span>50</span>
                    <span>0</span>
                  </div>

                  <div className="w-full pl-8 flex items-end justify-between gap-2.5 h-full">
                    {[
                      { month: 'Jun', value: 80, active: false },
                      { month: 'Jul', value: 110, active: false },
                      { month: 'Aug', value: 95, active: false },
                      { month: 'Sept', value: 230, active: true },
                      { month: 'Oct', value: 65, active: false },
                      { month: 'Nov', value: 45, active: false },
                      { month: 'Dec', value: 120, active: false },
                    ].map((b, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        {b.active && (
                          <div className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#1a1b24] border border-[#ff5722]/50 text-white shadow-lg mb-1 animate-bounce">
                            230 SYN
                          </div>
                        )}
                        <div className="w-full max-w-[42px] rounded-full flex flex-col justify-end p-0.5 h-44">
                          <div
                            className={`w-full rounded-2xl transition-all duration-500 ${
                              b.active
                                ? 'bg-[#ff5722] shadow-[0_0_20px_rgba(255,87,34,0.5)]'
                                : (b.value > 0 ? 'bg-stripes bg-[#1f212c]' : 'border border-dashed border-zinc-800')
                            }`}
                            style={{ height: b.value > 0 ? `${(b.value / 250) * 100}%` : '8px' }}
                          />
                        </div>
                        <span className={`text-xs font-semibold ${b.active ? 'text-white font-bold' : 'text-zinc-500'}`}>
                          {b.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Meeting & Content Schedule Interactive (6 cols) */}
              <div className="lg:col-span-6 p-6 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl relative">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-white">Broadcast Schedule</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400 font-medium">November 2026</span>
                    <button 
                      onClick={() => onOpenPostModal()}
                      className="w-6 h-6 rounded-full bg-[#1f2029] flex items-center justify-center text-zinc-400 hover:text-white"
                      title="Add Post"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Day selector row */}
                <div className="flex items-center justify-between gap-1 py-2 mb-4 border-b border-white/5">
                  <button className="text-zinc-500 hover:text-white p-1">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {['Sat, 28', 'Sun, 29', 'Mon, 30', 'Tue, 1', 'Wed, 2', 'Thu, 3', 'Fri, 4', 'Sat, 5'].map(day => (
                    <button
                      key={day}
                      onClick={() => setActiveDay(day)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                        activeDay === day
                          ? 'bg-white text-zinc-950 font-bold shadow-md'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                  <button className="text-zinc-500 hover:text-white p-1">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Time Grid with Meeting Nodes */}
                <div className="space-y-4 py-2">
                  {['8 AM', '12 PM', '5 PM'].map((timeSlot) => (
                    <div key={timeSlot} className="flex items-center gap-4">
                      <span className="w-12 text-[11px] font-mono text-zinc-500">{timeSlot}</span>
                      <div className="flex-1 flex items-center justify-between gap-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                              timeSlot === '12 PM' && i === 2
                                ? 'bg-[#ff5722] text-white shadow-lg shadow-[#ff5722]/40 scale-105'
                                : (timeSlot === '12 PM' && i === 1 ? 'bg-[#4a2e22]' : 'border border-dashed border-zinc-800')
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Floating Post / Meeting Popup Card (Exact from video) */}
                {showSchedulePopup && (
                  <div className="absolute right-12 top-24 z-20 w-80 p-5 rounded-3xl bg-[#232532] border border-white/10 shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-200">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-sm text-white">Upcoming Today's Broadcast</h3>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ff5722] text-white">
                            BoxFox • SYN35
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            🕒 11:00 AM
                          </span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setShowSchedulePopup(false)}
                        className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&q=80" className="w-6 h-6 rounded-full ring-2 ring-[#232532]" />
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&q=80" className="w-6 h-6 rounded-full ring-2 ring-[#232532]" />
                          <span className="w-6 h-6 rounded-full bg-zinc-700 text-[9px] font-bold flex items-center justify-center ring-2 ring-[#232532]">+2</span>
                        </div>
                        <a 
                          href="https://instagram.com/p/syn35" 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-[10px] text-zinc-300 hover:underline"
                        >
                          Grab quality, deliver impact
                        </a>
                      </div>

                      <button 
                        onClick={() => onOpenPostModal()}
                        className="w-7 h-7 rounded-full bg-white text-zinc-950 flex items-center justify-center text-xs font-bold hover:scale-105 transition-transform"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 2: TEAM MANAGEMENT (From Recording)             */}
        {/* =================================================== */}
        {activeTab === 'Team' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Team Members</h1>
                <p className="text-xs text-zinc-400 mt-1">8 units • Performance rates & task distribution</p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Filter team..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="px-3 py-1.5 rounded-full bg-[#181920] border border-white/5 text-xs text-white placeholder-zinc-500 outline-none w-48"
                />
                <button
                  onClick={onOpenMemberModal}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white text-zinc-950 shadow-md hover:bg-zinc-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Member</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMembers.map((m) => (
                <div 
                  key={m.id}
                  className="p-6 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl hover:border-[#ff5722]/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg text-white shadow-md ${m.avatarBg}`}>
                          {m.avatar}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-base leading-tight text-white">{m.name}</h3>
                          <p className="text-xs text-zinc-400 font-medium truncate max-w-[170px]">{m.email}</p>
                          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#182136] text-[#38bdf8] border border-[#38bdf8]/20">
                            {m.department}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onOpenTaskModal({ assignee: m.name })}
                          className="p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
                          title="Assign Task"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteMember(m.id)}
                          className="p-1.5 rounded-xl text-zinc-500 hover:text-rose-500 hover:bg-rose-950/30"
                          title="Delete Member"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Performance Rate */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                        <span className="text-zinc-500 uppercase tracking-wider text-[10px]">Performance Rate</span>
                        <span className="text-[#ff5722] font-mono">{m.performanceRate}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#1c1d25] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#ff5722] transition-all duration-500"
                          style={{ width: `${m.performanceRate}%` }}
                        />
                      </div>
                    </div>

                    {/* Active & Score Boxes */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 rounded-2xl bg-[#191b24] border border-white/5">
                        <span className="text-[10px] font-semibold text-zinc-500 uppercase block mb-1">Active</span>
                        <span className="text-xl font-extrabold text-white">{m.activeTasks}</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#191b24] border border-white/5">
                        <span className="text-[10px] font-semibold text-zinc-500 uppercase block mb-1">Score</span>
                        <span className="text-xl font-extrabold text-[#22c55e]">{m.score}</span>
                      </div>
                    </div>

                    {/* Recent tasks list */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Recent Tasks</span>
                      {m.tasks.slice(0, 2).map((t, idx) => (
                        <div key={idx} className="p-2 rounded-xl bg-[#1a1b24] text-xs flex items-center justify-between">
                          <div className="truncate">
                            <span className="font-semibold text-white truncate">{t.title}</span>
                            <span className="text-[10px] text-zinc-500 ml-1">({t.id})</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#14291f] text-[#22c55e]">
                            {t.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 3: TASKS KANBAN (From Recording)               */}
        {/* =================================================== */}
        {activeTab === 'Tasks' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Tasks Board</h1>
                <p className="text-xs text-zinc-400 mt-1">Pending, Working, and Completed task flows</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="px-3 py-1.5 rounded-full bg-[#181920] border border-white/5 text-xs text-white placeholder-zinc-500 outline-none w-40"
                />

                <div className="flex items-center p-1 rounded-full bg-[#16171d] border border-white/5">
                  {['ALL', 'PENDING', 'WORKING', 'COMPLETED'].map(c => (
                    <button
                      key={c}
                      onClick={() => setTaskColumnFilter(c)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        taskColumnFilter === c ? 'bg-white text-zinc-950 font-bold shadow-md' : 'text-zinc-400'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 text-xs">
                  {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map(p => (
                    <button
                      key={p}
                      onClick={() => setTaskPriorityFilter(p)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        taskPriorityFilter === p ? 'bg-zinc-700 text-white font-bold' : 'text-zinc-500 hover:text-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => onOpenTaskModal()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#ff5722] hover:bg-[#e64a19] text-white shadow-lg shadow-[#ff5722]/30 active:scale-95 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Task</span>
                </button>
              </div>
            </div>

            {/* Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {['PENDING', 'WORKING', 'COMPLETED']
                .filter(c => taskColumnFilter === 'ALL' || taskColumnFilter === c)
                .map((col) => {
                  const colTasks = filteredTasks.filter(t => t.column === col);
                  return (
                    <div key={col} className="p-5 rounded-3xl bg-[#14151b] border border-white/5 space-y-4 min-h-[500px]">
                      <div className="flex items-center justify-between pb-3 border-b border-white/5">
                        <span className="text-xs font-bold tracking-wider text-zinc-400 uppercase">{col}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1f2029] text-white">
                          {colTasks.length}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {colTasks.length === 0 ? (
                          <div className="p-8 text-center text-xs text-zinc-500 italic">No tasks in this column</div>
                        ) : (
                          colTasks.map((t) => (
                            <div 
                              key={t.id}
                              className="p-5 rounded-2xl bg-[#1a1b24] border border-white/5 hover:border-[#ff5722]/40 transition-all space-y-3 group"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-extrabold text-sm text-white">{t.title}</h3>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[11px] font-bold text-zinc-400 uppercase">{t.assignee}</span>
                                    <span className="text-[10px] font-mono text-zinc-500 bg-zinc-800 px-1.5 py-0.2 rounded">{t.code}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                                    t.priority === 'HIGH' ? 'bg-rose-950 text-rose-300' : t.priority === 'MEDIUM' ? 'bg-amber-950 text-amber-300' : 'bg-zinc-800 text-zinc-400'
                                  }`}>
                                    {t.priority}
                                  </span>
                                  <button
                                    onClick={() => onOpenTaskModal(t)}
                                    className="p-1 rounded text-zinc-500 hover:text-white"
                                    title="Edit Task"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={() => onDeleteTask(t.id)}
                                    className="p-1 rounded text-zinc-500 hover:text-rose-400"
                                    title="Delete Task"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>

                              {/* Details box */}
                              <div className="p-3 rounded-xl bg-[#13141c] text-[11px] space-y-1.5 text-zinc-400">
                                <div className="flex items-center gap-3">
                                  {t.rawAssetUrl && (
                                    <a href={t.rawAssetUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline flex items-center gap-1 font-semibold">
                                      <span>RAW ASSET</span>
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                  )}
                                  {t.finalOutputUrl && (
                                    <a href={t.finalOutputUrl} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline flex items-center gap-1 font-semibold">
                                      <span>FINAL OUTPUT</span>
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                  )}
                                </div>
                                <div>SCHEDULED: <strong className="text-zinc-200">{t.scheduledDate}</strong> at <strong className="text-zinc-200">{t.scheduledTime}</strong></div>
                                {t.adminNotes && (
                                  <div className="italic text-zinc-400 border-l border-[#ff5722] pl-2 mt-1 text-[10px]">
                                    "{t.adminNotes}"
                                  </div>
                                )}
                              </div>

                              {/* Actions */}
                              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                <button
                                  onClick={() => onOpenChat(t)}
                                  className="flex items-center gap-1 text-[11px] font-bold text-purple-400 hover:text-purple-300"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                  <span>CHAT ({t.chats ? t.chats.length : 0})</span>
                                </button>

                                <div className="flex items-center gap-1.5">
                                  {col === 'PENDING' && (
                                    <button
                                      onClick={() => onUpdateTaskColumn(t.id, 'WORKING')}
                                      className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-600 hover:bg-blue-700 text-white"
                                    >
                                      START
                                    </button>
                                  )}
                                  {col !== 'COMPLETED' && (
                                    <button
                                      onClick={() => onUpdateTaskColumn(t.id, 'COMPLETED')}
                                      className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#22c55e] hover:bg-emerald-600 text-white"
                                    >
                                      DONE
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 4: POST TRACKER (Content Schedule)             */}
        {/* =================================================== */}
        {activeTab === 'Post Tracker' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Post Tracker</h1>
                <p className="text-xs text-zinc-400 mt-1">Calendar schedule grouped by broadcast dates</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {brands.map(b => (
                  <button
                    key={b}
                    onClick={() => setBrandFilter(b)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      brandFilter === b ? 'bg-white text-zinc-950 font-bold' : 'bg-[#181920] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {b}
                  </button>
                ))}

                <button
                  onClick={() => onOpenPostModal()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#ff5722] hover:bg-[#e64a19] text-white shadow-lg shadow-[#ff5722]/30 ml-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Track Post</span>
                </button>
              </div>
            </div>

            {/* Grouped Day Tables */}
            <div className="space-y-6">
              {['MONDAY, 15-06-2026', 'TUESDAY, 16-06-2026'].map((day) => {
                const dayPosts = filteredPosts.filter(p => p.dayLabel === day || p.date.includes(day.includes('15') ? '15' : '16'));
                return (
                  <div key={day} className="rounded-3xl bg-[#14151b] border border-white/5 overflow-hidden shadow-xl">
                    <div className="p-5 flex items-center justify-between border-b border-white/5 bg-[#191b24]">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-[#ff5722]" />
                        <h2 className="text-sm font-extrabold text-white">{day}</h2>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ff5722]/20 text-[#ff5722]">JUNE-26</span>
                      </div>
                      <span className="text-xs font-mono text-zinc-400">{dayPosts.length} POSTS SCHEDULED</span>
                    </div>

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/5 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                          <th className="py-3.5 px-6">Company / Brand</th>
                          <th className="py-3.5 px-6">Content ID & Title</th>
                          <th className="py-3.5 px-6">Posting Time</th>
                          <th className="py-3.5 px-6">Type</th>
                          <th className="py-3.5 px-6">Assigned To</th>
                          <th className="py-3.5 px-6">Status</th>
                          <th className="py-3.5 px-6 text-right">Live Asset</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-medium">
                        {dayPosts.map((post) => (
                          <tr key={post.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-4 px-6 font-bold text-white">{post.company}</td>
                            <td className="py-4 px-6">
                              <span className="font-bold text-[#ff5722]">{post.contentId}</span>
                              <div className="text-[11px] text-zinc-400">{post.title}</div>
                            </td>
                            <td className="py-4 px-6 font-mono text-zinc-300">🕒 {post.time}</td>
                            <td className="py-4 px-6 font-bold uppercase text-[10px]">{post.type}</td>
                            <td className="py-4 px-6">
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#182136] text-[#38bdf8]">
                                {post.assignedTo}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#14291f] text-[#22c55e]">
                                {post.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <a
                                href={post.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 rounded-full text-xs font-bold bg-white text-zinc-950 inline-flex items-center gap-1 shadow-sm hover:bg-zinc-200 transition-colors"
                              >
                                <span>Live Link</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 5: TIME OFF HQ (From Recording)                */}
        {/* =================================================== */}
        {activeTab === 'Time Off' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Time Off Requests</h1>
                <p className="text-xs text-zinc-400 mt-1">Review team leaves, approvals, and status tracking</p>
              </div>

              <button
                onClick={() => setShowLeaveForm(prev => !prev)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white text-zinc-950 shadow-md hover:bg-zinc-200"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{showLeaveForm ? 'Close Form' : 'Request Leave'}</span>
              </button>
            </div>

            {/* Leave Request Form */}
            {showLeaveForm && (
              <form onSubmit={handleCreateLeaveSubmit} className="p-6 rounded-3xl bg-[#14151b] border border-[#ff5722]/30 space-y-4">
                <h3 className="font-bold text-sm text-white">Submit New Leave Request</h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-zinc-400 mb-1 text-[10px]">MEMBER</label>
                    <select
                      value={leaveForm.user}
                      onChange={e => setLeaveForm({ ...leaveForm, user: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-[#191b24] border border-white/10 text-white outline-none"
                    >
                      {members.map(m => (
                        <option key={m.id} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 mb-1 text-[10px]">FROM</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.from}
                      onChange={e => setLeaveForm({ ...leaveForm, from: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-[#191b24] border border-white/10 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 mb-1 text-[10px]">TO</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.to}
                      onChange={e => setLeaveForm({ ...leaveForm, to: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-[#191b24] border border-white/10 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 mb-1 text-[10px]">DAYS</label>
                    <input
                      type="number"
                      min="1"
                      value={leaveForm.days}
                      onChange={e => setLeaveForm({ ...leaveForm, days: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl bg-[#191b24] border border-white/10 text-white outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 text-[10px]">REASON</label>
                  <input
                    type="text"
                    placeholder="e.g. Medical reason, exam schedule, personal"
                    value={leaveForm.reason}
                    onChange={e => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#191b24] border border-white/10 text-white outline-none text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-bold bg-[#ff5722] hover:bg-[#e64a19] text-white shadow-md"
                >
                  Submit Leave
                </button>
              </form>
            )}

            <div className="space-y-4">
              {timeOffList.map((item) => (
                <div key={item.id} className="p-6 rounded-3xl bg-[#14151b] border border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-purple-950/60 text-purple-400 flex items-center justify-center font-bold">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-white">{item.user}</h3>
                        <p className="text-xs text-zinc-400">{item.from} – {item.to} • {item.days} Days</p>
                      </div>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.status === 'APPROVED' ? 'bg-[#14291f] text-[#22c55e]' : item.status === 'PENDING' ? 'bg-[#332a18] text-[#fbbf24]' : 'bg-rose-950 text-rose-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#191b24] text-xs italic text-zinc-300">
                    "{item.reason}"
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'APPROVED')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        item.status === 'APPROVED' ? 'bg-[#22c55e] text-white shadow-md' : 'border border-[#22c55e]/40 text-[#22c55e] hover:bg-[#22c55e]/10'
                      }`}
                    >
                      APPROVE
                    </button>
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'PENDING')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        item.status === 'PENDING' ? 'bg-amber-500 text-white shadow-md' : 'border border-amber-500/40 text-amber-500 hover:bg-amber-500/10'
                      }`}
                    >
                      SET PENDING
                    </button>
                    <button
                      onClick={() => onUpdateTimeOffStatus(item.id, 'REJECTED')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        item.status === 'REJECTED' ? 'bg-rose-600 text-white shadow-md' : 'border border-rose-500/40 text-rose-500 hover:bg-rose-500/10'
                      }`}
                    >
                      ✕ REJECTED
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 6: PRODUCTION HQ (Reels & Videos)              */}
        {/* =================================================== */}
        {activeTab === 'Production HQ' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Production Reels</h1>
                <p className="text-xs text-zinc-400 mt-1">Manage categorized reels and conceptual videos</p>
              </div>

              <div className="flex items-center gap-2">
                {['ALL', 'AI AND AUTOMATION', 'SOCIAL MEDIA', 'SEO OPTIMIZATION'].map(c => (
                  <button
                    key={c}
                    onClick={() => setReelCategoryFilter(c)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      reelCategoryFilter === c ? 'bg-white text-zinc-950 font-bold' : 'bg-[#181920] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}

                <button
                  onClick={onOpenReelModal}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#ff5722] hover:bg-[#e64a19] text-white shadow-lg shadow-[#ff5722]/30 ml-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ ADD REEL</span>
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-[#14151b] border border-white/5 overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Index</th>
                    <th className="py-4 px-6">Title</th>
                    <th className="py-4 px-6">Category</th>
                    <th className="py-4 px-6">Featured</th>
                    <th className="py-4 px-6">Video Link</th>
                    <th className="py-4 px-6">Description</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {filteredReels.map((r) => (
                    <tr key={r.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 font-bold text-[#ff5722]">{r.index}</td>
                      <td className="py-4 px-6 font-bold text-white max-w-xs">{r.title}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#331c14] text-[#ff5722] border border-[#ff5722]/30">
                          {r.category}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {r.featured ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-950/60 text-amber-300">
                            <Star className="w-3 h-3 fill-amber-300" />
                            <span>FEATURED</span>
                          </span>
                        ) : '-'}
                      </td>
                      <td className="py-4 px-6">
                        <a href={r.videoLink} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline flex items-center gap-1 font-semibold">
                          <span>Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-4 px-6 text-zinc-400 max-w-sm truncate">{r.description}</td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => onDeleteReel(r.id)}
                          className="p-1 rounded text-zinc-500 hover:text-rose-400"
                          title="Delete Reel"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 7: BRAND SYNC MATRIX (Projects & Clients)      */}
        {/* =================================================== */}
        {activeTab === 'Brand Sync' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-white">Brand Sync Matrix</h1>
                <p className="text-xs text-zinc-400 mt-1">Active project surveillance and execution metrics</p>
              </div>

              <button
                onClick={onOpenClientModal}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white text-zinc-950 shadow-md hover:bg-zinc-200"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ ADD NEW UNIT</span>
              </button>
            </div>

            {/* Grid of client units matching Ember Projects card style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredClients.map((proj) => (
                <div 
                  key={proj.id}
                  className="p-6 rounded-3xl bg-[#14151b] border border-white/5 shadow-xl hover:border-[#ff5722]/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-extrabold text-base text-white">{proj.name}</h3>
                        <span className="text-xs text-zinc-400 font-medium">{proj.type}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        proj.status === 'COMPLETED' ? 'bg-[#14291f] text-[#22c55e]' : 'bg-[#331c14] text-[#ff5722]'
                      } border border-white/5`}>
                        {proj.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 my-4 text-xs">
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Budget</span>
                        <strong className="text-white font-mono">{proj.budget}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Lead</span>
                        <strong className="text-zinc-300">{proj.lead}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Execution</span>
                        <strong className="text-white font-mono">{proj.executionLevel}%</strong>
                      </div>
                    </div>

                    {/* Progress Line with Striped Track */}
                    <div className="w-full h-2 rounded-full bg-stripes bg-[#1f212c] overflow-hidden mb-4">
                      <div 
                        className="h-full rounded-full bg-[#ff5722] shadow-[0_0_10px_rgba(255,87,34,0.5)] transition-all duration-500"
                        style={{ width: `${proj.executionLevel}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-xs text-zinc-500">{proj.estCompletion}</span>
                    <button
                      onClick={() => handleIncreaseClientProgress(proj.id)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-zinc-950 hover:bg-zinc-200 transition-all active:scale-95 shadow-md"
                    >
                      {proj.executionLevel >= 100 ? 'Delivered' : '+10% progress'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================== */}
        {/* VIEW 8: ATTENDANCE HQ (From Recording)              */}
        {/* =================================================== */}
        {activeTab === 'Attendance' && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            <div>
              <h1 className="text-3xl font-extrabold text-white">Attendance HQ</h1>
              <p className="text-xs text-zinc-400 mt-1">Daily intern roster — Present / On Leave / Absent</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl bg-[#14151b] border border-white/5">
                <span className="text-[10px] font-bold text-zinc-500 uppercase block">Total Interns</span>
                <span className="text-3xl font-black text-white">{attendance.length}</span>
              </div>
              <div className="p-5 rounded-3xl bg-[#14151b] border border-white/5">
                <span className="text-[10px] font-bold text-zinc-500 uppercase block">Present</span>
                <span className="text-3xl font-black text-[#22c55e]">{attendance.filter(a => a.status === 'PRESENT').length}</span>
              </div>
              <div className="p-5 rounded-3xl bg-[#14151b] border border-white/5">
                <span className="text-[10px] font-bold text-zinc-500 uppercase block">On Leave</span>
                <span className="text-3xl font-black text-[#38bdf8]">{attendance.filter(a => a.status === 'ON LEAVE').length}</span>
              </div>
              <div className="p-5 rounded-3xl bg-[#14151b] border border-white/5">
                <span className="text-[10px] font-bold text-zinc-500 uppercase block">Absent</span>
                <span className="text-3xl font-black text-rose-500">{attendance.filter(a => a.status === 'ABSENT').length}</span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#14151b] border border-white/5 overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Name</th>
                    <th className="py-4 px-6">Department</th>
                    <th className="py-4 px-6">Check-in</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Toggle Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {attendance.map((row) => (
                    <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 font-bold text-white">{row.name}</td>
                      <td className="py-4 px-6 text-zinc-400">{row.department}</td>
                      <td className="py-4 px-6 font-mono text-zinc-500">{row.checkIn}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          row.status === 'PRESENT' ? 'bg-[#14291f] text-[#22c55e]' : row.status === 'ON LEAVE' ? 'bg-[#182136] text-[#38bdf8]' : 'bg-rose-950 text-rose-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onToggleAttendance(row.id, 'PRESENT')}
                            className={`p-1.5 rounded-xl text-xs font-bold transition-all ${row.status === 'PRESENT' ? 'bg-[#22c55e] text-white shadow-md' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
                            title="Mark Present"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onToggleAttendance(row.id, 'ON LEAVE')}
                            className={`p-1.5 rounded-xl text-xs font-bold transition-all ${row.status === 'ON LEAVE' ? 'bg-blue-600 text-white shadow-md' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
                            title="Mark On Leave"
                          >
                            <Coffee className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onToggleAttendance(row.id, 'ABSENT')}
                            className={`p-1.5 rounded-xl text-xs font-bold transition-all ${row.status === 'ABSENT' ? 'bg-rose-600 text-white shadow-md' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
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
        )}
      </div>
    </div>
  );
}
