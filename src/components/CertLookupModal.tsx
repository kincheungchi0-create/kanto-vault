import React, { useState } from 'react';
import { X, ShieldCheck, Search, AlertCircle } from 'lucide-react';
import { POKEMON_CATALOG } from '../data/cards';
import { PokemonCardProduct } from '../types';

interface CertLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCard: (product: PokemonCardProduct) => void;
}

export const CertLookupModal: React.FC<CertLookupModalProps> = ({
  isOpen,
  onClose,
  onSelectCard,
}) => {
  const [certInput, setCertInput] = useState('84920144');
  const [searchedCert, setSearchedCert] = useState('84920144');

  if (!isOpen) return null;

  const matched = POKEMON_CATALOG.find(
    (c) => c.certNumber && c.certNumber.toLowerCase() === searchedCert.trim().toLowerCase()
  );

  const sampleCerts = POKEMON_CATALOG.filter((c) => c.certNumber).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedCert(certInput);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[#DCD7C8] bg-[#F6F4EE] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6E6B63] hover:bg-white hover:text-[#141413] cursor-pointer"
          aria-label="Close certificate lookup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#141413]">Vault Cert Verification</h2>
            <p className="text-xs text-[#6E6B63]">
              Verify PSA, BGS & CGC certification numbers in our active vault
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C877B]" />
            <input
              type="text"
              value={certInput}
              onChange={(e) => setCertInput(e.target.value)}
              placeholder="Enter cert # (e.g., 84920144)"
              className="w-full rounded-xl border border-[#DCD7C8] bg-white py-2.5 pl-9 pr-3 font-mono text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#141413] px-5 py-2.5 text-xs font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
          >
            Verify
          </button>
        </form>

        {/* Quick sample chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#6E6B63]">Try active certs:</span>
          {sampleCerts.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCertInput(c.certNumber || '');
                setSearchedCert(c.certNumber || '');
              }}
              className="rounded-md border border-[#DCD7C8] bg-white px-2 py-0.5 font-mono text-[10px] text-[#141413] hover:border-[#141413] cursor-pointer"
            >
              #{c.certNumber}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {matched ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED IN VAULT
                </span>
                <span className="font-mono text-xs text-[#6E6B63]">
                  CERT #{matched.certNumber}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3.5">
                <img
                  src={matched.image}
                  alt={matched.name}
                  className="h-16 w-16 rounded-xl object-cover border border-stone-200 bg-stone-900"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#141413] truncate">{matched.name}</h3>
                  <p className="text-xs text-[#6E6B63] truncate">
                    {matched.year} {matched.set} · {matched.grader} {matched.gradeNumeric} {matched.gradeLabel}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#141413]">
                    Pop {matched.popTotal?.toLocaleString()} ({matched.popHigher} graded higher)
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  onSelectCard(matched);
                  onClose();
                }}
                className="mt-4 w-full rounded-full bg-[#141413] py-2.5 text-xs font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
              >
                Inspect Slab & Purchase (${matched.price.toLocaleString()})
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
              <div>
                <p className="font-bold">Cert #{searchedCert} is not currently in Kanto Vault inventory.</p>
                <p className="mt-1 text-amber-800/90">
                  Only slabs physically stored, UV-scanned, and custody-verified in our vault appear in this registry.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
