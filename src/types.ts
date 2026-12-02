export type NavTab = 'overview' | 'campaigns' | 'leaderboard' | 'referrals' | 'wallets' | 'profile';

export type CampaignCategory = 'All' | 'DeFi' | 'L1 / L2' | 'AI x Crypto' | 'DePIN' | 'RWA';
export type CampaignStatus = 'Live' | 'Upcoming Q1 27' | 'Ended';

export interface CampaignTask {
  id: string;
  label: string;
  points: number;
  type: 'post' | 'thread' | 'reply' | 'quote';
}

export interface Campaign {
  id: string;
  slug: string;
  name: string;
  ticker: string;
  tagline: string;
  description: string;
  category: Exclude<CampaignCategory, 'All'>;
  status: CampaignStatus;
  rewardPoolUsd: number;
  tokenAllocation: string;
  epochWindow: string;
  launchDate: string;
  participants: number;
  maxParticipants: number;
  mindshareShare: number;
  minSignalScore: number;
  accentColor: string;
  monogram: string;
  logoUrl?: string;
  tags: string[];
  deliverables: CampaignTask[];
  featured?: boolean;
  createdByUser?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  handle: string;
  displayName: string;
  avatarUrl: string;
  xUrl: string;
  avatarBg: string;
  initials: string;
  verified: boolean;
  tier: 'Apex' | 'Vanguard' | 'Signal' | 'Rising';
  signalScore: number;
  mindsharePct: number;
  delta7d: number;
  impressions: string;
  engagementRate: string;
  estRewardUsd: number;
  primaryChain: 'EVM' | 'SOL' | 'Multi';
  topCampaign: string;
  sparkline: number[];
}

export interface UserSession {
  isAuthenticated: boolean;
  loginMethod: 'google' | 'twitter' | null;
  googleEmail: string | null;
  googleName: string | null;
  xConnected: boolean;
  xHandle: string | null;
  xDisplayName: string | null;
  xSignalScore: number;
  evmAddress: string;
  solAddress: string;
  joinedCampaignIds: string[];
  completedTaskIds: string[];
}
