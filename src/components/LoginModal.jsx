import React, { useState, useEffect, useRef } from 'react';
import { Lock, Mail, LogIn, ShieldCheck, AlertCircle } from 'lucide-react';

export default function LoginModal({
  isOpen,
  onLoginSuccess,
  onGoogleLoginSuccess,
  googleClientId = ''
}) {
  const [email, setEmail] = useState('admin@synchronous.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const googleBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !googleClientId || !window.google?.accounts?.id || !googleBtnRef.current) return;

    try {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          if (!response?.credential) return;
          setError('');
          setLoading(true);
          try {
            // Role (ADMIN / EMPLOYEE / INTERN) is auto-detected from the Admin allowlist in DB
            await onGoogleLoginSuccess(response.credential);
          } catch (err) {
            setError(err.message || 'Google Sign-In blocked by Admin allowlist');
          } finally {
            setLoading(false);
          }
        }
      });

      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        width: 360,
        text: 'signin_with'
      });
    } catch {
      // Ignore GIS initialization issues in offline environments
    }
  }, [isOpen, googleClientId, onGoogleLoginSuccess]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // Auto-detects ADMIN / EMPLOYEE / INTERN from the user's database record
      await onLoginSuccess(email.trim(), password);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-[#151421] border border-white/10 shadow-2xl p-7 text-white space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6366f1] to-[#a855f7] flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">Synchronous Operations</h2>
            <p className="text-xs text-zinc-400">
              Sign in with your authorized Google ID or Admin credentials
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Google Auth Sign-In Section */}
        <div className="space-y-2">
          {googleClientId ? (
            <div ref={googleBtnRef} className="flex justify-center" />
          ) : (
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-[11px] text-indigo-200 leading-relaxed">
              <strong>Google OAuth Allowlist Active:</strong> Only Google IDs authorized by Admin can sign in. Set <code className="text-white">GOOGLE_CLIENT_ID</code> in <code className="text-white">.env</code> to enable the live Google Sign-In button.
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
          <div className="flex-1 h-px bg-white/10" />
          <span>or sign in with email &amp; password</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
              Email Address
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <Mail className="w-4 h-4 text-zinc-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@synchronous.com"
                className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
              Password
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10 focus-within:border-indigo-500">
              <Lock className="w-4 h-4 text-zinc-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-white text-zinc-950 font-extrabold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
