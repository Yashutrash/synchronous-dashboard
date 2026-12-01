import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { X, Send, MessageSquare } from 'lucide-react';

export default function TaskChatModal({ isOpen, onClose, task, onAddChat }) {
  const { themeMode, isDark } = useTheme();
  const isEmber = themeMode === 'ember';

  const [message, setMessage] = useState('');

  if (!isOpen || !task) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newChat = {
      sender: 'Admin',
      text: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onAddChat(task.id, newChat);
    setMessage('');
  };

  const chats = task.chats || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-50">
      <div className={`w-full max-w-lg rounded-3xl border p-6 relative shadow-2xl transition-all flex flex-col h-[520px] ${
        isEmber 
          ? 'bg-zinc-950 border-orange-500/30 text-white' 
          : (isDark ? 'bg-zinc-900 border-zinc-700 text-white' : 'bg-white border-zinc-200 text-zinc-900')
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-orange-500" />
              <h2 className="text-base font-extrabold tracking-tight">
                Task Discussion
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              {task.title} <span className="font-mono text-[10px]">({task.code})</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 my-2">
          {chats.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-400 text-xs italic">
              No comments yet on this task. Start the thread below!
            </div>
          ) : (
            chats.map((c, idx) => (
              <div 
                key={idx}
                className={`flex flex-col ${c.sender === 'Admin' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium shadow-sm ${
                  c.sender === 'Admin'
                    ? (isEmber 
                        ? 'bg-orange-500 text-white' 
                        : 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900')
                    : (isDark ? 'bg-zinc-800 text-zinc-200' : 'bg-zinc-100 text-zinc-800')
                }`}>
                  <p>{c.text}</p>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] text-zinc-400 mt-1 px-1">
                  <span>{c.sender}</span>
                  <span>•</span>
                  <span>{c.time}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
          <input
            type="text"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Type your comment or instruction..."
            className={`flex-1 p-3 rounded-2xl border text-xs font-medium outline-none ${
              isDark ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-900'
            }`}
          />
          <button
            type="submit"
            className="p-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white shadow-md active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
