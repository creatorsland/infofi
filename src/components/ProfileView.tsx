import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Mail,
  Wallet,
  Flame,
  Trophy,
  Sparkles,
  LogOut,
  PlusCircle,
  ExternalLink,
} from 'lucide-react';
import { Campaign, NavTab, UserSession } from '../types';
import { XIcon } from './XIcon';

interface ProfileViewProps {
  session: UserSession;
  campaigns: Campaign[];
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  onOpenWallets: () => void;
  onOpenCreateCampaign: () => void;
  onSelectCampaign: (campaign: Campaign) => void;
  onNavigate: (tab: NavTab) => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  session,
  campaigns,
  onOpenAuth,
  onOpenWallets,
  onOpenCreateCampaign,
  onSelectCampaign,
  onNavigate,
  onLogout,
}) => {
  const [copied, setCopied] = useState<'evm' | 'sol' | null>(null);

  if (!session.isAuthenticated) {
    return (
      <div className="strata-card mx-auto max-w-xl rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-white">Creator Profile</h2>
        <p className="mt-2 text-sm text-slate-400">
          Sign in with Google or authorize X (Twitter) to view your complete creator profile,
          connected accounts, wallets, and campaigns.
        </p>
        <button
          onClick={() => onOpenAuth('signin')}
          className="mt-6 rounded-xl bg-amber-400 px-6 py-2.5 text-sm font-bold text-[#080A0D] hover:bg-amber-300"
        >
          Sign In / Authorize X
        </button>
      </div>
    );
  }

  const joinedCampaigns = campaigns.filter((c) => session.joinedCampaignIds.includes(c.id));
  const createdCampaigns = campaigns.filter((c) => c.createdByUser);
  const estPoints = session.completedTaskIds.length * 320 + joinedCampaigns.length * 150;
  const estUsd = session.xConnected ? 1240 + session.completedTaskIds.length * 320 : 0;

  const copyAddr = (type: 'evm' | 'sol', val: string) => {
    if (!val) return;
    navigator.clipboard.writeText(val);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Profile Banner */}
      <div className="strata-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 font-display text-xl font-bold text-[#080A0D] shadow-lg shadow-amber-500/20">
              {(session.xDisplayName || session.googleName || 'C').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold text-white">
                  {session.xDisplayName || session.googleName || 'StrataFi Creator'}
                </h2>
                {session.xConnected && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                    <XIcon className="h-3 w-3" />
                    {session.xHandle}
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {session.googleEmail || 'Signed in via X Authorization'} • Genesis Q1 2027 Member
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenCreateCampaign}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
            >
              <PlusCircle className="h-4 w-4" />
              Create Campaign
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/15"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Connected Accounts + Wallets Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Connected Accounts */}
        <div className="strata-card rounded-2xl p-5 space-y-4">
          <h3 className="font-display text-sm font-bold text-white">Connected Accounts</h3>

          {/* Google */}
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-bold text-[#080A0D] text-sm">
                G
              </div>
              <div>
                <div className="text-xs font-bold text-white">Google / Gmail</div>
                <div className="text-[11px] text-slate-400">
                  {session.googleEmail ? session.googleEmail : 'Not linked'}
                </div>
              </div>
            </div>
            {session.googleEmail ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Mail className="h-3.5 w-3.5" /> Optional
              </span>
            )}
          </div>

          {/* X / Twitter */}
          <div className="flex items-center justify-between rounded-xl border border-sky-500/20 bg-sky-500/[0.05] p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white">
                <XIcon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">X (Twitter) Authorization</div>
                <div className="text-[11px] text-slate-300">
                  {session.xConnected
                    ? `${session.xHandle} • Signal Score ${session.xSignalScore}`
                    : 'Required to join campaigns & track mindshare'}
                </div>
              </div>
            </div>
            {session.xConnected ? (
              <button
                onClick={() => onOpenAuth('connect-x')}
                className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25"
              >
                Switch X
              </button>
            ) : (
              <button
                onClick={() => onOpenAuth('connect-x')}
                className="rounded-lg bg-sky-500 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-sky-400"
              >
                Authorize X
              </button>
            )}
          </div>
        </div>

        {/* Payout Wallets */}
        <div className="strata-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-white">Submitted Payout Wallets</h3>
            <button
              onClick={onOpenWallets}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              Edit Addresses →
            </button>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>EVM Address (ETH / ARB / BASE)</span>
                {session.evmAddress && (
                  <button
                    onClick={() => copyAddr('evm', session.evmAddress)}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                  >
                    {copied === 'evm' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    Copy
                  </button>
                )}
              </div>
              <div className="mt-1 truncate font-mono-num text-xs font-semibold text-white">
                {session.evmAddress || 'Not submitted yet'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Solana (SOL) Address</span>
                {session.solAddress && (
                  <button
                    onClick={() => copyAddr('sol', session.solAddress)}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                  >
                    {copied === 'sol' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    Copy
                  </button>
                )}
              </div>
              <div className="mt-1 truncate font-mono-num text-xs font-semibold text-white">
                {session.solAddress || 'Not submitted yet'}
              </div>
            </div>
          </div>

          {!session.evmAddress && !session.solAddress && (
            <button
              onClick={onOpenWallets}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400/20"
            >
              <Wallet className="h-3.5 w-3.5" />
              Submit EVM & SOL Wallets
            </button>
          )}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="strata-card rounded-2xl p-4">
          <div className="text-xs text-slate-400">Signal Score</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-emerald-300">
            {session.xConnected ? session.xSignalScore : '—'}
          </div>
        </div>
        <div className="strata-card rounded-2xl p-4">
          <div className="text-xs text-slate-400">Genesis Points</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-white">
            {estPoints.toLocaleString()}
          </div>
        </div>
        <div className="strata-card rounded-2xl p-4">
          <div className="text-xs text-slate-400">Est. Rewards</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-amber-300">
            ${estUsd.toLocaleString()}
          </div>
        </div>
        <div className="strata-card rounded-2xl p-4">
          <div className="text-xs text-slate-400">Joined / Created</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-sky-300">
            {joinedCampaigns.length} / {createdCampaigns.length}
          </div>
        </div>
      </div>

      {/* Joined Campaigns & Created Campaigns */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white">
              <Trophy className="h-4 w-4 text-amber-400" />
              Joined Campaigns ({joinedCampaigns.length})
            </h3>
            <button
              onClick={() => onNavigate('campaigns')}
              className="text-xs font-semibold text-amber-300 hover:underline"
            >
              Explore →
            </button>
          </div>
          {joinedCampaigns.length === 0 ? (
            <p className="mt-4 text-xs text-slate-400">No campaigns joined yet.</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {joinedCampaigns.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectCampaign(c)}
                  className="flex w-full items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-left hover:border-amber-400/35"
                >
                  <div>
                    <div className="text-xs font-bold text-white">{c.name}</div>
                    <div className="text-[11px] text-slate-400">{c.epochWindow}</div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="strata-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white">
              <Flame className="h-4 w-4 text-emerald-400" />
              Campaigns Created by You ({createdCampaigns.length})
            </h3>
            <button
              onClick={onOpenCreateCampaign}
              className="text-xs font-semibold text-amber-300 hover:underline"
            >
              + New
            </button>
          </div>
          {createdCampaigns.length === 0 ? (
            <p className="mt-4 text-xs text-slate-400">
              You haven’t launched a campaign yet. Click “Create Campaign” to launch one!
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {createdCampaigns.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectCampaign(c)}
                  className="flex w-full items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] px-3.5 py-2.5 text-left hover:border-emerald-400/45"
                >
                  <div>
                    <div className="text-xs font-bold text-white">
                      {c.name} ({c.ticker})
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Pool: ${c.rewardPoolUsd.toLocaleString()} • {c.status}
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-emerald-300" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
