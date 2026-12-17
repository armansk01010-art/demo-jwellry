import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';

interface CartCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currencySymbol: string;
  acceptedPayments: string[];
  onUpdateQty: (index: number, qty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartCheckoutModal: React.FC<CartCheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  currencySymbol,
  acceptedPayments,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');

  // Checkout form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<string>(
    acceptedPayments[0] || 'Cash on Delivery'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const validateCheckout = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[0-9]{10}$/.test(phone.replace(/[\s+\-]/g, '').slice(-10))) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!street.trim()) next.street = 'Street address is required.';
    if (!city.trim()) next.city = 'City is required.';
    if (!stateName.trim()) next.stateName = 'State is required.';
    if (!/^[0-9]{6}$/.test(pinCode.trim())) {
      next.pinCode = 'PIN code must be a 6-digit number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCheckout()) return;
    setStep('confirmed');
    onClearCart();
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setFullName('');
      setEmail('');
      setPhone('');
      setStreet('');
      setCity('');
      setStateName('');
      setPinCode('');
      setErrors({});
    } else {
      setStep('cart');
    }
    onClose();
  };

  const isFormValidQuick =
    fullName.trim() &&
    email.trim() &&
    phone.trim() &&
    street.trim() &&
    city.trim() &&
    stateName.trim() &&
    pinCode.trim();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-canvas h-full shadow-2xl border-l border-line flex flex-col justify-between"
      >
        {/* Modal Header */}
        <div className="p-5 bg-surface border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {step === 'cart'
                ? `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
                : step === 'checkout'
                ? 'Order Request'
                : 'Request Received'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'confirmed' ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-surface border border-line flex items-center justify-center text-accent">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Thank You!
                </h3>
                <p className="text-sm text-charcoal leading-relaxed">
                  Thank you! Your order has been received. We will contact you soon.
                </p>
              </div>

              <div className="p-4 bg-surface border border-line rounded-[6px] text-left text-xs text-muted space-y-1.5">
                <p className="font-semibold text-ink">Enquiry Summary</p>
                <p>Selected Method: {paymentMethod}</p>
                <p>
                  {paymentMethod.toLowerCase().includes('cod') ||
                  paymentMethod.toLowerCase().includes('cash')
                    ? 'Payment will be collected on delivery.'
                    : 'This is a front-end enquiry/order request only; no payment has been charged.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[44px] py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="simulated-checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-4"
            >
              <div className="p-3 bg-surface border border-line rounded-[4px] text-xs text-muted flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>
                  Front-end order enquiry form. Connect your store backend or payment gateway before accepting live payments.
                </span>
              </div>

              <div>
                <label
                  htmlFor="co-fullname"
                  className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="co-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full min-h-[42px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-email"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[42px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-phone"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    Phone <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full min-h-[42px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-street"
                  className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Street Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="co-street"
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="House/Flat no., Street, Locality"
                  className="w-full min-h-[42px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                />
                {errors.street && (
                  <p className="text-xs text-red-700 mt-1">{errors.street}</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label
                    htmlFor="co-city"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    City <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full min-h-[42px] px-2.5 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-700 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-state"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    State <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="co-state"
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="State"
                    className="w-full min-h-[42px] px-2.5 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden"
                  />
                  {errors.stateName && (
                    <p className="text-xs text-red-700 mt-1">{errors.stateName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-pin"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    PIN Code <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="co-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="6 digits"
                    className="w-full min-h-[42px] px-2.5 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm outline-hidden tabular-nums"
                  />
                  {errors.pinCode && (
                    <p className="text-xs text-red-700 mt-1">{errors.pinCode}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-payment"
                  className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Preferred Payment Method (Simulated)
                </label>
                <select
                  id="co-payment"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
                >
                  <option value="Cash on Delivery">Cash on Delivery</option>
                  <option value="UPI">UPI</option>
                  <option value="Credit / Debit Card">Credit / Debit Card</option>
                </select>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-surface border border-line flex items-center justify-center text-muted">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                Your shopping bag is empty
              </h3>
              <p className="text-xs text-muted max-w-xs">
                Browse our featured collections to select tailored apparel and handloom silhouettes.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[44px] px-6 py-2.5 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                  className="flex gap-3.5 p-3 bg-paper border border-line rounded-[6px] items-center"
                >
                  <div className="w-16 aspect-[3/4] rounded-[4px] overflow-hidden bg-surface shrink-0">
                    <ResponsiveImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-base font-semibold text-ink truncate">
                      {item.product.name}
                    </h4>

                    {(item.selectedSize || item.selectedColor) && (
                      <p className="text-xs text-muted mt-0.5">
                        {[item.selectedSize, item.selectedColor]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}

                    <p className="text-sm font-semibold text-ink mt-1 tabular-nums">
                      {currencySymbol}
                      {(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-line rounded-[4px] bg-canvas">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 text-xs text-charcoal hover:bg-surface cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 text-xs text-charcoal hover:bg-surface cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-xs text-muted hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 bg-surface border-t border-line space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-semibold text-ink tabular-nums">
                {currencySymbol}
                {subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            {step === 'cart' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[48px] px-5 py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full min-h-[44px] px-5 py-2.5 bg-paper border border-accent text-accent hover:bg-accent/5 text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  type="submit"
                  form="simulated-checkout-form"
                  disabled={!isFormValidQuick}
                  className="w-full min-h-[48px] px-5 py-3 bg-accent hover:bg-accent-dark disabled:bg-muted/40 disabled:cursor-not-allowed text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] cursor-pointer"
                >
                  Submit Order Request
                </button>
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-full min-h-[40px] text-xs uppercase tracking-[0.16em] text-muted hover:text-ink font-medium cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
