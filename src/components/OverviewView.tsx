import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Flame,
  Sparkles,
  Wallet,
  Share2,
  PlusCircle,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { LEADERBOARD_DATA } from '../data/mockData';
import { Campaign, NavTab, UserSession } from '../types';
import { XIcon } from './XIcon';
import { CreatorAvatar } from './LeaderboardView';

interface OverviewViewProps {
  session: UserSession;
  campaigns: Campaign[];
  onNavigate: (tab: NavTab) => void;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  onOpenWallets: () => void;
  onOpenCreateCampaign: () => void;
  onSelectCampaign: (campaign: Campaign) => void;
}

const NARRATIVE_SPLITS = [
  { name: 'L1 / L2 Infrastructure', pool: '$410K', pct: 43, color: 'bg-amber-400' },
  { name: 'AI x Crypto Compute', pool: '$180K', pct: 19, color: 'bg-emerald-400' },
  { name: 'DeFi & Perps', pool: '$145K', pct: 15, color: 'bg-sky-400' },
  { name: 'Tokenized RWA', pool: '$120K', pct: 13, color: 'bg-fuchsia-400' },
  { name: 'DePIN Networks', pool: '$95K', pct: 10, color: 'bg-rose-400' },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  session,
  campaigns,
  onNavigate,
  onOpenAuth,
  onOpenWallets,
  onOpenCreateCampaign,
  onSelectCampaign,
}) => {
  const [countdown, setCountdown] = useState({ days: 40, hours: 14, mins: 22 });

  useEffect(() => {
    const target = new Date('2027-01-12T00:00:00Z').getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
      });
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  const featured = campaigns.filter((c) => c.featured).slice(0, 4);
  const topCreators = LEADERBOARD_DATA.slice(0, 5);

  const step1Done = session.isAuthenticated;
  const step2Done = session.xConnected;
  const step3Done = Boolean(session.evmAddress || session.solAddress);

  return (
    <div className="space-y-6">
      {/* Editorial Asymmetric Command Grid */}
      <div className="grid gap-5 xl:grid-cols-12">
        {/* Left: Creator Lands 2027 Season Hub */}
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#141923] via-[#0D1118] to-[#080A0D] p-6 sm:p-7 xl:col-span-7">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber-500/12 blur-3xl" />

          <div className="relative flex flex-col justify-between h-full space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Creator Lands • Q1 2027 Season
                </span>
                <span className="font-mono-num text-xs text-emerald-300">
                  Launch in {countdown.days}d {countdown.hours}h {countdown.mins}m
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Where Verified Creators Own the{' '}
                <span className="bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-transparent">
                  2027 Attention Economy.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Launch or join signal-verified Web3 campaigns on Creator Lands. Connect Google or
                authorize X in one click, submit your EVM & Solana payout addresses, and invite
                creators with your X username referral code.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => onNavigate('campaigns')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#080A0D] shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
              >
                <Flame className="h-4 w-4" />
                Browse Campaigns
              </button>
              <button
                onClick={onOpenCreateCampaign}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
              >
                <PlusCircle className="h-4 w-4" />
                Create Campaign
              </button>
              <button
                onClick={() => onNavigate('referrals')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/[0.08]"
              >
                <Share2 className="h-3.5 w-3.5 text-sky-400" />
                Referrals
              </button>
            </div>
          </div>
        </section>

        {/* Right: 2027 Narrative Allocation Matrix */}
        <section className="strata-card rounded-2xl p-6 xl:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-amber-400" />
                <h3 className="font-display text-sm font-bold text-white">
                  2027 Pool Allocation Matrix
                </h3>
              </div>
              <span className="font-mono-num text-xs font-bold text-amber-300">$950,000</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Active creator reward distribution across Q1 2027 narratives
            </p>

            <div className="mt-4 space-y-3">
              {NARRATIVE_SPLITS.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-medium">{item.name}</span>
                    <span className="font-mono-num text-slate-300">
                      {item.pool} <span className="text-slate-500">({item.pct}%)</span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[11px] text-slate-400">
            <span>Anti-Bot Signal Filter: 99.2%</span>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="font-semibold text-amber-300 hover:underline"
            >
              View Rankings →
            </button>
          </div>
        </section>
      </div>

      {/* Compact 3-Step Activation Rail */}
      <section className="grid gap-3 md:grid-cols-3">
        <button
          onClick={() => !step1Done && onOpenAuth('signin')}
          className={`strata-card flex items-center gap-3 rounded-xl p-3.5 text-left transition ${
            step1Done ? 'border-emerald-500/30 bg-emerald-500/[0.05]' : 'hover:border-amber-400/40'
          }`}
        >
          {step1Done ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <Circle className="h-5 w-5 shrink-0 text-slate-500" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-bold text-white">1. Google / Email or X Sign-In</p>
            <p className="truncate text-[11px] text-slate-400">
              {step1Done
                ? session.googleEmail || session.xHandle
                : 'Authenticate your Creator Lands account'}
            </p>
          </div>
        </button>

        <button
          onClick={() => {
            if (!step1Done) onOpenAuth('signin');
            else if (!step2Done) onOpenAuth('connect-x');
          }}
          className={`strata-card flex items-center gap-3 rounded-xl p-3.5 text-left transition ${
            step2Done ? 'border-emerald-500/30 bg-emerald-500/[0.05]' : 'hover:border-sky-400/40'
          }`}
        >
          {step2Done ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <XIcon className="h-5 w-5 shrink-0 text-sky-400" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-bold text-white">2. Authorize X (Twitter)</p>
            <p className="truncate text-[11px] text-slate-400">
              {step2Done ? `${session.xHandle} • Referral Active` : 'Unlock campaigns & referral code'}
            </p>
          </div>
        </button>

        <button
          onClick={onOpenWallets}
          className={`strata-card flex items-center gap-3 rounded-xl p-3.5 text-left transition ${
            step3Done ? 'border-emerald-500/30 bg-emerald-500/[0.05]' : 'hover:border-amber-400/40'
          }`}
        >
          {step3Done ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <Wallet className="h-5 w-5 shrink-0 text-amber-400" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-bold text-white">3. Submit EVM & SOL Addresses</p>
            <p className="truncate text-[11px] text-slate-400">
              {step3Done ? 'Payout wallets saved ✓' : 'Paste addresses for 2027 rewards'}
            </p>
          </div>
        </button>
      </section>

      {/* Featured Campaigns + Top 5 Creators with Real X Avatars */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              Live & Upcoming 2027 Campaigns
            </h3>
            <button
              onClick={() => onNavigate('campaigns')}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              View all {campaigns.length} →
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {featured.map((camp) => {
              const joined = session.joinedCampaignIds.includes(camp.id);
              return (
                <div
                  key={camp.id}
                  onClick={() => onSelectCampaign(camp)}
                  className="strata-card strata-card-hover cursor-pointer rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {camp.logoUrl ? (
                          <img
                            src={camp.logoUrl}
                            alt={camp.name}
                            className="h-9 w-14 shrink-0 rounded-xl bg-[#FAF6EC] object-contain px-1.5 py-1 border border-white/15"
                          />
                        ) : (
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold text-[#080A0D]"
                            style={{ backgroundColor: camp.accentColor }}
                          >
                            {camp.monogram}
                          </div>
                        )}
                        <div>
                          <h4 className="font-display text-sm font-bold text-white">{camp.name}</h4>
                          <span className="font-mono-num text-[11px] text-slate-400">
                            {camp.ticker}
                          </span>
                        </div>
                      </div>
                      {joined ? (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                          Joined
                        </span>
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-slate-500" />
                      )}
                    </div>
                    <p className="mt-2.5 text-xs text-slate-400 line-clamp-2">{camp.tagline}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className="font-mono-num text-sm font-bold text-amber-300">
                      ${camp.rewardPoolUsd.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400">{camp.launchDate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top 5 Creators with Real X Avatars */}
        <div className="space-y-4 xl:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              Top Mindshare Creators
            </h3>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              Full Leaderboard →
            </button>
          </div>
          <div className="strata-card overflow-hidden rounded-2xl">
            <div className="divide-y divide-white/[0.06]">
              {topCreators.map((creator) => (
                <a
                  key={creator.handle}
                  href={creator.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-4 py-3 hover:bg-white/[0.03] transition"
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
                    <CreatorAvatar
                      avatarUrl={creator.avatarUrl}
                      initials={creator.initials}
                      avatarBg={creator.avatarBg}
                      displayName={creator.displayName}
                      size="h-8 w-8"
                    />
                    <div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-white group-hover:text-amber-300">
                        <span>{creator.displayName}</span>
                        <ExternalLink className="h-2.5 w-2.5 opacity-0 group-hover:opacity-70" />
                      </div>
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
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
