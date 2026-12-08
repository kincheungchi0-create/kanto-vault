import React from 'react';
import { Search, ShoppingBag, Heart, ShieldCheck, Sparkles } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  watchlistCount: number;
  showWatchlistOnly: boolean;
  onToggleWatchlistOnly: () => void;
  onOpenCart: () => void;
  onOpenCertLookup: () => void;
  onOpenSellModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  watchlistCount,
  showWatchlistOnly,
  onToggleWatchlistOnly,
  onOpenCart,
  onOpenCertLookup,
  onOpenSellModal,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DFD3] bg-[#F6F4EE]/92 backdrop-blur-md">
      {/* Top Announcement Ticker */}
      <div className="bg-[#141413] px-4 py-1.5 text-center text-[11px] font-mono tracking-wide text-[#EFECE3]">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-[#E5B84B]" />
          NEW VAULT DROP: 1999 BASE SET & EEVEE HEROES ALT-ARTS · USE CODE{' '}
          <span className="rounded bg-white/15 px-1.5 py-0.5 font-semibold text-[#F7D774]">
            KANTO10
          </span>{' '}
          FOR 10% OFF FIRST ORDER · INSURED ARMORED COURIER OVER $500
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 shrink-0 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#141413] text-[#F6F4EE] shadow-sm transition-transform group-hover:scale-105">
            <div className="h-4 w-4 rounded-full border-2 border-[#E5B84B] bg-[#E13B2B] relative overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#F6F4EE] border-t border-[#141413]" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-[#141413]">
                KANTO VAULT
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest text-[#8C877B]">
                EST. 2019
              </span>
            </div>
            <p className="text-[11px] text-[#6E6B63] hidden sm:block">
              Authenticated Graded Slabs & Rare Singles
            </p>
          </div>
        </a>

        {/* Search */}
        <div className="relative hidden md:block flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C877B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Charizard, Umbreon, PSA 10, cert #..."
            className="w-full rounded-full border border-[#DCD7C8] bg-white/85 py-2 pl-10 pr-4 text-sm text-[#141413] placeholder:text-[#969185] focus:border-[#141413] focus:bg-white focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6E6B63] hover:text-[#141413]"
            >
              CLR
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenCertLookup}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#DCD7C8] bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#141413] hover:border-[#141413] hover:bg-white transition-colors cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
            Verify Cert
          </button>

          <button
            onClick={onOpenSellModal}
            className="hidden sm:inline-flex items-center rounded-full border border-[#DCD7C8] bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#141413] hover:border-[#141413] hover:bg-white transition-colors cursor-pointer"
          >
            Sell / Consign
          </button>

          <button
            onClick={onToggleWatchlistOnly}
            aria-label="Toggle Watchlist"
            className={`relative inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              showWatchlistOnly
                ? 'border-[#E13B2B] bg-[#E13B2B]/10 text-[#B91C1C]'
                : 'border-[#DCD7C8] bg-white/70 text-[#141413] hover:border-[#141413] hover:bg-white'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${showWatchlistOnly ? 'fill-[#E13B2B] text-[#E13B2B]' : ''}`}
            />
            <span className="hidden sm:inline">Saved</span>
            {watchlistCount > 0 && (
              <span className="font-mono text-[11px] font-bold">{watchlistCount}</span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F6F4EE] shadow-sm hover:bg-[#2A2A27] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Vault Bag</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E5B84B] px-1.5 font-mono text-[11px] font-bold text-[#141413]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-[#E8E4D8] px-4 py-2 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C877B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Pokémon, set, or cert #..."
            className="w-full rounded-full border border-[#DCD7C8] bg-white py-1.5 pl-9 pr-4 text-sm text-[#141413] placeholder:text-[#969185] focus:border-[#141413] focus:outline-none"
          />
        </div>
      </div>
    </header>
  );
};
