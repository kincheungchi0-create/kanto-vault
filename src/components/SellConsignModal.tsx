import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

interface SellConsignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SellConsignModal: React.FC<SellConsignModalProps> = ({ isOpen, onClose }) => {
  const [estimatedValue, setEstimatedValue] = useState(1200);
  const [cardTitle, setCardTitle] = useState('');
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<'consign' | 'instant'>('consign');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const payoutRate = mode === 'consign' ? 0.9 : 0.78;
  const payoutAmount = Math.round(estimatedValue * payoutRate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={handleClose} />
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[#DCD7C8] bg-[#F6F4EE] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6E6B63] hover:bg-white hover:text-[#141413] cursor-pointer"
          aria-label="Close sell modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-3xl text-[#141413]">Appraisal Request Logged</h3>
            <p className="mt-2 text-sm text-[#6E6B63]">
              Our grading specialists will send an insured FedEx shipping kit & preliminary quote for{' '}
              <span className="font-semibold text-[#141413]">{cardTitle || 'your collection'}</span> to{' '}
              <span className="font-semibold text-[#141413]">{email}</span> within 4 business hours.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 rounded-full bg-[#141413] px-8 py-3 text-xs font-semibold text-[#F6F4EE] cursor-pointer"
            >
              Return to Vault
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C59B27]">
              <Sparkles className="h-3.5 w-3.5" /> Kanto Vault Acquisitions
            </div>
            <h2 className="mt-1 font-serif text-3xl text-[#141413]">
              Sell or Consign Your Grails
            </h2>
            <p className="mt-1 text-xs text-[#6E6B63]">
              Industry-leading 90% consignment payout or instant wire buyouts for graded slabs and sealed vintage.
            </p>

            {/* Toggle */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-[#DCD7C8] bg-white p-1">
              <button
                type="button"
                onClick={() => setMode('consign')}
                className={`rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'consign' ? 'bg-[#141413] text-[#F6F4EE]' : 'text-[#6E6B63] hover:text-[#141413]'
                }`}
              >
                Consign (90% Payout)
              </button>
              <button
                type="button"
                onClick={() => setMode('instant')}
                className={`rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'instant' ? 'bg-[#141413] text-[#F6F4EE]' : 'text-[#6E6B63] hover:text-[#141413]'
                }`}
              >
                Instant Buyout (78%)
              </button>
            </div>

            {/* Estimator */}
            <div className="mt-4 rounded-2xl border border-[#E3DFD3] bg-white p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#6E6B63]">Estimated Market Value</span>
                <span className="font-mono font-bold text-[#141413]">
                  ${estimatedValue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={15000}
                step={50}
                value={estimatedValue}
                onChange={(e) => setEstimatedValue(Number(e.target.value))}
                className="mt-2 w-full accent-[#141413] cursor-pointer"
              />
              <div className="mt-3 flex items-baseline justify-between border-t border-[#EFECE3] pt-3">
                <span className="text-xs font-medium text-[#6E6B63]">Your Estimated Payout</span>
                <span className="font-mono text-2xl font-extrabold text-emerald-700">
                  ${payoutAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                required
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="Card / Box & Grade (e.g., 1st Ed Lugia PSA 9)"
                className="w-full rounded-xl border border-[#DCD7C8] bg-white px-3.5 py-2.5 text-sm focus:border-[#141413] focus:outline-none"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your collector email"
                className="w-full rounded-xl border border-[#DCD7C8] bg-white px-3.5 py-2.5 text-sm focus:border-[#141413] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#141413] py-3 text-sm font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] transition-colors cursor-pointer"
              >
                Request Free Insured Shipping Label
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
