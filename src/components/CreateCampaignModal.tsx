import React, { useState } from 'react';
import { X, PlusCircle, Trash2, Flame } from 'lucide-react';
import { Campaign, CampaignCategory, CampaignStatus, CampaignTask } from '../types';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCampaign: (campaign: Campaign) => void;
}

const CATEGORIES: Exclude<CampaignCategory, 'All'>[] = [
  'L1 / L2',
  'AI x Crypto',
  'DeFi',
  'RWA',
  'DePIN',
];

const ACCENT_COLORS = ['#F59E0B', '#10B981', '#38BDF8', '#E879F9', '#FB7185', '#A78BFA'];

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  isOpen,
  onClose,
  onCreateCampaign,
}) => {
  const [name, setName] = useState('');
  const [ticker, setTicker] = useState('$');
  const [category, setCategory] = useState<Exclude<CampaignCategory, 'All'>>('AI x Crypto');
  const [status, setStatus] = useState<CampaignStatus>('Live');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [rewardPoolUsd, setRewardPoolUsd] = useState('100000');
  const [tokenAllocation, setTokenAllocation] = useState('500K Tokens');
  const [launchDate, setLaunchDate] = useState('Jan 25, 2027');
  const [minSignalScore, setMinSignalScore] = useState('55');
  const [maxParticipants, setMaxParticipants] = useState('2000');
  const [tasks, setTasks] = useState<CampaignTask[]>([
    { id: 'custom-1', label: 'Publish a deep-dive X thread (5+ posts)', points: 400, type: 'thread' },
    { id: 'custom-2', label: 'Quote-tweet launch announcement with thesis', points: 200, type: 'quote' },
  ]);
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [newTaskPoints, setNewTaskPoints] = useState('250');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const addTask = () => {
    if (!newTaskLabel.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        label: newTaskLabel.trim(),
        points: Math.max(50, Number(newTaskPoints) || 200),
        type: 'post',
      },
    ]);
    setNewTaskLabel('');
  };

  const removeTask = (id: string) => {
    if (tasks.length <= 1) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Campaign / Protocol name is required.');
      return;
    }
    if (!tagline.trim()) {
      setError('Please enter a short tagline.');
      return;
    }

    const cleanTicker = ticker.trim().startsWith('$')
      ? ticker.trim().toUpperCase()
      : `$${ticker.trim().toUpperCase()}`;

    const monogram = name
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const newCampaign: Campaign = {
      id: `camp-${Date.now()}`,
      slug: name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: name.trim(),
      ticker: cleanTicker === '$' ? '$STRATA' : cleanTicker,
      tagline: tagline.trim(),
      description:
        description.trim() ||
        `${tagline.trim()} — Launched via StrataFi 2027 Campaign Studio.`,
      category,
      status,
      rewardPoolUsd: Math.max(1000, Number(rewardPoolUsd) || 100000),
      tokenAllocation: tokenAllocation.trim() || '500K Tokens',
      epochWindow: `Epoch 01 • ${launchDate}`,
      launchDate: launchDate.trim() || 'Jan 25, 2027',
      participants: 1,
      maxParticipants: Math.max(100, Number(maxParticipants) || 2000),
      mindshareShare: 5.0,
      minSignalScore: Math.min(95, Math.max(10, Number(minSignalScore) || 55)),
      accentColor: ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)],
      monogram: monogram || 'SF',
      tags: [`#${name.trim().replace(/\s+/g, '')}`, cleanTicker === '$' ? '$STRATA' : cleanTicker, category],
      deliverables: tasks,
      featured: true,
      createdByUser: true,
    };

    onCreateCampaign(newCampaign);
    setName('');
    setTagline('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1016] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-[#080A0D]">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-white">Create 2027 Campaign</h3>
              <p className="text-[11px] text-slate-400">
                Launch a new InfoFi attention campaign on StrataFi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Protocol / Campaign Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hyperion AI"
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">Ticker</label>
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                placeholder="$HYPR"
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<CampaignCategory, 'All'>)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CampaignStatus)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              >
                <option value="Live">Live</option>
                <option value="Upcoming Q1 27">Upcoming Q1 27</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">Tagline *</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="One-line summary of your protocol or campaign"
              className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what creators should cover and how mindshare is scored..."
              className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Reward Pool (USD)
              </label>
              <input
                type="number"
                value={rewardPoolUsd}
                onChange={(e) => setRewardPoolUsd(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Token Allocation
              </label>
              <input
                type="text"
                value={tokenAllocation}
                onChange={(e) => setTokenAllocation(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">Launch Date</label>
              <input
                type="text"
                value={launchDate}
                onChange={(e) => setLaunchDate(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Min Signal Score
              </label>
              <input
                type="number"
                value={minSignalScore}
                onChange={(e) => setMinSignalScore(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Max Creators
              </label>
              <input
                type="number"
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] px-3.5 py-2.5 font-mono-num text-sm text-white outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-2 border-t border-white/[0.07] pt-3">
            <label className="block text-xs font-semibold text-slate-300">
              Campaign Deliverables
            </label>
            <div className="space-y-1.5">
              {tasks.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-xs"
                >
                  <span className="text-slate-200">{t.label}</span>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-num font-bold text-amber-300">+{t.points} pts</span>
                    <button
                      type="button"
                      onClick={() => removeTask(t.id)}
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newTaskLabel}
                onChange={(e) => setNewTaskLabel(e.target.value)}
                placeholder="Add deliverable task..."
                className="flex-1 rounded-xl border border-white/15 bg-[#080A0D] px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
              />
              <input
                type="number"
                value={newTaskPoints}
                onChange={(e) => setNewTaskPoints(e.target.value)}
                className="w-20 rounded-xl border border-white/15 bg-[#080A0D] px-2.5 py-2 font-mono-num text-xs text-white outline-none"
              />
              <button
                type="button"
                onClick={addTask}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white hover:bg-white/[0.12]"
              >
                Add
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <div className="flex justify-end gap-2 border-t border-white/[0.07] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-[#080A0D] hover:bg-amber-300"
            >
              <PlusCircle className="h-4 w-4" />
              Launch Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
