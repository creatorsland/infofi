import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { OverviewView } from './components/OverviewView';
import { CampaignsView } from './components/CampaignsView';
import { LeaderboardView } from './components/LeaderboardView';
import { DashboardView } from './components/DashboardView';
import { WalletsView } from './components/WalletsView';
import { ProfileView } from './components/ProfileView';
import { AuthModal } from './components/AuthModal';
import { WalletModal } from './components/WalletModal';
import { CampaignDetailModal } from './components/CampaignDetailModal';
import { CreateCampaignModal } from './components/CreateCampaignModal';
import { CAMPAIGNS } from './data/mockData';
import { Campaign, NavTab, UserSession } from './types';

const STORAGE_KEY = 'stratafi_session_v1';
const CUSTOM_CAMPAIGNS_KEY = 'stratafi_custom_campaigns_v1';

const DEFAULT_SESSION: UserSession = {
  isAuthenticated: false,
  loginMethod: null,
  googleEmail: null,
  googleName: null,
  xConnected: false,
  xHandle: null,
  xDisplayName: null,
  xSignalScore: 0,
  evmAddress: '',
  solAddress: '',
  joinedCampaignIds: [],
  completedTaskIds: [],
};

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'signin' | 'connect-x' }>({
    open: false,
    mode: 'signin',
  });
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [createCampaignOpen, setCreateCampaignOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [customCampaigns, setCustomCampaigns] = useState<Campaign[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_CAMPAIGNS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const allCampaigns = [...customCampaigns, ...CAMPAIGNS];

  const [session, setSession] = useState<UserSession>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_SESSION, ...JSON.parse(raw) } : DEFAULT_SESSION;
    } catch {
      return DEFAULT_SESSION;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    localStorage.setItem(CUSTOM_CAMPAIGNS_KEY, JSON.stringify(customCampaigns));
  }, [customCampaigns]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleGoogleLogin = (email: string, name: string) => {
    setSession((prev) => ({
      ...prev,
      isAuthenticated: true,
      loginMethod: 'google',
      googleEmail: email,
      googleName: name,
    }));
    showToast(`Signed in with Google (${email}). Authorize X anytime to join campaigns!`);
  };

  const handleTwitterLogin = (handle: string, displayName: string) => {
    setSession((prev) => ({
      ...prev,
      isAuthenticated: true,
      loginMethod: 'twitter',
      xConnected: true,
      xHandle: handle,
      xDisplayName: displayName,
      xSignalScore: prev.xSignalScore || 78.4,
    }));
    showToast(`Authorized with X (${handle})! Click your profile at the bottom to view details.`);
  };

  const handleConnectXInside = (handle: string, displayName: string) => {
    setSession((prev) => ({
      ...prev,
      xConnected: true,
      xHandle: handle,
      xDisplayName: displayName,
      xSignalScore: prev.xSignalScore || 81.2,
    }));
    showToast(`X account ${handle} authorized! Click your profile at the bottom to view everything.`);
  };

  const handleLogout = () => {
    setSession(DEFAULT_SESSION);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Signed out of StrataFi.');
  };

  const handleSaveWallets = (evmAddress: string, solAddress: string) => {
    setSession((prev) => ({ ...prev, evmAddress, solAddress }));
    showToast('EVM & Solana payout addresses saved.');
  };

  const handleJoinCampaign = (campaignId: string) => {
    setSession((prev) => {
      if (prev.joinedCampaignIds.includes(campaignId)) return prev;
      return {
        ...prev,
        joinedCampaignIds: [...prev.joinedCampaignIds, campaignId],
      };
    });
    showToast('Successfully joined campaign! Track deliverables in Creator Studio.');
  };

  const handleToggleTask = (taskId: string) => {
    setSession((prev) => {
      const exists = prev.completedTaskIds.includes(taskId);
      return {
        ...prev,
        completedTaskIds: exists
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [...prev.completedTaskIds, taskId],
      };
    });
  };

  const handleCreateCampaign = (newCampaign: Campaign) => {
    setCustomCampaigns((prev) => [newCampaign, ...prev]);
    setActiveTab('campaigns');
    showToast(`Campaign "${newCampaign.name}" is now live!`);
  };

  return (
    <div className="flex min-h-screen bg-[#080A0D] bg-strata-grid text-[#F4F5F7]">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        session={session}
        campaignCount={allCampaigns.length}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onOpenCreateCampaign={() => setCreateCampaignOpen(true)}
        mobileOpen={mobileNavOpen}
        setMobileOpen={setMobileNavOpen}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeTab={activeTab}
          session={session}
          onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
          onOpenWallets={() => setWalletModalOpen(true)}
          onOpenCreateCampaign={() => setCreateCampaignOpen(true)}
          onOpenProfile={() => setActiveTab('profile')}
          onLogout={handleLogout}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-7 lg:py-8">
          <div className="mx-auto max-w-7xl">
            {activeTab === 'overview' && (
              <OverviewView
                session={session}
                campaigns={allCampaigns}
                onNavigate={setActiveTab}
                onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
                onOpenWallets={() => setWalletModalOpen(true)}
                onSelectCampaign={setSelectedCampaign}
              />
            )}
            {activeTab === 'campaigns' && (
              <CampaignsView
                session={session}
                campaigns={allCampaigns}
                onSelectCampaign={setSelectedCampaign}
                onOpenCreateCampaign={() => setCreateCampaignOpen(true)}
              />
            )}
            {activeTab === 'leaderboard' && <LeaderboardView session={session} />}
            {activeTab === 'dashboard' && (
              <DashboardView
                session={session}
                campaigns={allCampaigns}
                onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
                onOpenWallets={() => setWalletModalOpen(true)}
                onNavigate={setActiveTab}
                onToggleTask={handleToggleTask}
                onSelectCampaign={setSelectedCampaign}
              />
            )}
            {activeTab === 'wallets' && (
              <WalletsView session={session} onSaveWallets={handleSaveWallets} />
            )}
            {activeTab === 'profile' && (
              <ProfileView
                session={session}
                campaigns={allCampaigns}
                onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
                onOpenWallets={() => setWalletModalOpen(true)}
                onOpenCreateCampaign={() => setCreateCampaignOpen(true)}
                onSelectCampaign={setSelectedCampaign}
                onNavigate={setActiveTab}
                onLogout={handleLogout}
              />
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <AuthModal
        mode={authModal.mode}
        isOpen={authModal.open}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onGoogleLogin={handleGoogleLogin}
        onTwitterLogin={handleTwitterLogin}
        onConnectXInside={handleConnectXInside}
      />

      <WalletModal
        isOpen={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        session={session}
        onSaveWallets={handleSaveWallets}
      />

      <CreateCampaignModal
        isOpen={createCampaignOpen}
        onClose={() => setCreateCampaignOpen(false)}
        onCreateCampaign={handleCreateCampaign}
      />

      <CampaignDetailModal
        campaign={selectedCampaign}
        session={session}
        onClose={() => setSelectedCampaign(null)}
        onJoinCampaign={handleJoinCampaign}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-400/35 bg-[#12161F]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
