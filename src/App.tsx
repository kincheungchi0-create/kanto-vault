import { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Truck,
  Award,
  ArrowRight,
  SlidersHorizontal,
  Heart,
  Eye,
  ShoppingBag,
  Check,
  Layers,
  ScanLine,
} from 'lucide-react';
import { POKEMON_CATALOG } from './data/cards';
import { CardCategory, CartItem, PokemonCardProduct } from './types';
import { Navbar } from './components/Navbar';
import { HoloCardFrame } from './components/HoloCardFrame';
import { CardModal } from './components/CardModal';
import { CartDrawer } from './components/CartDrawer';
import { CertLookupModal } from './components/CertLookupModal';
import { SellConsignModal } from './components/SellConsignModal';

const CATEGORIES: ('All Inventory' | CardCategory)[] = [
  'All Inventory',
  'Graded Slabs',
  'Vintage WOTC',
  'Modern Alt-Arts',
  'Japanese Exclusives',
  'Sealed Boxes',
];

type SortOption = 'featured' | 'price-desc' | 'price-asc' | 'year-asc';
type GradeFilter = 'all' | 'ten' | 'nine' | 'raw';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All Inventory' | CardCategory>('All Inventory');
  const [languageFilter, setLanguageFilter] = useState<'All' | 'English' | 'Japanese'>('All');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showWatchlistOnly, setShowWatchlistOnly] = useState(false);

  const [heroIndex, setHeroIndex] = useState(0);
  const heroCards = useMemo(() => POKEMON_CATALOG.filter((c) => c.featured), []);
  const activeHeroCard = heroCards[heroIndex] || POKEMON_CATALOG[0];

  const [selectedProduct, setSelectedProduct] = useState<PokemonCardProduct | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>(['charizard-1999-base', 'umbreon-vmax-moonbreon']);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleAddToCart = (product: PokemonCardProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (product.isUniqueCert || existing.quantity >= product.stock) {
          showToast(`${product.name} is already reserved in your bag`);
          return prev;
        }
        showToast(`Added another ${product.name} to Vault Bag`);
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      showToast(`Added ${product.name} to Vault Bag`);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== id) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          if (nextQty > item.product.stock) return item;
          return { ...item, quantity: nextQty };
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleToggleWatch = (id: string) => {
    setWatchlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from Watchlist' : 'Saved to Watchlist');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = POKEMON_CATALOG.filter((item) => {
      if (showWatchlistOnly && !watchlist.includes(item.id)) return false;
      if (activeCategory !== 'All Inventory' && !item.category.includes(activeCategory)) return false;
      if (languageFilter !== 'All' && item.language !== languageFilter) return false;
      if (gradeFilter === 'ten' && item.gradeNumeric !== 10) return false;
      if (gradeFilter === 'nine' && item.gradeNumeric !== 9 && item.gradeNumeric !== 9.5 && item.gradeNumeric !== 8) {
        return false;
      }
      if (gradeFilter === 'raw' && item.grader !== 'RAW') return false;

      if (q) {
        const haystack = [
          item.name,
          item.subtitle,
          item.set,
          item.setCode,
          item.certNumber || '',
          item.grader,
          item.illustrator,
          item.language,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'year-asc') sorted.sort((a, b) => a.year - b.year);
    return sorted;
  }, [activeCategory, languageFilter, gradeFilter, searchQuery, sortBy, showWatchlistOnly, watchlist]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F4EE] text-[#141413]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        watchlistCount={watchlist.length}
        showWatchlistOnly={showWatchlistOnly}
        onToggleWatchlistOnly={() => setShowWatchlistOnly((v) => !v)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCertLookup={() => setIsCertModalOpen(true)}
        onOpenSellModal={() => setIsSellModalOpen(true)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2.5 text-xs font-semibold text-[#F6F4EE] shadow-xl border border-white/15">
          <Check className="h-3.5 w-3.5 text-[#E5B84B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E3DFD3]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Hero Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD7C8] bg-white px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-[#141413] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              Curated Drop #42 · 100% Registry Verified
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[64px] leading-[1.03] tracking-tight text-[#141413]">
              Museum-grade Pokémon cards,{' '}
              <span className="italic text-[#B5891C]">authenticated</span> & vaulted.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#57544D]">
              From 1999 Wizards of the Coast Base Set grails to Japanese Alternate-Art PSA 10s
              and factory-sealed boxes. Every specimen is UV-inspected, cert-verified, and
              dispatched in insured Pelican-grade packaging.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#vault-inventory"
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3.5 text-sm font-semibold text-[#F6F4EE] shadow-sm hover:bg-[#2A2A27] transition-colors"
              >
                Explore Vault Inventory
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => setIsCertModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC9B8] bg-white px-5 py-3.5 text-sm font-semibold text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
              >
                <ScanLine className="h-4 w-4 text-emerald-700" />
                Verify a Cert #
              </button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E3DFD3] pt-6">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#141413]">
                  4,800+
                </div>
                <div className="text-xs text-[#6E6B63]">Slabs Vaulted & Sold</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#141413]">
                  100%
                </div>
                <div className="text-xs text-[#6E6B63]">Cert Authenticity</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#141413]">
                  24 hrs
                </div>
                <div className="text-xs text-[#6E6B63]">Insured Dispatch</div>
              </div>
            </div>
          </div>

          {/* Hero Interactive 3D Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-[#DCD7C8] bg-gradient-to-br from-[#EAE5D7] via-[#F5F2EA] to-[#DED8C5] p-6 sm:p-10 shadow-sm">
              {/* Top Showcase Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#141413] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#E5B84B]">
                    SPOTLIGHT SPECIMEN
                  </span>
                  <span className="font-mono text-xs text-[#57544D]">
                    {activeHeroCard.certNumber ? `CERT #${activeHeroCard.certNumber}` : 'FEATURED'}
                  </span>
                </div>
                <span className="font-mono text-sm font-extrabold text-[#141413]">
                  ${activeHeroCard.price.toLocaleString()}
                </span>
              </div>

              {/* 3D Interactive Slab */}
              <div className="flex justify-center py-2">
                <HoloCardFrame product={activeHeroCard} interactive size="lg" />
              </div>

              {/* Quick Switcher & CTA */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D6D0C0] pt-5">
                <div className="flex items-center gap-1.5">
                  {heroCards.map((c, idx) => (
                    <button
                      key={c.id}
                      onClick={() => setHeroIndex(idx)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        idx === heroIndex
                          ? 'bg-[#141413] text-[#F6F4EE]'
                          : 'bg-white/70 text-[#57544D] hover:bg-white hover:text-[#141413]'
                      }`}
                    >
                      {c.name.split(' ')[0]}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProduct(activeHeroCard)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#141413] bg-white px-4 py-2 text-xs font-semibold text-[#141413] hover:bg-stone-100 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" /> Inspect
                  </button>
                  <button
                    onClick={() => handleAddToCart(activeHeroCard)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Acquire
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Provenance Pillars */}
      <section className="border-b border-[#E3DFD3] bg-white/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                Loupe & UV Verified
              </h3>
              <p className="mt-0.5 text-xs text-[#6E6B63]">
                Every slab undergoes ultrasonic weld & holographic pattern authentication.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="h-5 w-5 shrink-0 text-[#C59B27] mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                Armored Transit Insured
              </h3>
              <p className="mt-0.5 text-xs text-[#6E6B63]">
                Complimentary full-value courier insurance on orders above $500.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="h-5 w-5 shrink-0 text-sky-700 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                Climate-Controlled Vault
              </h3>
              <p className="mt-0.5 text-xs text-[#6E6B63]">
                Stored at 45% RH in archival UV-blocking cases prior to dispatch.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="h-5 w-5 shrink-0 text-[#E13B2B] mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#141413]">
                90% Consignment Payout
              </h3>
              <p className="mt-0.5 text-xs text-[#6E6B63]">
                Liquidate your PSA, BGS, or CGC collection with zero upfront fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Inventory */}
      <main id="vault-inventory" className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#8C877B]">
              Active Vault Inventory
            </span>
            <h2 className="mt-1 font-serif text-4xl text-[#141413]">
              {showWatchlistOnly ? 'Your Saved Watchlist' : 'Curated Singles, Slabs & Sealed'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD7C8] bg-white px-3 py-1.5 text-xs">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#6E6B63]" />
              <select
                aria-label="Filter by language"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value as 'All' | 'English' | 'Japanese')}
                className="bg-transparent font-medium text-[#141413] focus:outline-none cursor-pointer"
              >
                <option value="All">All Languages</option>
                <option value="English">English</option>
                <option value="Japanese">Japanese</option>
              </select>
            </div>

            <div className="inline-flex items-center rounded-full border border-[#DCD7C8] bg-white px-3 py-1.5 text-xs">
              <select
                aria-label="Filter by grade"
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value as GradeFilter)}
                className="bg-transparent font-medium text-[#141413] focus:outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                <option value="ten">PSA 10 / Pristine 10</option>
                <option value="nine">PSA 8–9 / BGS 9.5</option>
                <option value="raw">Raw NM+ & Sealed</option>
              </select>
            </div>

            <div className="inline-flex items-center rounded-full border border-[#DCD7C8] bg-white px-3 py-1.5 text-xs">
              <select
                aria-label="Sort cards"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent font-medium text-[#141413] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="year-asc">Era: Vintage First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#141413] text-[#F6F4EE] shadow-xs'
                    : 'border border-[#DCD7C8] bg-white text-[#57544D] hover:border-[#141413] hover:text-[#141413]'
                }`}
              >
                {category}
              </button>
            );
          })}
          {(searchQuery || showWatchlistOnly || activeCategory !== 'All Inventory' || languageFilter !== 'All' || gradeFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Inventory');
                setLanguageFilter('All');
                setGradeFilter('all');
                setShowWatchlistOnly(false);
              }}
              className="ml-auto font-mono text-xs font-semibold text-[#E13B2B] hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Results Count */}
        <div className="mt-4 text-xs font-mono text-[#6E6B63]">
          Showing {filteredProducts.length} of {POKEMON_CATALOG.length} vaulted items
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#DCD7C8] bg-white p-12 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-[#C59B27]" />
            <h3 className="mt-3 text-lg font-bold text-[#141413]">
              No matching specimens in the current filter
            </h3>
            <p className="mt-1 text-sm text-[#6E6B63]">
              Try clearing your search term or expanding grade & language filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Inventory');
                setLanguageFilter('All');
                setGradeFilter('all');
                setShowWatchlistOnly(false);
              }}
              className="mt-5 rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-[#F6F4EE] cursor-pointer"
            >
              Show Full Inventory
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const isWatched = watchlist.includes(product.id);
              const belowMarket = product.marketAvg - product.price;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-3xl border border-[#E3DFD3] bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#CFC8B6] hover:shadow-xl"
                >
                  <div>
                    {/* Top Row: Badge + Watchlist */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {product.badge ? (
                          <span className="rounded-full bg-[#141413] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#E5B84B]">
                            {product.badge}
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#E3DFD3] bg-[#F6F4EE] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#57544D]">
                            {product.year} · {product.setCode}
                          </span>
                        )}
                        <span className="rounded-full border border-[#E3DFD3] px-2 py-0.5 font-mono text-[10px] text-[#6E6B63]">
                          {product.language === 'Japanese' ? 'JP' : 'EN'}
                        </span>
                      </div>

                      <button
                        onClick={() => handleToggleWatch(product.id)}
                        aria-label={`Save ${product.name} to watchlist`}
                        className="rounded-full p-1.5 text-[#8C877B] hover:bg-[#F6F4EE] hover:text-[#E13B2B] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isWatched ? 'fill-[#E13B2B] text-[#E13B2B]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Interactive Card Stage */}
                    <div
                      onClick={() => setSelectedProduct(product)}
                      className="cursor-pointer rounded-2xl bg-gradient-to-b from-[#F6F4EE] to-[#EDE9DD] p-4 flex items-center justify-center"
                    >
                      <HoloCardFrame product={product} interactive size="md" />
                    </div>

                    {/* Metadata */}
                    <div className="mt-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          onClick={() => setSelectedProduct(product)}
                          className="cursor-pointer text-lg font-bold tracking-tight text-[#141413] group-hover:underline"
                        >
                          {product.name}
                        </h3>
                        <span className="shrink-0 font-mono text-lg font-extrabold text-[#141413]">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-[#6E6B63] line-clamp-1">
                        {product.subtitle}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#6E6B63]">
                        <span>
                          {product.grader === 'RAW'
                            ? product.gradeLabel
                            : `${product.grader} ${product.gradeNumeric} · #${product.certNumber}`}
                        </span>
                        {belowMarket > 0 && (
                          <span className="text-emerald-700 font-semibold">
                            -${belowMarket} vs avg
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex gap-2 border-t border-[#EFECE3] pt-4">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCD7C8] px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#141413] px-4 py-2.5 text-xs font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Editorial Consignment & Collector Strip */}
      <section className="border-t border-[#E3DFD3] bg-[#141413] text-[#F6F4EE]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E5B84B]">
              Kanto Vault Private Client Desk
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              Liquidating a vintage binder or high-pop slab collection?
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#B8B3A7]">
              Our Tokyo and San Francisco specialists offer instant wire buyouts at 78% comps or
              90% consignment payouts—with free insured FedEx kits, macro studio photography, and
              global collector placement.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setIsSellModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-6 py-3 text-sm font-bold text-[#141413] hover:bg-[#F1C863] transition-colors cursor-pointer"
              >
                Estimate Your Payout
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsCertModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-[#F6F4EE] hover:bg-white/10 transition-colors cursor-pointer"
              >
                Check Active Cert Registry
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
            <h3 className="text-base font-bold text-white">Weekly Vault Drop Alerts</h3>
            <p className="mt-1 text-xs text-[#B8B3A7]">
              Receive early private access 30 minutes before Base Set 1st Editions, Gold Stars, and
              Japanese promos go live.
            </p>
            {newsletterJoined ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-3.5 text-xs text-emerald-200">
                <Check className="h-4 w-4 shrink-0" />
                <span>You&apos;re on the Vault Drop list. Watch your inbox Friday 10:00 PST.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setNewsletterJoined(true);
                }}
                className="mt-4 flex flex-col sm:flex-row gap-2"
              >
                <input
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="collector@domain.com"
                  className="flex-1 rounded-full border border-white/20 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E5B84B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141413] hover:bg-[#F6F4EE] cursor-pointer"
                >
                  Join List
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#272724] bg-[#0E0E0D] px-4 py-8 text-xs text-[#8C877B] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wider text-[#F6F4EE]">KANTO VAULT</span>
            <span>·</span>
            <span>Tokyo · San Francisco · London</span>
          </div>
          <p className="text-center sm:text-right">
            Independent collectibles storefront. Pokémon TCG trademarks belong to their respective owners.
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CardModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isWatched={selectedProduct ? watchlist.includes(selectedProduct.id) : false}
        onToggleWatch={handleToggleWatch}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <CertLookupModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        onSelectCard={(card) => setSelectedProduct(card)}
      />

      <SellConsignModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
      />
    </div>
  );
}

export default App;
