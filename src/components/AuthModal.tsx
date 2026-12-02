import React, { useEffect, useState } from 'react';
import {
  X,
  Mail,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Loader2,
  UserCheck,
} from 'lucide-react';
import { XIcon } from './XIcon';

interface AuthModalProps {
  mode: 'signin' | 'connect-x';
  isOpen: boolean;
  onClose: () => void;
  onGoogleLogin: (email: string, name: string) => void;
  onTwitterLogin: (handle: string, displayName: string) => void;
  onConnectXInside: (handle: string, displayName: string) => void;
}

const GOOGLE_PROFILES = [
  { name: 'Alex Mercer', email: 'alex.creator@gmail.com', initials: 'AM' },
  { name: 'Sara K. (Research)', email: 'sara.web3@gmail.com', initials: 'SK' },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  isOpen,
  onClose,
  onGoogleLogin,
  onTwitterLogin,
  onConnectXInside,
}) => {
  const [step, setStep] = useState<'choose' | 'google-form' | 'twitter-oauth'>(
    mode === 'connect-x' ? 'twitter-oauth' : 'choose'
  );
  const [showCustomEmail, setShowCustomEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [authorizing, setAuthorizing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(mode === 'connect-x' ? 'twitter-oauth' : 'choose');
      setShowCustomEmail(false);
      setError('');
      setAuthorizing(false);
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleQuickGoogle = (gEmail: string, gName: string) => {
    setAuthorizing(true);
    setTimeout(() => {
      setAuthorizing(false);
      onGoogleLogin(gEmail, gName);
      onClose();
    }, 350);
  };

  const handleCustomEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    handleQuickGoogle(trimmed, name.trim() || trimmed.split('@')[0]);
  };

  const handleDirectTwitterAuthorize = () => {
    setError('');
    setAuthorizing(true);
    setTimeout(() => {
      setAuthorizing(false);
      const handle = '@strata_creator';
      const displayName = 'Strata Creator';
      if (mode === 'connect-x') {
        onConnectXInside(handle, displayName);
      } else {
        onTwitterLogin(handle, displayName);
      }
      onClose();
    }, 500);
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
                {step === 'twitter-oauth'
                  ? 'Authorize X (Twitter)'
                  : step === 'google-form'
                  ? 'Continue with Google / Email'
                  : 'Sign In to Creator Lands'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {step === 'twitter-oauth'
                  ? 'OAuth 2.0 • One-click X authorization'
                  : 'Choose Google / Email or X (Twitter) to continue'}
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
                      Connect Google account or sign in with Email
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setError('');
                  setStep('twitter-oauth');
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
                      Direct 1-click X authorization & campaign access
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-sky-300" />
              </button>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-200">Note:</span> If you log in with
                Google/Email first, you can authorize your X account from inside Creator Studio or
                your Profile anytime.
              </div>
            </div>
          )}

          {step === 'google-form' && (
            <div className="space-y-4">
              {!showCustomEmail ? (
                <>
                  <div className="text-xs font-semibold text-slate-300">
                    Choose a Google account to connect
                  </div>
                  <div className="space-y-2">
                    {GOOGLE_PROFILES.map((gp) => (
                      <button
                        key={gp.email}
                        type="button"
                        disabled={authorizing}
                        onClick={() => handleQuickGoogle(gp.email, gp.name)}
                        className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-left transition hover:border-amber-400/50 hover:bg-white/[0.08] disabled:opacity-60"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-[#080A0D]">
                            {gp.initials}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{gp.name}</div>
                            <div className="text-[11px] text-slate-400">{gp.email}</div>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-amber-300">Connect →</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-3">
                    <button
                      type="button"
                      onClick={() => setStep('choose')}
                      className="text-xs font-semibold text-slate-400 hover:text-white"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCustomEmail(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Use another Email instead
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleCustomEmailSubmit} className="space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-slate-300 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>Sign in with any Gmail or Email address</span>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Email Address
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
                      Display Name (Optional)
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
                      onClick={() => setShowCustomEmail(false)}
                      className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={authorizing}
                      className="flex-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
                    >
                      {authorizing ? 'Signing in...' : 'Sign In with Email'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {step === 'twitter-oauth' && (
            <div className="space-y-4">
              {/* Direct OAuth Consent Card - NO username/name form */}
              <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-b from-sky-500/[0.12] to-sky-500/[0.03] p-5 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/25">
                  <XIcon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    Creator Lands wants to access your X account
                  </h4>
                  <p className="mt-1 text-xs text-slate-300">
                    Authorize directly with one click — no manual form required.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#080A0D]/80 p-3.5 text-left space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Permissions requested
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Read your X profile, handle & verified status</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Verify campaign posts & calculate Signal Score</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <UserCheck className="h-4 w-4 text-sky-400 shrink-0" />
                    <span>Unlock all Q1 2027 campaign participation</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                {mode === 'signin' ? (
                  <button
                    type="button"
                    onClick={() => setStep('choose')}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                  >
                    Back
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="button"
                  disabled={authorizing}
                  onClick={handleDirectTwitterAuthorize}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400 disabled:opacity-60"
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
