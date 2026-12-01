import React, { useState, useRef } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ShowcaseShell({ 
  themeMode, 
  setThemeMode, 
  children 
}) {
  const { fluentaTheme } = useTheme();
  const [ripple, setRipple] = useState(null);
  const containerRef = useRef(null);

  const handleSwitchTheme = (newTheme, e) => {
    if (newTheme === themeMode) return;

    if (e && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      setRipple({ x, y, theme: newTheme });

      setTimeout(() => {
        setThemeMode(newTheme);
      }, 50);

      setTimeout(() => {
        setRipple(null);
      }, 700);
    } else {
      setThemeMode(newTheme);
    }
  };

  // Outer canvas background matching niggamarda.mp4
  const getOuterBackground = () => {
    if (themeMode === 'ember') {
      return 'bg-[#040406]';
    }
    if (fluentaTheme === 'dark') {
      return 'bg-[#090712] bg-[radial-gradient(circle_at_15%_90%,rgba(63,19,54,0.65),transparent_50%),radial-gradient(circle_at_85%_10%,rgba(28,32,68,0.4),transparent_50%)]';
    }
    return 'bg-[#e3e0f8] bg-[radial-gradient(circle_at_10%_90%,#f2d9e8_0%,transparent_55%),radial-gradient(circle_at_90%_10%,#c7c1ed_0%,transparent_55%)]';
  };

  return (
    <div 
      ref={containerRef}
      className={`relative min-h-screen w-full text-white flex flex-col items-center justify-center p-2 sm:p-4 lg:p-6 select-none overflow-hidden transition-colors duration-500 ${getOuterBackground()}`}
    >
      {/* Main Rounded App Window */}
      <div 
        className={`relative w-full max-w-[1440px] min-h-[860px] rounded-[32px] overflow-hidden shadow-2xl transition-all duration-300 border ${
          themeMode === 'ember' 
            ? 'bg-[#0d0e12] border-white/5' 
            : fluentaTheme === 'dark'
              ? 'bg-[#100e1b] border-white/10'
              : 'bg-[#f4f5fa] border-white/80'
        }`}
        style={ripple ? {
          '--click-x': `${ripple.x}%`,
          '--click-y': `${ripple.y}%`,
        } : {}}
      >
        {/* Child Content */}
        {children}

        {/* Circular Ripple Overlay during theme change */}
        {ripple && (
          <div 
            className="absolute inset-0 pointer-events-none circle-transition z-50"
            style={{
              backgroundColor: ripple.theme === 'ember' ? '#0d0e12' : (fluentaTheme === 'dark' ? '#100e1b' : '#f4f5fa')
            }}
          />
        )}
      </div>

      {/* Bottom Floating Bar matching exact niggamarda.mp4 */}
      <div className="fixed bottom-4 left-4 z-50">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1a1b22]/90 hover:bg-[#252733] text-zinc-200 hover:text-white transition-all border border-white/10 active:scale-95 shadow-xl backdrop-blur-md"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center p-1.5 rounded-full bg-[#181920]/95 border border-white/10 shadow-2xl backdrop-blur-xl">
          {/* Fluenta Button */}
          <button
            onClick={(e) => handleSwitchTheme('fluenta', e)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
              themeMode === 'fluenta'
                ? 'bg-white text-zinc-950 shadow-md scale-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-sm rotate-45 transition-transform ${
              themeMode === 'fluenta' 
                ? 'bg-gradient-to-tr from-[#6366f1] to-[#c084fc] scale-110' 
                : 'bg-zinc-600'
            }`} />
            <span>Fluenta</span>
          </button>

          {/* Ember Button */}
          <button
            onClick={(e) => handleSwitchTheme('ember', e)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
              themeMode === 'ember'
                ? 'bg-white text-zinc-950 shadow-md scale-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full transition-transform ${
              themeMode === 'ember' ? 'bg-[#ff5722] scale-110' : 'bg-zinc-600'
            }`} />
            <span>Ember</span>
          </button>
        </div>
      </div>
    </div>
  );
}
