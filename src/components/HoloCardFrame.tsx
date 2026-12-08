import React, { useState, useRef } from 'react';
import { ShieldCheck, Sparkles, Lock } from 'lucide-react';
import { PokemonCardProduct } from '../types';

interface HoloCardFrameProps {
  product: PokemonCardProduct;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const energyTheme: Record<
  PokemonCardProduct['energyType'],
  { border: string; bg: string; pill: string; glow: string }
> = {
  Fire: {
    border: 'from-amber-400 via-orange-500 to-red-600',
    bg: 'bg-gradient-to-br from-orange-950/90 via-stone-900 to-red-950/90',
    pill: 'bg-red-500/15 text-red-700 border-red-200',
    glow: 'group-hover:shadow-orange-500/20',
  },
  Lightning: {
    border: 'from-yellow-300 via-amber-400 to-yellow-500',
    bg: 'bg-gradient-to-br from-amber-950/90 via-stone-900 to-yellow-950/90',
    pill: 'bg-amber-500/15 text-amber-800 border-amber-200',
    glow: 'group-hover:shadow-amber-400/25',
  },
  Darkness: {
    border: 'from-slate-400 via-indigo-500 to-purple-700',
    bg: 'bg-gradient-to-br from-slate-950 via-indigo-950/90 to-stone-950',
    pill: 'bg-indigo-500/15 text-indigo-700 border-indigo-200',
    glow: 'group-hover:shadow-indigo-500/25',
  },
  Water: {
    border: 'from-cyan-300 via-sky-500 to-blue-700',
    bg: 'bg-gradient-to-br from-sky-950/90 via-slate-900 to-blue-950/90',
    pill: 'bg-sky-500/15 text-sky-700 border-sky-200',
    glow: 'group-hover:shadow-sky-500/25',
  },
  Psychic: {
    border: 'from-fuchsia-300 via-purple-500 to-pink-600',
    bg: 'bg-gradient-to-br from-purple-950/90 via-stone-900 to-fuchsia-950/90',
    pill: 'bg-purple-500/15 text-purple-700 border-purple-200',
    glow: 'group-hover:shadow-purple-500/25',
  },
  Dragon: {
    border: 'from-emerald-300 via-teal-500 to-amber-500',
    bg: 'bg-gradient-to-br from-emerald-950/90 via-stone-900 to-teal-950/90',
    pill: 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
    glow: 'group-hover:shadow-emerald-500/25',
  },
  Colorless: {
    border: 'from-stone-300 via-amber-200 to-stone-400',
    bg: 'bg-gradient-to-br from-stone-800 via-neutral-900 to-stone-950',
    pill: 'bg-stone-500/15 text-stone-700 border-stone-200',
    glow: 'group-hover:shadow-amber-300/20',
  },
};

export const HoloCardFrame: React.FC<HoloCardFrameProps> = ({
  product,
  interactive = true,
  size = 'md',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const maxTilt = size === 'lg' ? 14 : 9;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTilt({
      x: rotateX,
      y: rotateY,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 50, active: false });
  };

  const theme = energyTheme[product.energyType];
  const isGraded = product.grader !== 'RAW';
  const isSealed = product.category.includes('Sealed Boxes');

  if (isSealed) {
    return (
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="card-perspective relative w-full flex items-center justify-center select-none"
      >
        <div
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: tilt.active ? 'transform 80ms ease-out' : 'transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
          className="relative w-full max-w-[260px] rounded-xl bg-gradient-to-b from-white to-stone-100 p-2.5 shadow-[0_14px_34px_-12px_rgba(20,20,19,0.22)] border border-stone-300/80"
        >
          {/* Acrylic Display Case Header */}
          <div className="flex items-center justify-between px-2 py-1 mb-2 rounded-md bg-stone-900 text-white text-[10px] font-mono tracking-wider">
            <span className="flex items-center gap-1 text-amber-300">
              <Lock className="w-2.5 h-2.5" /> FACTORY SEALED
            </span>
            <span className="text-stone-300">{product.setCode}</span>
          </div>

          {/* Box Art */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-900">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="holo-sheen pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 0.55 : 0.18,
                backgroundPosition: `${tilt.gx}% ${tilt.gy}%`,
              }}
            />
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded bg-black/70 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono text-white">
              <span>{product.language.toUpperCase()}</span>
              <span className="text-amber-300">{product.rarity}</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-mono text-stone-600">
            <span>ACRYLIC CASE INCL.</span>
            <span className="text-emerald-700 font-semibold">VERIFIED WRAP</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-perspective relative w-full flex items-center justify-center select-none"
    >
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.active ? 'transform 70ms ease-out' : 'transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
        className={`relative w-full ${
          size === 'lg' ? 'max-w-[330px]' : 'max-w-[250px]'
        } rounded-2xl transition-shadow duration-300 ${
          isGraded
            ? 'bg-gradient-to-b from-white/95 via-stone-100/90 to-stone-200/80 p-2.5 shadow-[0_18px_40px_-14px_rgba(17,19,24,0.28)] ring-1 ring-stone-300/90'
            : 'bg-gradient-to-b from-stone-900 to-stone-950 p-2 shadow-[0_18px_36px_-14px_rgba(17,19,24,0.3)] ring-1 ring-stone-700/70'
        } ${theme.glow}`}
      >
        {/* Top Graded Slab Label */}
        {isGraded ? (
          <div className="mb-2 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-mono font-bold tracking-wider text-white ${
                      product.grader === 'PSA'
                        ? 'bg-[#C8102E]'
                        : product.grader === 'BGS'
                        ? 'bg-[#111318] text-amber-300'
                        : 'bg-[#1D4ED8]'
                    }`}
                  >
                    {product.grader}
                  </span>
                  <span className="truncate text-[10px] font-mono font-semibold text-stone-800">
                    {product.year} {product.setCode}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[10px] font-semibold text-stone-900">
                  {product.name} #{product.cardNumber}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-[8px] font-mono uppercase tracking-wider text-stone-500">
                  {product.gradeLabel}
                </div>
                <div className="text-sm font-mono font-extrabold leading-none text-stone-950">
                  {product.gradeNumeric ?? '10'}
                </div>
              </div>
            </div>
            {/* Micro cert & barcode */}
            <div className="mt-1.5 flex items-center justify-between border-t border-stone-200 pt-1 text-[8.5px] font-mono text-stone-500">
              <span>CERT #{product.certNumber}</span>
              <span className="flex items-center gap-0.5 text-emerald-700 font-semibold">
                <ShieldCheck className="h-2.5 w-2.5" /> AUTHENTIC
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-2 flex items-center justify-between rounded-md bg-stone-800/90 px-2.5 py-1 text-[9.5px] font-mono text-stone-200 border border-stone-700">
            <span className="flex items-center gap-1 text-amber-300">
              <Sparkles className="w-2.5 h-2.5" /> MAGNETIC ONE-TOUCH
            </span>
            <span className="font-semibold text-emerald-300">{product.gradeLabel}</span>
          </div>
        )}

        {/* Inner Trading Card Shell */}
        <div
          className={`relative overflow-hidden rounded-xl p-[5px] bg-gradient-to-br ${theme.border} shadow-md`}
        >
          <div className={`relative overflow-hidden rounded-[9px] ${theme.bg} p-2 text-white`}>
            {/* Card Header Row */}
            <div className="flex items-center justify-between text-[10px] mb-1.5 px-0.5">
              <div className="flex items-center gap-1 min-w-0">
                <span className="font-bold tracking-tight truncate text-white">{product.name}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0 font-mono">
                {product.hp && (
                  <span className="text-[9.5px] font-bold text-amber-200">HP {product.hp}</span>
                )}
              </div>
            </div>

            {/* Artwork Window */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-white/25 bg-stone-950 shadow-inner">
              <img
                src={product.image}
                alt={`${product.name} - ${product.set}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              {/* Holographic Prism Layer */}
              <div
                className="holo-sheen pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: tilt.active ? 0.72 : 0.28,
                  backgroundPosition: `${tilt.gx}% ${tilt.gy}%`,
                }}
              />
              <div
                className="holo-sparkles pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{ opacity: tilt.active ? 0.85 : 0.3 }}
              />
            </div>

            {/* Set Metadata Bar */}
            <div className="mt-1.5 flex items-center justify-between rounded bg-black/35 px-1.5 py-0.5 text-[8.5px] font-mono text-stone-200/90 border border-white/10">
              <span className="truncate">{product.set}</span>
              <span className="shrink-0 ml-1 text-amber-300">#{product.cardNumber}</span>
            </div>

            {/* Card Footer Details */}
            <div className="mt-1.5 flex items-center justify-between px-0.5 text-[8px] text-stone-300/85">
              <span className="truncate">Illus. {product.illustrator}</span>
              <span className="font-mono uppercase tracking-wider text-white/90">
                {product.language === 'Japanese' ? 'JP' : 'EN'} · ★
              </span>
            </div>
          </div>

          {/* Outer Glass Reflection Overlay */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
            style={{
              opacity: tilt.active ? 0.4 : 0.12,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 58%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
