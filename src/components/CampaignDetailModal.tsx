import React from 'react';
import { X, CheckCircle2, Shield, Users, Calendar, Sparkles } from 'lucide-react';
import { XIcon } from './XIcon';
import { Campaign, UserSession } from '../types';

interface CampaignDetailModalProps {
  campaign: Campaign | null;
  session: UserSession;
  onClose: () => void;
  onJoinCampaign: (campaignId: string) => void;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
}

export const CampaignDetailModal: React.FC<CampaignDetailModalProps> = ({
  campaign,
  session,
  onClose,
  onJoinCampaign,
  onOpenAuth,
}) => {
  if (!campaign) return null;

  const isJoined = session.joinedCampaignIds.includes(campaign.id);

  const handleAction = () => {
    if (!session.isAuthenticated) {
      onClose();
      onOpenAuth('signin');
      return;
    }
    if (!session.xConnected) {
      onClose();
      onOpenAuth('connect-x');
      return;
    }
    onJoinCampaign(campaign.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1016] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/[0.07] p-6">
          <div className="flex items-center gap-3.5">
            {campaign.logoUrl ? (
              <img
                src={campaign.logoUrl}
                alt={campaign.name}
                className="h-12 w-20 shrink-0 rounded-xl bg-[#FAF6EC] object-contain px-2 py-1 border border-white/15"
              />
            ) : (
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl font-display text-base font-bold text-[#080A0D]"
                style={{ backgroundColor: campaign.accentColor }}
              >
                {campaign.monogram}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">{campaign.name}</h3>
                <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono-num text-xs text-slate-200">
                  {campaign.ticker}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {campaign.category} • {campaign.epochWindow}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-5">
          <p className="text-sm leading-relaxed text-slate-300">{campaign.description}</p>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <div className="text-[11px] text-slate-400">Reward Pool</div>
              <div className="mt-1 font-mono-num text-sm font-bold text-amber-300">
                ${campaign.rewardPoolUsd.toLocaleString()}
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <Users className="h-3 w-3" /> Creators
              </div>
              <div className="mt-1 font-mono-num text-sm font-bold text-white">
                {campaign.participants.toLocaleString()}
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <Shield className="h-3 w-3 text-emerald-400" /> Min Signal
              </div>
              <div className="mt-1 font-mono-num text-sm font-bold text-emerald-300">
                {campaign.minSignalScore}+
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Campaign Deliverables
            </h4>
            <div className="space-y-2">
              {campaign.deliverables.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-xs"
                >
                  <span className="text-slate-200">{d.label}</span>
                  <span className="shrink-0 font-mono-num font-bold text-amber-300">
                    +{d.points} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              Launch: {campaign.launchDate}
            </span>

            {isJoined ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Joined Campaign
              </span>
            ) : !session.isAuthenticated ? (
              <button
                onClick={handleAction}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
              >
                <Sparkles className="h-4 w-4" />
                Sign In to Join
              </button>
            ) : !session.xConnected ? (
              <button
                onClick={handleAction}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-400"
              >
                <XIcon className="h-4 w-4" />
                Connect X to Join Campaign
              </button>
            ) : (
              <button
                onClick={handleAction}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
              >
                Join Campaign Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
