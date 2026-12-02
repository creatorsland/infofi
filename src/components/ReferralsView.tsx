import React, { useState } from 'react';
import {
  Share2,
  Copy,
  Check,
  Users,
  Sparkles,
  Gift,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { XIcon } from './XIcon';
import { UserSession } from '../types';

interface ReferralsViewProps {
  session: UserSession;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
}

const SAMPLE_REFERRALS = [
  { handle: '@Al_Nadim_nabil', date: '2 days ago', status: 'Active', bonusPts: '+250 pts' },
  { handle: '@maruf_ix', date: '4 days ago', status: 'Active', bonusPts: '+250 pts' },
  { handle: '@FixAsif', date: '1 week ago', status: 'Verified', bonusPts: '+250 pts' },
];

export const ReferralsView: React.FC<ReferralsViewProps> = ({ session, onOpenAuth }) => {
  const [copiedField, setCopiedField] = useState<'link' | 'code' | null>(null);

  const cleanUsername = session.xConnected && session.xHandle
    ? session.xHandle.replace(/^@/, '')
    : null;

  const referralCode = cleanUsername || 'authorize_x_first';
  const referralLink = cleanUsername
    ? `https://creatorsland.github.io/infofi/?ref=${cleanUsername}`
    : 'https://creatorsland.github.io/infofi/';

  const copyText = (field: 'link' | 'code', value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <div className="space-y-6">
      {/* Hero Referral Card */}
      <div className="strata-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Gift className="h-3.5 w-3.5" />
              <span>Creator Lands Referral Program</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Your X Username is Your Referral Code.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Invite fellow researchers and Web3 creators to Creator Lands. Every verified creator
              who joins with your X username link earns you <strong className="text-amber-300">+250 Genesis Points</strong> and a{' '}
              <strong className="text-emerald-300">+5% Signal Boost</strong> on Q1 2027 payouts.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-white/[0.08] bg-[#080A0D]/80 p-5 lg:w-80">
            <div className="text-xs font-semibold text-slate-400">Referral Multiplier</div>
            <div className="mt-1 font-mono-num text-3xl font-bold text-emerald-300">1.15x</div>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Linked directly to your X identity</span>
            </div>
          </div>
        </div>
      </div>

      {/* Referral Link & Code Generator */}
      {!session.isAuthenticated ? (
        <div className="strata-card rounded-2xl p-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-amber-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Sign in & Authorize X to unlock your Referral Link
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Your X username automatically becomes your unique Creator Lands referral code.
          </p>
          <button
            onClick={() => onOpenAuth('signin')}
            className="mt-5 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
          >
            Sign In / Authorize X
          </button>
        </div>
      ) : !session.xConnected ? (
        <div className="rounded-2xl border border-sky-400/35 bg-sky-500/10 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
              <XIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Authorize X to generate your username referral code
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Your referral link uses your X username (e.g., <code className="text-sky-300">?ref=your_handle</code>).
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenAuth('connect-x')}
            className="shrink-0 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-400"
          >
            Authorize X Now
          </button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="strata-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Your Referral Link</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Active
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="w-full rounded-xl border border-white/10 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-xs text-amber-200 outline-none"
              />
              <button
                onClick={() => copyText('link', referralLink)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
              >
                {copiedField === 'link' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedField === 'link' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="strata-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">
                Your Referral Code (X Username)
              </span>
              <Share2 className="h-4 w-4 text-sky-400" />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralCode}
                className="w-full rounded-xl border border-white/10 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm font-bold text-white outline-none"
              />
              <button
                onClick={() => copyText('code', referralCode)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white hover:bg-white/[0.12]"
              >
                {copiedField === 'code' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                {copiedField === 'code' ? 'Copied' : 'Copy Code'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Referral Stats & Activity */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Invited Creators</span>
            <Users className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-white">
            {session.xConnected ? 3 : 0}
          </div>
        </div>
        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Referral Genesis Points</span>
            <Sparkles className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-amber-300">
            {session.xConnected ? '+750 pts' : '0 pts'}
          </div>
        </div>
        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Signal Score Boost</span>
            <ArrowUpRight className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-emerald-300">
            {session.xConnected ? '+5.0%' : '0%'}
          </div>
        </div>
      </div>

      {/* Recent Referral Activity */}
      <div className="strata-card overflow-hidden rounded-2xl">
        <div className="border-b border-white/[0.07] px-5 py-4">
          <h3 className="font-display text-sm font-bold text-white">Recent Referral Activity</h3>
        </div>
        <div className="divide-y divide-white/[0.06]">
          {SAMPLE_REFERRALS.map((r) => (
            <div key={r.handle} className="flex items-center justify-between px-5 py-3.5 text-xs">
              <div>
                <div className="font-semibold text-white">{r.handle}</div>
                <div className="text-[11px] text-slate-400">Joined {r.date}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                  {r.status}
                </span>
                <span className="font-mono-num font-bold text-amber-300">{r.bonusPts}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
