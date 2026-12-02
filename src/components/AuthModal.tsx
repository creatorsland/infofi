import React, { useEffect, useState } from 'react';
import { X, Mail, CheckCircle2, ArrowRight, Sparkles, ShieldCheck, Loader2 } from 'lucide-react';
import { XIcon } from './XIcon';

interface AuthModalProps {
  mode: 'signin' | 'connect-x';
  isOpen: boolean;
  onClose: () => void;
  onGoogleLogin: (email: string, name: string) => void;
  onTwitterLogin: (handle: string, displayName: string) => void;
  onConnectXInside: (handle: string, displayName: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  isOpen,
  onClose,
  onGoogleLogin,
  onTwitterLogin,
  onConnectXInside,
}) => {
  const [step, setStep] = useState<'choose' | 'google-form' | 'twitter-form'>(
    mode === 'connect-x' ? 'twitter-form' : 'choose'
  );
  const [email, setEmail] = useState('alex.creator@gmail.com');
  const [name, setName] = useState('Alex Mercer');
  const [xHandle, setXHandle] = useState('@alex_onchain');
  const [xName, setXName] = useState('Alex Onchain');
  const [authorizing, setAuthorizing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(mode === 'connect-x' ? 'twitter-form' : 'choose');
      setError('');
      setAuthorizing(false);
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid Google / Gmail address.');
      return;
    }
    onGoogleLogin(trimmed, name.trim() || trimmed.split('@')[0]);
    onClose();
  };

  const handleTwitterAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    let handle = xHandle.trim();
    if (!handle) {
      setError('Please enter your X (Twitter) handle.');
      return;
    }
    if (!handle.startsWith('@')) handle = `@${handle}`;
    if (handle.length < 3) {
      setError('Handle must be at least 2 characters.');
      return;
    }
    setError('');
    setAuthorizing(true);
    setTimeout(() => {
      setAuthorizing(false);
      if (mode === 'connect-x') {
        onConnectXInside(handle, xName.trim() || handle.slice(1));
      } else {
        onTwitterLogin(handle, xName.trim() || handle.slice(1));
      }
      onClose();
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1016] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-[#080A0D]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {mode === 'connect-x' ? 'Authorize X (Twitter)' : 'Sign In to StrataFi'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {mode === 'connect-x'
                  ? 'Grant read & campaign verification access to StrataFi'
                  : 'Choose Google / Gmail or X (Twitter) to continue'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {step === 'choose' && (
            <div className="space-y-3">
              <button
                onClick={() => {
                  setError('');
                  setStep('google-form');
                }}
                className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-left transition hover:border-amber-400/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#080A0D] font-bold text-sm">
                    G
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Continue with Google</div>
                    <div className="text-xs text-slate-400">
                      Sign in with Gmail — authorize X inside anytime
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setError('');
                  setStep('twitter-form');
                }}
                className="flex w-full items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3.5 text-left transition hover:border-sky-400/60 hover:bg-sky-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white">
                    <XIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Authorize with X (Twitter)</div>
                    <div className="text-xs text-sky-200/80">
                      Instant creator verification & campaign access
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-sky-300" />
              </button>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-200">Note:</span> If you log in with
                Google/Gmail first, you can authorize your X account from inside Creator Studio or
                your Profile anytime.
              </div>
            </div>
          )}

          {step === 'google-form' && (
            <form onSubmit={handleGoogleSubmit} className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-slate-300 flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Sign in with your Google / Gmail account</span>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Gmail Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('choose')}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
                >
                  Continue with Google
                </button>
              </div>
            </form>
          )}

          {step === 'twitter-form' && (
            <form onSubmit={handleTwitterAuthorize} className="space-y-4">
              {/* OAuth Scope Box */}
              <div className="rounded-xl border border-sky-500/25 bg-sky-500/[0.08] p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
                  <XIcon className="h-4 w-4 text-sky-400 shrink-0" />
                  <span>StrataFi OAuth 2.0 Authorization</span>
                </div>
                <ul className="space-y-1 text-[11px] text-slate-300 pl-1">
                  <li className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    Read X profile, handle & follower signal
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    Verify campaign posts & mindshare deliverables
                  </li>
                </ul>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Your X (Twitter) Handle
                </label>
                <input
                  type="text"
                  value={xHandle}
                  onChange={(e) => setXHandle(e.target.value)}
                  placeholder="@yourhandle"
                  className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm text-white outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Creator Display Name
                </label>
                <input
                  type="text"
                  value={xName}
                  onChange={(e) => setXName(e.target.value)}
                  placeholder="Creator Name"
                  className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="flex items-center gap-2 pt-1">
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => setStep('choose')}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  disabled={authorizing}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-400 disabled:opacity-60"
                >
                  {authorizing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Authorizing X...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Authorize X App
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
