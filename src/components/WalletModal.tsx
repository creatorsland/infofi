import React from 'react';
import { X } from 'lucide-react';
import { UserSession } from '../types';
import { WalletsView } from './WalletsView';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: UserSession;
  onSaveWallets: (evmAddress: string, solAddress: string) => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  session,
  onSaveWallets,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-lg bg-white/5 p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Close wallet modal"
        >
          <X className="h-4 w-4" />
        </button>
        <WalletsView session={session} onSaveWallets={onSaveWallets} />
      </div>
    </div>
  );
};
