import React, { useMemo, useState } from 'react';
import { Search, Users, Shield, Calendar, CheckCircle2, ArrowRight, PlusCircle } from 'lucide-react';
import { Campaign, CampaignCategory, CampaignStatus, UserSession } from '../types';

interface CampaignsViewProps {
  session: UserSession;
  campaigns: Campaign[];
  onSelectCampaign: (campaign: Campaign) => void;
  onOpenCreateCampaign: () => void;
}

const CATEGORIES: CampaignCategory[] = ['All', 'L1 / L2', 'AI x Crypto', 'DeFi', 'RWA', 'DePIN'];
const STATUSES: ('All' | CampaignStatus)[] = ['All', 'Live', 'Upcoming Q1 27'];

export const CampaignsView: React.FC<CampaignsViewProps> = ({
  session,
  campaigns,
  onSelectCampaign,
  onOpenCreateCampaign,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CampaignCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | CampaignStatus>('All');

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      const matchesCat = category === 'All' || c.category === category;
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.ticker.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [category, statusFilter, search]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="strata-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search protocol, ticker ($AETH), or narrative..."
              className="w-full rounded-xl border border-white/10 bg-[#080A0D] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === s
                    ? 'bg-amber-400 text-[#080A0D]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                }`}
              >
                {s}
              </button>
            ))}
            <button
              onClick={onOpenCreateCampaign}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Create Campaign
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Campaign Grid */}
      {filtered.length === 0 ? (
        <div className="strata-card rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-white">No campaigns match your filters.</p>
          <p className="mt-1 text-xs text-slate-400">Try clearing the search or switching categories.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((camp) => {
            const joined = session.joinedCampaignIds.includes(camp.id);
            const pct = Math.min(100, Math.round((camp.participants / camp.maxParticipants) * 100));

            return (
              <div
                key={camp.id}
                onClick={() => onSelectCampaign(camp)}
                className="strata-card strata-card-hover flex cursor-pointer flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {camp.logoUrl ? (
                        <img
                          src={camp.logoUrl}
                          alt={camp.name}
                          className="h-11 w-16 shrink-0 rounded-xl bg-[#FAF6EC] object-contain px-1.5 py-1 border border-white/15"
                        />
                      ) : (
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-[#080A0D]"
                          style={{ backgroundColor: camp.accentColor }}
                        >
                          {camp.monogram}
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-base font-bold text-white">{camp.name}</h3>
                          <span className="font-mono-num text-xs text-slate-400">{camp.ticker}</span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-400">{camp.category}</span>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        camp.status === 'Live'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                          : 'bg-sky-500/15 text-sky-300 border border-sky-500/25'
                      }`}
                    >
                      {camp.status}
                    </span>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-slate-300">{camp.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {camp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono-num text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-slate-400">Reward Pool</div>
                      <div className="font-mono-num text-base font-bold text-amber-300">
                        ${camp.rewardPoolUsd.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">Allocation</div>
                      <div className="font-mono-num text-xs font-semibold text-white">
                        {camp.tokenAllocation}
                      </div>
                    </div>
                  </div>

                  {/* Capacity Bar */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {camp.participants.toLocaleString()} / {camp.maxParticipants.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3 text-emerald-400" />
                        Min Signal {camp.minSignalScore}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: camp.accentColor }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {camp.launchDate}
                    </span>
                    {joined ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Joined
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300">
                        Inspect & Join
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
