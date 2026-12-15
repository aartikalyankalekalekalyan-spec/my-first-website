import {CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {RESTAURANTS, type MenuItem, type Restaurant} from '../data/foodDiscoveryData';
import type {BagEntry} from './RestaurantModal';

interface OrderBagDrawerProps {
  isOpen: boolean;
  bagItems: BagEntry[];
  onClose: () => void;
  onUpdateQuantity: (restaurant: Restaurant, item: MenuItem, delta: number) => void;
  onClearBag: () => void;
}

export function OrderBagDrawer({
  isOpen,
  bagItems,
  onClose,
  onUpdateQuantity,
  onClearBag,
}: OrderBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = bagItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );

  // Compute best restaurant offer discount across items in bag
  const restaurantSubtotals = new Map<string, number>();
  for (const entry of bagItems) {
    restaurantSubtotals.set(
      entry.restaurantId,
      (restaurantSubtotals.get(entry.restaurantId) ?? 0) +
        entry.item.price * entry.quantity,
    );
  }

  let totalDiscount = 0;
  const appliedCodes: string[] = [];
  for (const [restId, restSum] of restaurantSubtotals.entries()) {
    const rest = RESTAURANTS.find((r) => r.id === restId);
    if (rest && restSum >= rest.offer.minOrder) {
      const rawDiscount = Math.round((restSum * rest.offer.discountPercent) / 100);
      const capped = Math.min(rawDiscount, rest.offer.maxDiscount);
      totalDiscount += capped;
      appliedCodes.push(rest.offer.code);
    }
  }

  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 35;
  const grandTotal = Math.max(0, subtotal - totalDiscount + deliveryFee);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !deliveryAddress.trim()) {
      setFormError('Please enter your name and delivery address to confirm.');
      return;
    }
    setFormError('');
    setOrderConfirmedId('CL-4829');
    onClearBag();
  };

  const handleClose = () => {
    setOrderConfirmedId(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div
        className="w-full sm:max-w-md h-full bg-white flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E23744]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-zinc-900">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order bag"
            className="w-11 h-11 rounded-full hover:bg-zinc-100 text-zinc-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderConfirmedId ? (
            <div className="py-12 text-center">
              <CheckCircle2
                className="w-14 h-14 text-emerald-700 mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl font-bold text-zinc-900 mt-4">
                Order #{orderConfirmedId} Confirmed
              </h3>
              <p className="text-sm text-zinc-600 mt-2 max-w-xs mx-auto leading-relaxed">
                Your kitchen has started preparing your order for{' '}
                <span className="font-medium text-zinc-900">{customerName}</span> at{' '}
                <span className="font-medium text-zinc-900">{deliveryAddress}</span>.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 px-6 py-3 min-h-[44px] rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : bagItems.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag
                className="w-12 h-12 text-zinc-300 mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-semibold text-zinc-900 mt-4">
                Your order bag is empty
              </h3>
              <p className="text-sm text-zinc-500 mt-1 max-w-xs mx-auto">
                Tap any restaurant card to browse dishes, apply kitchen promo codes, and build an order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-5 py-2.5 min-h-[44px] rounded-xl border border-zinc-300 text-zinc-800 hover:bg-zinc-50 text-sm font-semibold transition-colors cursor-pointer"
              >
                Browse Kitchens
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Clear button */}
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>
                  {bagItems.reduce((s, b) => s + b.quantity, 0)} items selected
                </span>
                <button
                  type="button"
                  onClick={onClearBag}
                  className="inline-flex items-center gap-1 text-zinc-500 hover:text-[#E23744] font-medium cursor-pointer py-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear bag
                </button>
              </div>

              {/* Items */}
              <div className="divide-y divide-zinc-100 border-t border-b border-zinc-100">
                {bagItems.map((entry) => {
                  const rest = RESTAURANTS.find((r) => r.id === entry.restaurantId);
                  return (
                    <div
                      key={`${entry.restaurantId}-${entry.item.id}`}
                      className="py-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-medium text-zinc-500 truncate">
                          {entry.restaurantName}
                        </p>
                        <h4 className="font-display text-sm font-semibold text-zinc-900 mt-0.5">
                          {entry.item.name}
                        </h4>
                        <p className="text-sm font-semibold text-zinc-800 mt-1 tabular-nums">
                          ₹{(entry.item.price * entry.quantity).toLocaleString('en-IN')}
                        </p>
                      </div>

                      <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 min-h-[40px] shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            rest && onUpdateQuantity(rest, entry.item, -1)
                          }
                          aria-label={`Decrease ${entry.item.name}`}
                          className="w-9 min-h-[40px] flex items-center justify-center text-zinc-700 hover:text-[#E23744] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-zinc-900 tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            rest && onUpdateQuantity(rest, entry.item, 1)
                          }
                          aria-label={`Increase ${entry.item.name}`}
                          className="w-9 min-h-[40px] flex items-center justify-center text-zinc-700 hover:text-[#E23744] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Applied Promo Banner */}
              {totalDiscount > 0 ? (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900">
                  <Tag className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-semibold">
                      Saved ₹{totalDiscount.toLocaleString('en-IN')} with{' '}
                      {appliedCodes.join(', ')}
                    </p>
                    <p className="text-emerald-700 mt-0.5">
                      Direct kitchen offer automatically applied
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600">
                  Free delivery unlocks at ₹499. Kitchen promo discounts apply automatically once minimum order value is met.
                </div>
              )}

              {/* Bill Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Item subtotal</span>
                  <span className="tabular-nums">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Offer discount</span>
                    <span className="tabular-nums">
                      -₹{totalDiscount.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Delivery partner fee</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-zinc-200 flex justify-between font-display text-base font-bold text-zinc-900">
                  <span>To Pay</span>
                  <span className="tabular-nums">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Checkout Details Form */}
              <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3 pt-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-zinc-700 mb-1"
                  >
                    Recipient name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Aarav Mehta"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#E23744]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-zinc-700 mb-1"
                  >
                    Delivery address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Flat 402, 12th Main, Indiranagar"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#E23744]"
                  />
                </div>
                {formError && (
                  <p className="text-xs font-medium text-[#E23744]" role="alert">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {bagItems.length > 0 && !orderConfirmedId && (
          <div className="p-5 border-t border-zinc-200 bg-white shrink-0">
            <button
              type="submit"
              form="checkout-form"
              className="w-full min-h-[48px] rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Place Order</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
