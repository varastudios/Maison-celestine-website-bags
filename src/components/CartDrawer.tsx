import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { HandbagProduct } from '../data/handbags';

export interface CartItem {
  bag: HandbagProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (bagId: string, delta: number) => void;
  onRemoveItem: (bagId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.bag.price * item.quantity,
    0,
  );
  const freeShippingThreshold = 200;
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 12;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = `MC-${Math.floor(1040 + Math.random() * 8900)}`;
    setOrderNumber(id);
    setStep('confirmed');
    onClearCart();
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#290007]/55"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Clickable backdrop */}
      <div className="flex-1" onClick={handleClose} />

      {/* Drawer Panel */}
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#3E000C]/20 bg-[#F6FEFF] text-[#3E000C] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3E000C]/12 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#3E000C]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#3E000C]">
              {step === 'bag'
                ? 'Your Shopping Bag'
                : step === 'checkout'
                  ? 'Boutique Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E000C]/15 text-[#3E000C] hover:bg-[#C9FBFF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="space-y-5 rounded-xl border border-[#3E000C]/15 bg-white p-6 text-center">
              <CheckCircle2
                className="mx-auto h-11 w-11 text-[#3E000C]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#3E000C]/65">
                  Order #{orderNumber} Confirmed
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#3E000C]">
                  Thank you, {customerName || 'Guest'}.
                </h3>
                <p className="mt-2 text-sm text-[#3E000C]/75">
                  Your pleated handbag order is being wrapped in our signature
                  Sky &amp; Aubergine ribbon box and prepared for dispatch to{' '}
                  {shippingAddress || 'your address'}.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-lg bg-[#3E000C] px-5 py-3 text-sm font-medium text-[#C9FBFF] hover:bg-[#570616]"
              >
                Continue Exploring Atelier
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C9FBFF] text-[#3E000C]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#3E000C]">
                Your bag is currently empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#3E000C]/70">
                Select one of our five signature pleated handbags in the
                collection or 3D studio to add it here.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-lg bg-[#3E000C] px-5 py-2.5 text-xs font-medium text-[#C9FBFF] hover:bg-[#570616]"
              >
                Browse Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Complimentary Shipping Bar */}
              <div className="rounded-lg border border-[#3E000C]/12 bg-[#C9FBFF]/60 px-4 py-3 text-xs text-[#3E000C]">
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add{' '}
                    <strong className="tabular-nums">
                      ${remainingForFreeShipping}
                    </strong>{' '}
                    more for complimentary boutique shipping.
                  </span>
                ) : (
                  <span className="font-medium">
                    Complimentary boutique shipping unlocked.
                  </span>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#3E000C]/10 rounded-xl border border-[#3E000C]/12 bg-white">
                {items.map(({ bag, quantity }) => (
                  <li key={bag.id} className="flex gap-4 p-4">
                    <img
                      src={bag.image}
                      alt={bag.alt}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 rounded-lg border border-[#3E000C]/10 object-cover shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-display text-lg font-semibold leading-tight text-[#3E000C]">
                            {bag.name}
                          </h4>
                          <p className="text-xs text-[#3E000C]/65">
                            {bag.subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(bag.id)}
                          aria-label={`Remove ${bag.name}`}
                          className="text-[#3E000C]/55 hover:text-[#3E000C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 rounded-md border border-[#3E000C]/15 bg-[#F6FEFF] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(bag.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center rounded text-[#3E000C] hover:bg-[#C9FBFF]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center tabular-nums text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(bag.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center rounded text-[#3E000C] hover:bg-[#C9FBFF]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-semibold text-[#3E000C]">
                          ${bag.price * quantity}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4 rounded-xl border border-[#3E000C]/12 bg-white p-5"
            >
              <div>
                <label className="block text-xs font-semibold text-[#3E000C]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Claire Beaumont"
                  className="mt-1.5 w-full rounded-lg border border-[#3E000C]/20 bg-[#F6FEFF] px-3 py-2 text-sm text-[#3E000C] focus:border-[#3E000C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3E000C]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="claire@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#3E000C]/20 bg-[#F6FEFF] px-3 py-2 text-sm text-[#3E000C] focus:border-[#3E000C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3E000C]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="mt-1.5 w-full rounded-lg border border-[#3E000C]/20 bg-[#F6FEFF] px-3 py-2 text-sm text-[#3E000C] focus:border-[#3E000C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3E000C]">
                  Delivery Address &amp; Postal Code
                </label>
                <textarea
                  required
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="24 Rue Saint-Honoré, Apt 4B, 10012"
                  className="mt-1.5 w-full rounded-lg border border-[#3E000C]/20 bg-[#F6FEFF] px-3 py-2 text-sm text-[#3E000C] focus:border-[#3E000C] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#3E000C]">
                  Payment Terms
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#3E000C] bg-[#3E000C] text-[#C9FBFF]'
                        : 'border-[#3E000C]/20 bg-[#F6FEFF] text-[#3E000C]'
                    }`}
                  >
                    Boutique Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#3E000C] bg-[#3E000C] text-[#C9FBFF]'
                        : 'border-[#3E000C]/20 bg-[#F6FEFF] text-[#3E000C]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#3E000C]/12 bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#3E000C]/75">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#3E000C]">
                  ${subtotal}
                </span>
              </div>
              <div className="flex justify-between text-[#3E000C]/75">
                <span>Boutique Courier</span>
                <span className="tabular-nums font-medium text-[#3E000C]">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3E000C]/10 pt-2 text-base font-semibold text-[#3E000C]">
                <span>Total</span>
                <span className="tabular-nums">${total}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full rounded-lg bg-[#3E000C] px-5 py-3 text-sm font-medium text-[#C9FBFF] transition-colors hover:bg-[#570616]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="rounded-lg border border-[#3E000C]/25 px-4 py-3 text-xs font-medium text-[#3E000C] hover:bg-[#F6FEFF]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 rounded-lg bg-[#3E000C] px-5 py-3 text-sm font-medium text-[#C9FBFF] transition-colors hover:bg-[#570616]"
                >
                  Place Order — ${total}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
