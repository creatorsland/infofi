import React from 'react';
import {
  Compass,
  Flame,
  Trophy,
  LayoutDashboard,
  Wallet,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { XIcon } from './XIcon';
import { NavTab, UserSession } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  session: UserSession;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
  { id: 'overview', label: 'Pulse Overview', icon: Compass },
  { id: 'campaigns', label: 'Campaigns', icon: Flame, badge: '6' },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'dashboard', label: 'Creator Studio', icon: LayoutDashboard },
  { id: 'wallets', label: 'Payout Wallets', icon: Wallet },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  session,
  onOpenAuth,
  mobileOpen,
  setMobileOpen,
}) => {
  const walletCount = (session.evmAddress ? 1 : 0) + (session.solAddress ? 1 : 0);

  const content = (
    <aside className="flex h-full w-64 flex-col border-r border-white/[0.08] bg-[#0A0D12]/95 backdrop-blur-xl">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">
        <button
          onClick={() => {
            setActiveTab('overview');
            setMobileOpen(false);
          }}
          className="flex items-center gap-3 text-left"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 shadow-lg shadow-amber-500/20">
            <Sparkles className="h-4.5 w-4.5 text-[#080A0D]" strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-bold tracking-tight text-white">StrataFi</span>
              <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-num text-[10px] font-semibold text-amber-300 border border-amber-500/25">
                2027
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Signal Attention Protocol</p>
          </div>
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Genesis Epoch Pill */}
      <div className="mx-4 mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Genesis Q1 ’27
          </span>
          <span className="font-mono-num text-[11px] text-emerald-200/80">$950K Pool</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-400">Pre-season registration & signal indexing live</p>
      </div>

      {/* Navigation Links */}
      <nav className="mt-5 flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileOpen(false);
              }}
              className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-amber-500/12 text-amber-300 border border-amber-500/25 shadow-sm'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-4.5 w-4.5 transition-colors ${
                    isActive ? 'text-amber-400' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                />
                {item.label}
              </span>
              {item.badge && (
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono-num text-[11px] ${
                    isActive
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {item.id === 'wallets' && walletCount > 0 && (
                <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono-num text-[10px] text-emerald-300">
                  {walletCount}/2
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Identity Card */}
      <div className="border-t border-white/[0.07] p-4">
        {!session.isAuthenticated ? (
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
            <p className="text-xs font-semibold text-white">Creator Access</p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Sign in with Google or X to join 2027 campaigns.
            </p>
            <button
              onClick={() => onOpenAuth('signin')}
              className="mt-3 w-full rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-[#080A0D] transition hover:bg-amber-300"
            >
              Connect Account
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {session.googleName || session.xDisplayName || 'Creator'}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {session.googleEmail || session.xHandle}
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Active
              </span>
            </div>

            {session.xConnected ? (
              <div className="flex items-center justify-between rounded-lg bg-sky-500/10 px-2.5 py-1.5 border border-sky-500/20">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-sky-300">
                  <XIcon className="h-3.5 w-3.5" />
                  {session.xHandle}
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              </div>
            ) : (
              <button
                onClick={() => onOpenAuth('connect-x')}
                className="flex w-full items-center justify-between rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/20 transition"
              >
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Connect X to Join
                </span>
                <span>→</span>
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:shrink-0">{content}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
