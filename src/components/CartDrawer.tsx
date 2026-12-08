import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShieldCheck, Lock, ArrowRight, CheckCircle2, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'shipping' | 'confirmed'>('bag');
  const [orderRef, setOrderRef] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [shippingCity, setShippingCity] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedPromo === 'KANTO10' ? Math.round(subtotal * 0.1) : 0;
  const insuredShipping = subtotal === 0 ? 0 : subtotal >= 500 ? 0 : 18;
  const total = Math.max(0, subtotal - discount + insuredShipping);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'KANTO10') {
      setAppliedPromo('KANTO10');
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try KANTO10 for 10% off.');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `KV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(randomCode);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  const handleResetAndClose = () => {
    setCheckoutStep('bag');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={handleResetAndClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6F4EE] shadow-2xl border-l border-[#DCD7C8]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E3DFD3] bg-white px-6 py-4">
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#141413]">
              {checkoutStep === 'bag' && 'Vault Acquisition Bag'}
              {checkoutStep === 'shipping' && 'Insured Courier Checkout'}
              {checkoutStep === 'confirmed' && 'Vault Allocation Confirmed'}
            </h2>
            <p className="text-xs text-[#6E6B63]">
              {checkoutStep === 'bag' && `${items.reduce((s, i) => s + i.quantity, 0)} item(s) reserved`}
              {checkoutStep === 'shipping' && 'Tamper-evident acrylic & insured delivery'}
              {checkoutStep === 'confirmed' && `Order Reference ${orderRef}`}
            </p>
          </div>
          <button
            onClick={handleResetAndClose}
            className="rounded-full p-2 text-[#6E6B63] hover:bg-stone-100 hover:text-[#141413] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'confirmed' ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="rounded-full bg-[#141413] px-3 py-1 font-mono text-xs text-[#E5B84B]">
                {orderRef}
              </span>
              <h3 className="mt-4 font-serif text-3xl text-[#141413]">
                Your cards are vaulted for dispatch.
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#6E6B63]">
                Confirmation & high-resolution pre-shipment slab photos have been queued for{' '}
                <span className="font-semibold text-[#141413]">
                  {buyerEmail || 'your collector email'}
                </span>
                .
              </p>
              <div className="mt-6 w-full rounded-xl border border-[#DCD7C8] bg-white p-4 text-left text-xs text-[#6E6B63] space-y-2">
                <div className="flex justify-between">
                  <span>Recipient</span>
                  <span className="font-semibold text-[#141413]">{buyerName || 'Collector'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Destination</span>
                  <span className="font-semibold text-[#141413]">{shippingCity || 'Express Vault'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Coverage</span>
                  <span className="font-semibold text-emerald-700">100% Insured Signature Req.</span>
                </div>
              </div>
              <button
                onClick={handleResetAndClose}
                className="mt-8 w-full rounded-full bg-[#141413] py-3 text-sm font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
              >
                Continue Exploring Vault
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCD7C8] bg-white text-[#8C877B]">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-[#141413]">Your vault bag is empty</h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#6E6B63]">
                Explore authenticated PSA 10 slabs, vintage 1st Editions, and factory-sealed Japanese booster boxes.
              </p>
              <button
                onClick={handleResetAndClose}
                className="mt-6 rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
              >
                Browse Inventory
              </button>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-2xl border border-[#E3DFD3] bg-white p-3.5 shadow-2xs"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover border border-stone-200 bg-stone-900"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="truncate text-sm font-bold text-[#141413]">{product.name}</h4>
                        <button
                          onClick={() => onRemoveItem(product.id)}
                          className="text-[#8C877B] hover:text-[#E13B2B] cursor-pointer"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="truncate text-xs text-[#6E6B63]">
                        {product.set} ·{' '}
                        <span className="font-mono font-semibold text-[#141413]">
                          {product.grader === 'RAW' ? product.gradeLabel : `${product.grader} ${product.gradeNumeric}`}
                        </span>
                      </p>
                      {product.certNumber && (
                        <p className="mt-0.5 font-mono text-[10px] text-[#8C877B]">
                          CERT #{product.certNumber}
                        </p>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      {product.isUniqueCert ? (
                        <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600">
                          1 OF 1 SLAB
                        </span>
                      ) : (
                        <div className="inline-flex items-center rounded-full border border-[#DCD7C8] bg-[#F6F4EE]">
                          <button
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="p-1.5 text-[#141413] hover:text-[#E13B2B] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 font-mono text-xs font-semibold">{quantity}</span>
                          <button
                            onClick={() => onUpdateQty(product.id, 1)}
                            disabled={quantity >= product.stock}
                            className="p-1.5 text-[#141413] hover:text-emerald-700 disabled:opacity-40 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                      <span className="font-mono text-sm font-bold text-[#141413]">
                        ${(product.price * quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#141413]">
                  <Tag className="h-3.5 w-3.5 text-[#C59B27]" /> Collector Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter KANTO10"
                    className="flex-1 rounded-xl border border-[#DCD7C8] bg-white px-3 py-2 font-mono text-xs uppercase text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl border border-[#141413] px-4 py-2 text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="mt-1 text-xs text-[#E13B2B]">{promoError}</p>}
                {appliedPromo && (
                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    Code {appliedPromo} applied (-10% off)
                  </p>
                )}
              </form>
            </div>
          ) : (
            <form id="vault-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="rounded-2xl border border-[#DCD7C8] bg-white p-4 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#6E6B63]">
                  Collector Details
                </h3>
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Red Ketchum"
                    className="w-full rounded-xl border border-[#DCD7C8] bg-[#F6F4EE]/50 px-3 py-2 text-sm focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">Email for Cert & Tracking</label>
                  <input
                    required
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="collector@kantovault.com"
                    className="w-full rounded-xl border border-[#DCD7C8] bg-[#F6F4EE]/50 px-3 py-2 text-sm focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">Shipping Address / City</label>
                  <input
                    required
                    type="text"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder="742 Celadon Ave, Tokyo / San Francisco"
                    className="w-full rounded-xl border border-[#DCD7C8] bg-[#F6F4EE]/50 px-3 py-2 text-sm focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900 flex gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="font-bold">100% Authenticity & Transit Guarantee</p>
                  <p className="mt-0.5 text-emerald-800/85">
                    Every slab is double-boxed in foam-lined Pelican-grade mailers with full declared-value insurance and signature required.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="border-t border-[#E3DFD3] bg-white px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E6B63]">
                <span>Subtotal</span>
                <span className="font-mono text-[#141413]">${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo ({appliedPromo})</span>
                  <span className="font-mono">-${discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6E6B63]">
                <span>Insured Armored Shipping</span>
                <span className="font-mono text-[#141413]">
                  {insuredShipping === 0 ? 'FREE' : `$${insuredShipping}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EFECE3] pt-2 text-base font-bold text-[#141413]">
                <span>Total</span>
                <span className="font-mono">${total.toLocaleString()}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                onClick={() => setCheckoutStep('shipping')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141413] py-3.5 text-sm font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] transition-colors cursor-pointer"
              >
                Proceed to Insured Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="rounded-full border border-[#DCD7C8] px-4 py-3 text-xs font-semibold text-[#141413] hover:bg-stone-100 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="vault-checkout-form"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141413] py-3 text-sm font-semibold text-[#F6F4EE] hover:bg-[#2A2A27] cursor-pointer"
                >
                  Confirm Acquisition (${total.toLocaleString()})
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
