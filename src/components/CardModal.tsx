import React from 'react';
import {
  X,
  ShieldCheck,
  Heart,
  ShoppingBag,
  TrendingDown,
  Award,
  Check,
  Sparkles,
} from 'lucide-react';
import { PokemonCardProduct } from '../types';
import { HoloCardFrame } from './HoloCardFrame';

interface CardModalProps {
  product: PokemonCardProduct | null;
  onClose: () => void;
  onAddToCart: (product: PokemonCardProduct) => void;
  isWatched: boolean;
  onToggleWatch: (id: string) => void;
}

export const CardModal: React.FC<CardModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWatched,
  onToggleWatch,
}) => {
  if (!product) return null;

  const savings = product.marketAvg - product.price;
  const savingsPct = Math.round((savings / product.marketAvg) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#DCD7C8] bg-[#F6F4EE] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full border border-[#DCD7C8] bg-white p-2 text-[#141413] shadow-sm hover:bg-stone-100 cursor-pointer"
          aria-label="Close inspection modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Stage: Interactive 3D Holo Viewer */}
          <div className="md:col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE5D7] via-[#F2EFE7] to-[#DFD9C7] p-8 sm:p-10 border-b md:border-b-0 md:border-r border-[#DCD7C8]">
            <HoloCardFrame product={product} interactive size="lg" />
            <p className="mt-5 flex items-center gap-1.5 text-[11px] font-mono text-[#6E6B63]">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              Move cursor over slab to inspect holofoil shift
            </p>
          </div>

          {/* Right Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="rounded-full bg-[#141413] px-3 py-1 font-mono text-[11px] font-semibold text-[#E5B84B]">
                  {product.grader === 'RAW'
                    ? product.gradeLabel
                    : `${product.grader} ${product.gradeNumeric} · ${product.gradeLabel}`}
                </span>
                <span className="rounded-full border border-[#DCD7C8] bg-white px-3 py-1 font-mono text-[11px] text-[#141413]">
                  {product.language}
                </span>
                {product.certNumber && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    CERT #{product.certNumber}
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-[#141413] leading-tight">
                {product.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#6E6B63]">
                {product.subtitle}
              </p>

              {/* Price & Market Comp */}
              <div className="mt-5 flex flex-wrap items-baseline gap-4 rounded-2xl border border-[#E3DFD3] bg-white p-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6B63]">
                    Vault Price
                  </span>
                  <div className="font-mono text-3xl font-extrabold text-[#141413]">
                    ${product.price.toLocaleString()}
                  </div>
                </div>
                <div className="h-8 w-px bg-[#E3DFD3] hidden sm:block" />
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6B63]">
                    Last 30d Market Avg
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base text-[#8C877B] line-through">
                      ${product.marketAvg.toLocaleString()}
                    </span>
                    {savings > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                        <TrendingDown className="h-3 w-3" /> {savingsPct}% below avg
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-[#3E3C37]">
                {product.description}
              </p>

              {/* Spec Grid */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl border border-[#E3DFD3] bg-white/80 p-2.5">
                  <span className="block font-mono text-[10px] text-[#8C877B]">SET / NUMBER</span>
                  <span className="font-semibold text-[#141413]">
                    {product.setCode} · #{product.cardNumber}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E3DFD3] bg-white/80 p-2.5">
                  <span className="block font-mono text-[10px] text-[#8C877B]">ILLUSTRATOR</span>
                  <span className="font-semibold text-[#141413] truncate block">
                    {product.illustrator}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E3DFD3] bg-white/80 p-2.5 col-span-2 sm:col-span-1">
                  <span className="block font-mono text-[10px] text-[#8C877B]">
                    {product.popTotal ? 'POP REPORT' : 'AVAILABILITY'}
                  </span>
                  <span className="font-semibold text-[#141413]">
                    {product.popTotal
                      ? `Pop ${product.popTotal.toLocaleString()} (${product.popHigher} higher)`
                      : `${product.stock} in vault`}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <ul className="mt-5 space-y-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#3E3C37]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E3DFD3]">
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141413] py-3.5 px-6 text-sm font-semibold text-[#F6F4EE] shadow-sm hover:bg-[#2A2A27] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Vault Bag · ${product.price.toLocaleString()}
              </button>
              <button
                onClick={() => onToggleWatch(product.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isWatched
                    ? 'border-[#E13B2B] bg-[#E13B2B]/10 text-[#B91C1C]'
                    : 'border-[#DCD7C8] bg-white text-[#141413] hover:border-[#141413]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWatched ? 'fill-[#E13B2B] text-[#E13B2B]' : ''}`} />
                {isWatched ? 'Saved' : 'Watchlist'}
              </button>
            </div>

            <p className="mt-3 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-[#6E6B63]">
              <Award className="h-3.5 w-3.5 text-[#C59B27]" />
              Backed by Kanto Vault Lifetime Authenticity Guarantee & 14-Day Return Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
