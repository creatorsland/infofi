import React from 'react';
import { Menu, Wallet, LogIn, LogOut, ShieldCheck, PlusCircle } from 'lucide-react';
import { XIcon } from './XIcon';
import { NavTab, UserSession } from '../types';

interface TopBarProps {
  activeTab: NavTab;
  session: UserSession;
  onOpenAuth: (mode: 'signin' | 'connect-x') => void;
  onOpenWallets: () => void;
  onOpenCreateCampaign: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
  onOpenMobileNav: () => void;
}

const TAB_TITLES: Record<NavTab, { title: string; subtitle: string }> = {
  overview: {
    title: 'Dashboard',
    subtitle: 'Creator Lands • Q1 2027 InfoFi Campaign Network',
  },
  campaigns: {
    title: 'Campaign Directory',
    subtitle: 'Discover, create & join signal-verified creator campaigns',
  },
  leaderboard: {
    title: 'Mindshare Leaderboard',
    subtitle: 'Real-time creator ranking weighted by anti-bot Signal Score',
  },
  referrals: {
    title: 'Referrals',
    subtitle: 'Invite creators with your X username referral code & earn +5% Signal Boost',
  },
  wallets: {
    title: 'Payout Wallet Hub',
    subtitle: 'Submit EVM & Solana addresses for 2027 token distributions',
  },
  profile: {
    title: 'My Creator Profile',
    subtitle: 'All connected accounts, X authorization, wallets & campaign activity',
  },
};

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  session,
  onOpenAuth,
  onOpenWallets,
  onOpenCreateCampaign,
  onOpenProfile,
  onLogout,
  onOpenMobileNav,
}) => {
  const meta = TAB_TITLES[activeTab];
  const hasAnyWallet = Boolean(session.evmAddress || session.solAddress);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.07] bg-[#080A0D]/85 px-4 py-3.5 backdrop-blur-xl sm:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:bg-white/[0.08] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            {meta.title}
          </h1>
          <p className="hidden text-xs text-slate-400 sm:block">{meta.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Create Campaign Quick Button */}
        <button
          onClick={onOpenCreateCampaign}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>Create Campaign</span>
        </button>

        {/* Wallet Address Submit Pill */}
        <button
          onClick={onOpenWallets}
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            hasAnyWallet
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
              : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-amber-400/40 hover:bg-white/[0.08]'
          }`}
        >
          <Wallet className="h-3.5 w-3.5" />
          <span className="hidden md:inline">
            {hasAnyWallet ? 'Wallets Submitted' : 'Submit Wallets'}
          </span>
          {hasAnyWallet && <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />}
        </button>

        {/* Auth / Connect X Controls */}
        {!session.isAuthenticated ? (
          <button
            onClick={() => onOpenAuth('signin')}
            className="flex items-center gap-2 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-[#080A0D] shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Sign In</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            {!session.xConnected && (
              <button
                onClick={() => onOpenAuth('connect-x')}
                className="flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
              >
                <XIcon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Authorize X</span>
              </button>
            )}
            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] pl-3 pr-1.5 py-1">
              <button
                onClick={onOpenProfile}
                className="max-w-[120px] truncate text-xs font-medium text-slate-200 hover:text-amber-300"
                title="View full profile"
              >
                {session.xConnected ? session.xHandle : session.googleEmail}
              </button>
              <button
                onClick={onLogout}
                title="Sign out"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-rose-300 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
