import React from 'react';
  import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Flame, Sparkles } from 'lucide-react';

export default function ThemeSwitcher() {
  const { themeMode, setThemeMode, fluentaTheme, toggleFluentaDark, isDark } = useTheme();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
      {/* Main Pill Switcher seen in video */}
      <div className={`flex items-center p-1.5 rounded-full backdrop-blur-xl border transition-all duration-300 shadow-2xl ${
        isDark 
          ? 'bg-zinc-900/90 border-zinc-700/60 text-white' 
          : 'bg-white/95 border-zinc-200/80 text-zinc-800 shadow-zinc-200/50'
      }`}>
        {/* Fluenta Button */}
        <button
          onClick={() => setThemeMode('fluenta')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
            themeMode === 'fluenta'
              ? (fluentaTheme === 'dark' 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'bg-zinc-900 text-white shadow-md')
              : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
          }`}
        >
          <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
            themeMode === 'fluenta' ? 'bg-indigo-400 scale-125' : 'bg-transparent border border-zinc-400'
          }`} />
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fluenta</span>
        </button>

        {/* Ember Button */}
        <button
          onClick={() => setThemeMode('ember')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
            themeMode === 'ember'
              ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/40 ring-1 ring-orange-400/50'
              : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
          }`}
        >
          <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
            themeMode === 'ember' ? 'bg-amber-200 scale-125' : 'bg-transparent border border-zinc-400'
          }`} />
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>Ember</span>
        </button>
      </div>

      {/* Light / Dark Mode Toggle (For Fluenta mode) */}
      {themeMode === 'fluenta' && (
        <button
          onClick={toggleFluentaDark}
          title={`Switch to ${fluentaTheme === 'light' ? 'Dark' : 'Light'} Mode`}
          className={`p-2.5 rounded-full border backdrop-blur-xl transition-all duration-300 shadow-xl ${
            fluentaTheme === 'dark'
              ? 'bg-zinc-900/90 border-zinc-700/60 text-amber-400 hover:bg-zinc-800'
              : 'bg-white/95 border-zinc-200/80 text-zinc-700 hover:bg-zinc-100 shadow-zinc-200/50'
          }`}
        >
          {fluentaTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
}
