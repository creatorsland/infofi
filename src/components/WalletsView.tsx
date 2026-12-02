import React, { useState } from 'react';
import { Wallet, CheckCircle2, Copy, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { UserSession } from '../types';

interface WalletsViewProps {
  session: UserSession;
  onSaveWallets: (evmAddress: string, solAddress: string) => void;
}

const EVM_REGEX = /^0x[a-fA-F0-9]{40}$/;
const SOL_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export const WalletsView: React.FC<WalletsViewProps> = ({ session, onSaveWallets }) => {
  const [evm, setEvm] = useState(session.evmAddress);
  const [sol, setSol] = useState(session.solAddress);
  const [error, setError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [copied, setCopied] = useState<'evm' | 'sol' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedBanner(false);

    const evmTrim = evm.trim();
    const solTrim = sol.trim();

    if (!evmTrim && !solTrim) {
      setError('Please enter at least one payout address (EVM or Solana).');
      return;
    }
    if (evmTrim && !EVM_REGEX.test(evmTrim)) {
      setError('Invalid EVM address. Must start with 0x followed by 40 hex characters.');
      return;
    }
    if (solTrim && !SOL_REGEX.test(solTrim)) {
      setError('Invalid Solana address. Must be a valid Base58 address (32–44 chars).');
      return;
    }

    onSaveWallets(evmTrim, solTrim);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3500);
  };

  const fillSample = () => {
    setEvm('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
    setSol('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU');
    setError('');
  };

  const copyAddr = (type: 'evm' | 'sol', val: string) => {
    if (!val) return;
    navigator.clipboard.writeText(val);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="strata-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Payout Wallet Submission
              </h2>
              <p className="text-xs text-slate-400">
                Submit your EVM & Solana addresses directly — no browser wallet signature required.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fillSample}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/[0.08]"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Fill Sample Addresses
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* EVM Input */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-200">
                EVM Address (Ethereum / Arbitrum / Base / Optimism)
              </label>
              {session.evmAddress && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                </span>
              )}
            </div>
            <div className="relative flex items-center">
              <input
                type="text"
                value={evm}
                onChange={(e) => setEvm(e.target.value)}
                placeholder="0x..."
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] py-3 pl-4 pr-11 font-mono-num text-xs text-white placeholder-slate-600 outline-none focus:border-amber-400 sm:text-sm"
              />
              {evm && (
                <button
                  type="button"
                  onClick={() => copyAddr('evm', evm)}
                  className="absolute right-3 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  title="Copy EVM address"
                >
                  {copied === 'evm' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* SOL Input */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-200">
                Solana (SOL) Address
              </label>
              {session.solAddress && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                </span>
              )}
            </div>
            <div className="relative flex items-center">
              <input
                type="text"
                value={sol}
                onChange={(e) => setSol(e.target.value)}
                placeholder="Solana Base58 address..."
                className="w-full rounded-xl border border-white/15 bg-[#080A0D] py-3 pl-4 pr-11 font-mono-num text-xs text-white placeholder-slate-600 outline-none focus:border-emerald-400 sm:text-sm"
              />
              {sol && (
                <button
                  type="button"
                  onClick={() => copyAddr('sol', sol)}
                  className="absolute right-3 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  title="Copy SOL address"
                >
                  {copied === 'sol' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          {savedBanner && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Payout addresses verified & saved for Q1 2027 reward distributions!
            </div>
          )}

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
            <p className="text-[11px] text-slate-400">
              Read-only submission. Never share private keys or seed phrases.
            </p>
            <button
              type="submit"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-[#080A0D] shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
            >
              Save Payout Addresses
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
