import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Wallet,
  Sparkles,
  Flame,
  TrendingUp,
  ArrowRight,
  Circle,
} from 'lucide-react';
import { XIcon } from './XIcon';
import { WEEKLY_SIGNAL_SERIES } from '../data/mockData';
import { Campaign, NavTab, UserSession } from '../types';

interface DashboardViewProps {
  session: UserSession;
  campaigns: Campaign[];
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  onOpenWallets: () => void;
  onNavigate: (tab: NavTab) => void;
  onToggleTask: (taskId: string) => void;
  onSelectCampaign: (campaign: Campaign) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  session,
  campaigns,
  onOpenAuth,
  onOpenWallets,
  onNavigate,
  onToggleTask,
  onSelectCampaign,
}) => {
  if (!session.isAuthenticated) {
    return (
      <div className="strata-card mx-auto max-w-xl rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-white">
          Sign in to access Creator Studio
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Log in with Google / Gmail or connect your X (Twitter) account to track your Signal Score,
          manage active 2027 campaigns, and submit payout addresses.
        </p>
        <button
          onClick={() => onOpenAuth('signin')}
          className="mt-6 rounded-xl bg-amber-400 px-6 py-2.5 text-sm font-bold text-[#080A0D] hover:bg-amber-300"
        >
          Sign In with Google or X
        </button>
      </div>
    );
  }

  const joinedCampaigns = campaigns.filter((c) => session.joinedCampaignIds.includes(c.id));
  const estPoints = session.completedTaskIds.length * 320 + joinedCampaigns.length * 150;
  const estUsd = session.xConnected ? 1240 + session.completedTaskIds.length * 320 : 0;

  return (
    <div className="space-y-6">
      {/* If logged in via Google and X is NOT connected yet -> Prominent inside-app X connect banner */}
      {!session.xConnected && (
        <div className="rounded-2xl border border-sky-400/35 bg-gradient-to-r from-sky-500/15 via-sky-500/5 to-transparent p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
                <XIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm font-bold text-white">
                    Connect X (Twitter) to Participate in Campaigns
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                    <AlertTriangle className="h-3 w-3" /> Required
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  You are signed in with Google ({session.googleEmail}). Link your X handle now to
                  calculate your Signal Score and join Q1 2027 campaigns.
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenAuth('connect-x')}
              className="shrink-0 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400"
            >
              Connect X Account
            </button>
          </div>
        </div>
      )}

      {/* Creator Telemetry Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="strata-card rounded-2xl p-5">
          <span className="text-xs text-slate-400">Identity Status</span>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-bold text-white truncate">
              {session.xConnected ? session.xHandle : session.googleEmail}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-emerald-400">
            {session.googleEmail && session.xConnected
              ? 'Google + X Linked ✓'
              : session.xConnected
              ? 'X Verified ✓'
              : 'Google Only (Link X)'}
          </p>
        </div>

        <div className="strata-card rounded-2xl p-5">
          <span className="text-xs text-slate-400">Signal Score</span>
          <div className="mt-2 font-mono-num text-2xl font-bold text-emerald-300">
            {session.xConnected ? session.xSignalScore : '—'}
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            {session.xConnected ? 'Top 12% anti-bot quality' : 'Connect X to compute'}
          </p>
        </div>

        <div className="strata-card rounded-2xl p-5">
          <span className="text-xs text-slate-400">Genesis Points / Est.</span>
          <div className="mt-2 font-mono-num text-2xl font-bold text-amber-300">
            ${estUsd.toLocaleString()}
          </div>
          <p className="mt-1 font-mono-num text-[11px] text-slate-400">
            {estPoints.toLocaleString()} pts across {joinedCampaigns.length} campaigns
          </p>
        </div>

        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Payout Wallets</span>
            <Wallet className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 text-sm font-bold text-white">
            {session.evmAddress || session.solAddress ? 'Configured' : 'Not Submitted'}
          </div>
          <button
            onClick={onOpenWallets}
            className="mt-1.5 text-[11px] font-semibold text-amber-300 hover:underline"
          >
            {session.evmAddress || session.solAddress ? 'Edit EVM / SOL →' : 'Submit EVM / SOL →'}
          </button>
        </div>
      </div>

      {/* Signal Trajectory + Active Campaigns */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Weekly Signal Chart */}
        <div className="strata-card rounded-2xl p-5 xl:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-white">7-Day Signal Trajectory</h3>
              <p className="text-xs text-slate-400">Daily verified mindshare & quality score</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              <TrendingUp className="h-3 w-3" /> +14.2%
            </span>
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-2.5 border-b border-white/[0.07] pb-2">
            {WEEKLY_SIGNAL_SERIES.map((item) => {
              const heightPct = Math.round((item.signal / 100) * 100);
              return (
                <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                  <span className="font-mono-num text-[10px] text-slate-400">{item.signal}</span>
                  <div className="relative flex w-full flex-1 items-end justify-center">
                    <div
                      className="w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-amber-500/60 to-emerald-400 transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Joined Campaigns & Deliverables */}
        <div className="strata-card rounded-2xl p-5 xl:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Active Joined Campaigns ({joinedCampaigns.length})
              </h3>
              <p className="text-xs text-slate-400">
                Check off completed X deliverables to track your Genesis points
              </p>
            </div>
            <button
              onClick={() => onNavigate('campaigns')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              Browse more <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {joinedCampaigns.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
              <Flame className="mx-auto h-7 w-7 text-amber-400/70" />
              <p className="mt-2 text-sm font-semibold text-white">No campaigns joined yet</p>
              <p className="mt-1 text-xs text-slate-400">
                Explore Q1 2027 campaigns and click “Join Campaign” to start earning.
              </p>
              <button
                onClick={() => onNavigate('campaigns')}
                className="mt-4 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
              >
                Explore Campaigns
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {joinedCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => onSelectCampaign(camp)}
                      className="flex items-center gap-2.5 text-left hover:opacity-85"
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-bold text-[#080A0D]"
                        style={{ backgroundColor: camp.accentColor }}
                      >
                        {camp.monogram}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-white">{camp.name}</div>
                        <div className="text-[11px] text-slate-400">{camp.epochWindow}</div>
                      </div>
                    </button>
                    <span className="font-mono-num text-xs font-bold text-amber-300">
                      ${camp.rewardPoolUsd.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
                    {camp.deliverables.map((task) => {
                      const done = session.completedTaskIds.includes(task.id);
                      return (
                        <button
                          key={task.id}
                          onClick={() => onToggleTask(task.id)}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition hover:bg-white/[0.04]"
                        >
                          <span className="flex items-center gap-2">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Circle className="h-4 w-4 shrink-0 text-slate-500" />
                            )}
                            <span className={done ? 'text-slate-400 line-through' : 'text-slate-200'}>
                              {task.label}
                            </span>
                          </span>
                          <span className="font-mono-num text-[11px] font-semibold text-amber-300">
                            +{task.points} pts
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
