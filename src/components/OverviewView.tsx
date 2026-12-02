import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { XIcon } from './XIcon';
import { LEADERBOARD_DATA } from '../data/mockData';
import { Campaign, NavTab, UserSession } from '../types';

interface OverviewViewProps {
  session: UserSession;
  campaigns: Campaign[];
  onNavigate: (tab: NavTab) => void;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  onOpenWallets: () => void;
  onSelectCampaign: (campaign: Campaign) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  session,
  campaigns,
  onNavigate,
  onOpenAuth,
  onOpenWallets,
  onSelectCampaign,
}) => {
  const [countdown, setCountdown] = useState({ days: 40, hours: 14, mins: 22, secs: 18 });

  useEffect(() => {
    const target = new Date('2027-01-12T00:00:00Z').getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const featured = campaigns.filter((c) => c.featured);
  const topCreators = LEADERBOARD_DATA.slice(0, 5);

  const step1Done = session.isAuthenticated;
  const step2Done = session.xConnected;
  const step3Done = Boolean(session.evmAddress || session.solAddress);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#131822] via-[#0E121A] to-[#0A0C10] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>StrataFi Genesis Season • Launching Early 2027</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Turn Verified Mindshare into{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                2027 Protocol Equity.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              StrataFi is a signal-verified InfoFi campaign hub. Sign in with Google or X, connect
              your X handle to index authentic reach, submit your EVM & Solana payout addresses, and
              compete across Q1 2027 launches.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate('campaigns')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-[#080A0D] shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
              >
                <Flame className="h-4 w-4" />
                Explore 2027 Campaigns
              </button>
              {!session.isAuthenticated ? (
                <button
                  onClick={() => onOpenAuth('signin')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.1]"
                >
                  Sign In with Google / X
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </button>
              ) : !session.xConnected ? (
                <button
                  onClick={() => onOpenAuth('connect-x')}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/25"
                >
                  <XIcon className="h-4 w-4" />
                  Connect X to Join Campaigns
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  Open Creator Studio
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Live 2027 Launch Countdown */}
          <div className="shrink-0 rounded-2xl border border-white/[0.09] bg-[#080A0D]/80 p-5 backdrop-blur-md lg:w-80">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                Epoch 01 Mainnet Launch
              </span>
              <span className="font-mono-num text-[11px] text-emerald-400">JAN 12, 2027</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[
                { label: 'DAYS', val: countdown.days },
                { label: 'HRS', val: countdown.hours },
                { label: 'MIN', val: countdown.mins },
                { label: 'SEC', val: countdown.secs },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.03] py-2.5"
                >
                  <div className="font-mono-num text-xl font-bold text-white">
                    {String(item.val).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
              <span className="text-slate-400">Genesis Pool Committed</span>
              <span className="font-mono-num font-bold text-amber-300">$950,000 USDC</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Creator Activation Rail */}
      <section className="strata-card rounded-2xl p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Creator Activation Checklist
            </h3>
            <p className="text-xs text-slate-400">
              Complete all 3 steps to qualify for Q1 2027 campaign rewards
            </p>
          </div>
          <span className="font-mono-num text-xs font-semibold text-amber-300">
            {[step1Done, step2Done, step3Done].filter(Boolean).length} / 3 Completed
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {/* Step 1 */}
          <button
            onClick={() => !step1Done && onOpenAuth('signin')}
            className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
              step1Done
                ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                : 'border-white/[0.08] bg-white/[0.02] hover:border-amber-400/35'
            }`}
          >
            {step1Done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
            )}
            <div>
              <p className="text-xs font-bold text-white">1. Sign In (Google or X)</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {step1Done
                  ? `Signed in via ${session.loginMethod === 'google' ? session.googleEmail : session.xHandle}`
                  : 'Create your StrataFi creator profile'}
              </p>
            </div>
          </button>

          {/* Step 2 */}
          <button
            onClick={() => {
              if (!step1Done) onOpenAuth('signin');
              else if (!step2Done) onOpenAuth('connect-x');
            }}
            className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
              step2Done
                ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                : 'border-white/[0.08] bg-white/[0.02] hover:border-sky-400/35'
            }`}
          >
            {step2Done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <XIcon className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
            )}
            <div>
              <p className="text-xs font-bold text-white">2. Connect X (Twitter)</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {step2Done
                  ? `Linked ${session.xHandle} • Signal ${session.xSignalScore}`
                  : 'Required to verify posts & join campaigns'}
              </p>
            </div>
          </button>

          {/* Step 3 */}
          <button
            onClick={onOpenWallets}
            className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
              step3Done
                ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                : 'border-white/[0.08] bg-white/[0.02] hover:border-amber-400/35'
            }`}
          >
            {step3Done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            )}
            <div>
              <p className="text-xs font-bold text-white">3. Submit EVM & SOL Wallets</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {step3Done
                  ? `${session.evmAddress ? 'EVM ✓' : ''} ${session.solAddress ? 'SOL ✓' : ''}`
                  : 'Paste payout addresses (no wallet popup)'}
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Protocol KPI Strip */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Total 2027 Rewards',
            value: '$950,000',
            sub: '6 Active & Queued Protocols',
            icon: Zap,
            color: 'text-amber-400',
          },
          {
            label: 'Indexed Creators',
            value: '6,367',
            sub: '+18.4% this week',
            icon: Users,
            color: 'text-emerald-400',
          },
          {
            label: 'Bot-Filtered Signal',
            value: '99.2%',
            sub: 'Zero sybil farming tolerance',
            icon: ShieldCheck,
            color: 'text-sky-400',
          },
          {
            label: 'Verified Impressions',
            value: '48.6M',
            sub: 'Tracked across Q1 pre-season',
            icon: TrendingUp,
            color: 'text-fuchsia-400',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="strata-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{kpi.label}</span>
                <Icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
              <div className="mt-2 font-mono-num text-xl font-bold text-white sm:text-2xl">
                {kpi.value}
              </div>
              <p className="mt-1 text-[11px] text-slate-400">{kpi.sub}</p>
            </div>
          );
        })}
      </section>

      {/* Featured Campaigns + Top Mindshare Snapshot */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Featured Campaigns */}
        <div className="space-y-4 xl:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              Featured Q1 2027 Campaigns
            </h3>
            <button
              onClick={() => onNavigate('campaigns')}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              View all {campaigns.length} →
            </button>
          </div>
          <div className="space-y-3">
            {featured.map((camp) => {
              const joined = session.joinedCampaignIds.includes(camp.id);
              return (
                <div
                  key={camp.id}
                  onClick={() => onSelectCampaign(camp)}
                  className="strata-card strata-card-hover cursor-pointer rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-[#080A0D]"
                        style={{ backgroundColor: camp.accentColor }}
                      >
                        {camp.monogram}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-sm font-bold text-white">{camp.name}</h4>
                          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono-num text-[11px] text-slate-300">
                            {camp.ticker}
                          </span>
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            {camp.status}
                          </span>
                          {joined && (
                            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                              Joined ✓
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{camp.tagline}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
                      <div className="font-mono-num text-sm font-bold text-amber-300">
                        ${camp.rewardPoolUsd.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-slate-400">{camp.tokenAllocation}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top 5 Leaderboard Snapshot */}
        <div className="space-y-4 xl:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              Top Signal Leaders
            </h3>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              Full board →
            </button>
          </div>
          <div className="strata-card overflow-hidden rounded-2xl">
            <div className="divide-y divide-white/[0.06]">
              {topCreators.map((creator) => (
                <div
                  key={creator.handle}
                  className="flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-lg font-mono-num text-xs font-bold ${
                        creator.rank === 1
                          ? 'bg-amber-400 text-[#080A0D]'
                          : creator.rank === 2
                          ? 'bg-slate-300 text-[#080A0D]'
                          : creator.rank === 3
                          ? 'bg-orange-400/80 text-[#080A0D]'
                          : 'bg-white/[0.06] text-slate-400'
                      }`}
                    >
                      {creator.rank}
                    </span>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${creator.avatarBg} text-xs font-bold text-white`}
                    >
                      {creator.initials}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{creator.displayName}</div>
                      <div className="text-[11px] text-slate-400">{creator.handle}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-num text-xs font-bold text-emerald-300">
                      {creator.mindsharePct}% share
                    </div>
                    <div className="font-mono-num text-[11px] text-slate-400">
                      Signal {creator.signalScore}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
