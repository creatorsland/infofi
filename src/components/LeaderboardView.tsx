import React, { useMemo, useState } from 'react';
import { Search, BadgeCheck, TrendingUp, TrendingDown, Award, ExternalLink } from 'lucide-react';
import { LEADERBOARD_DATA } from '../data/mockData';
import { LeaderboardEntry, UserSession } from '../types';

interface LeaderboardViewProps {
  session: UserSession;
}

export const CreatorAvatar: React.FC<{
  avatarUrl: string;
  initials: string;
  avatarBg: string;
  displayName: string;
  size?: string;
}> = ({ avatarUrl, initials, avatarBg, displayName, size = 'h-9 w-9' }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError || !avatarUrl) {
    return (
      <div
        className={`flex ${size} shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarBg} text-xs font-bold text-white`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={avatarUrl}
      alt={displayName}
      onError={() => setImgError(true)}
      className={`${size} shrink-0 rounded-full border border-white/15 object-cover bg-[#131720]`}
      loading="lazy"
    />
  );
};

const Sparkline: React.FC<{ data: number[]; positive: boolean }> = ({ data, positive }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 72;
      const y = 22 - ((v - min) / range) * 18;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width="74" height="24" className="overflow-visible">
      <polyline
        fill="none"
        stroke={positive ? '#10B981' : '#FB7185'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
};

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ session }) => {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<'All' | LeaderboardEntry['tier']>('All');
  const [chainFilter, setChainFilter] = useState<'All' | 'EVM' | 'SOL' | 'Multi'>('All');

  const rows = useMemo(() => {
    return LEADERBOARD_DATA.filter((row) => {
      const matchTier = tierFilter === 'All' || row.tier === tierFilter;
      const matchChain = chainFilter === 'All' || row.primaryChain === chainFilter;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        row.handle.toLowerCase().includes(q) ||
        row.displayName.toLowerCase().includes(q) ||
        row.topCampaign.toLowerCase().includes(q);
      return matchTier && matchChain && matchQ;
    });
  }, [search, tierFilter, chainFilter]);

  return (
    <div className="space-y-5">
      {/* Pinned User Standing */}
      {session.xConnected && (
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-emerald-500/5 to-transparent p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-mono-num text-sm font-bold text-[#080A0D]">
                #11
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">Your Current Standing</span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    {session.xHandle}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {session.joinedCampaignIds.length} active campaigns • Invite creators via
                  Referrals to boost your Signal Score
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <div className="text-[11px] text-slate-400">Signal Score</div>
                <div className="font-mono-num text-base font-bold text-emerald-300">
                  {session.xSignalScore}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Est. Genesis Payout</div>
                <div className="font-mono-num text-base font-bold text-amber-300">
                  ${(1240 + session.joinedCampaignIds.length * 320).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="strata-card flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search @handle, creator, or campaign..."
            className="w-full rounded-xl border border-white/10 bg-[#080A0D] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400/50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Apex', 'Vanguard', 'Signal', 'Rising'] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                tierFilter === tier
                  ? 'bg-amber-400 text-[#080A0D]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
              }`}
            >
              {tier}
            </button>
          ))}
          <div className="mx-1 hidden h-4 w-px bg-white/10 sm:block" />
          {(['All', 'EVM', 'SOL', 'Multi'] as const).map((ch) => (
            <button
              key={ch}
              onClick={() => setChainFilter(ch)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                chainFilter === ch
                  ? 'bg-white/15 text-white border border-white/25'
                  : 'text-slate-400 hover:bg-white/[0.05]'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="strata-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5">Rank</th>
                <th className="px-4 py-3.5">Creator</th>
                <th className="px-4 py-3.5">Tier</th>
                <th className="px-4 py-3.5 text-right">Signal Score</th>
                <th className="px-4 py-3.5 text-right">Mindshare</th>
                <th className="px-4 py-3.5 text-right">7d Trend</th>
                <th className="px-4 py-3.5 text-right">Impressions</th>
                <th className="px-4 py-3.5 text-right">Est. Reward</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {rows.map((row) => (
                <tr key={row.handle} className="transition hover:bg-white/[0.025]">
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono-num text-xs font-bold ${
                        row.rank === 1
                          ? 'bg-amber-400 text-[#080A0D]'
                          : row.rank === 2
                          ? 'bg-slate-200 text-[#080A0D]'
                          : row.rank === 3
                          ? 'bg-orange-400 text-[#080A0D]'
                          : 'bg-white/[0.05] text-slate-300'
                      }`}
                    >
                      {row.rank}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <a
                      href={row.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3"
                    >
                      <CreatorAvatar
                        avatarUrl={row.avatarUrl}
                        initials={row.initials}
                        avatarBg={row.avatarBg}
                        displayName={row.displayName}
                      />
                      <div>
                        <div className="flex items-center gap-1.5 font-semibold text-white group-hover:text-amber-300 transition">
                          <span>{row.displayName}</span>
                          {row.verified && <BadgeCheck className="h-3.5 w-3.5 text-sky-400" />}
                          <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-70 transition" />
                        </div>
                        <div className="text-xs text-slate-400">
                          {row.handle} • <span className="text-slate-500">{row.topCampaign}</span>
                        </div>
                      </div>
                    </a>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        row.tier === 'Apex'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                          : row.tier === 'Vanguard'
                          ? 'bg-purple-500/15 text-purple-300 border border-purple-500/25'
                          : row.tier === 'Signal'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                          : 'bg-slate-500/15 text-slate-300 border border-slate-500/25'
                      }`}
                    >
                      <Award className="h-3 w-3" />
                      {row.tier}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num font-bold text-emerald-300">
                    {row.signalScore.toFixed(1)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num font-semibold text-white">
                    {row.mindsharePct.toFixed(2)}%
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2.5">
                      <Sparkline data={row.sparkline} positive={row.delta7d >= 0} />
                      <span
                        className={`inline-flex items-center gap-0.5 font-mono-num text-xs font-semibold ${
                          row.delta7d >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {row.delta7d >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {row.delta7d >= 0 ? `+${row.delta7d}%` : `${row.delta7d}%`}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num text-xs text-slate-300">
                    {row.impressions}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono-num font-bold text-amber-300">
                    ${row.estRewardUsd.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
