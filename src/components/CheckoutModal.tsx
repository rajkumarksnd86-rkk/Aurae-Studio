import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, CreditCard, QrCode, Building2, Truck, Mail, Phone, MapPin, Printer, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { CartItem, Currency, Order, StoreSettings, User } from '../types';
import { formatPrice } from '../data/initialCatalog';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  settings: StoreSettings;
  user: User;
  appliedDiscountPercent: number;
  onOrderPlacedSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  settings,
  user,
  appliedDiscountPercent,
  onOrderPlacedSuccess,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'address' | 'payment' | 'confirmation'>('address');
  const [loading, setLoading] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Address State
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');

  // Payment Selection State
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'upi' | 'net_banking' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');

  // Calculations
  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const discountAmount = Math.round(subtotal * (appliedDiscountPercent / 100));
  const subtotalAfterDiscount = subtotal - discountAmount;
  const tax = Math.round(subtotalAfterDiscount * (settings.taxPercentage / 100));
  const freeShippingThreshold = settings.freeShippingThreshold || 30000;
  const shipping = subtotalAfterDiscount >= freeShippingThreshold ? 0 : 500;
  const totalAmount = subtotalAfterDiscount + tax + shipping;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !pincode) {
      alert('Please fill out all required shipping fields.');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const payload = {
        customer: {
          name,
          email,
          phone,
          address,
          city,
          state,
          pincode,
        },
        items: cartItems.map((ci) => ({
          productId: ci.product.id,
          title: ci.product.title,
          price: ci.product.price,
          quantity: ci.quantity,
          image: ci.product.images[0],
          selectedSize: ci.selectedSize,
          metal: ci.product.metal,
        })),
        paymentMethod,
        currency,
        notes,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setConfirmedOrder(data.order);
        onOrderPlacedSuccess(data.order);
        setStep('confirmation');
      } else {
        alert(data.error || 'Failed to process checkout. Please try again.');
      }
    } catch (err: any) {
      alert('Error connecting to checkout service: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#121014] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl text-[#FAF8F5]">
        {/* Header Bar */}
        <div className="p-6 bg-[#18161C] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-serif tracking-widest text-[#D4AF37] uppercase">
              AURAE STUDIO
            </h2>
            <span className="text-xs text-zinc-500">• Secure Express Checkout</span>
          </div>
          {step !== 'confirmation' && (
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-full bg-[#211E26] border border-zinc-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Multi-Step Indicator */}
        {step !== 'confirmation' && (
          <div className="bg-[#1A181E] px-6 py-3 border-b border-zinc-800 flex justify-around text-xs font-medium">
            <div className={`flex items-center gap-2 ${step === 'address' ? 'text-[#D4AF37]' : 'text-zinc-500'}`}>
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">1</span>
              <span>Shipping Address</span>
            </div>
            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#D4AF37]' : 'text-zinc-500'}`}>
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">2</span>
              <span>Payment Gateway</span>
            </div>
          </div>
        )}

        {/* Step 1: Address & Contact */}
        {step === 'address' && (
          <form onSubmit={handleNextToPayment} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-medium flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-medium flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> Mobile Number (OTP Verified) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs text-zinc-300 font-medium flex items-center gap-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="As per official ID"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs text-zinc-300 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Street / House Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, suite, unit, building, floor, street"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-medium">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai, Hyderabad, New York"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-medium">State / PIN Code *</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="State"
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Pincode"
                    className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs text-zinc-300 font-medium">Gifting Note / Special Instructions</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Please wrap in velvet gift box"
                  className="w-full bg-[#18161B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Total: <strong className="text-[#D4AF37]">{formatPrice(totalAmount, currency)}</strong></span>
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-widest hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Selection */}
        {step === 'payment' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Payment Methods */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Select Payment Gateway
                </h4>

                {settings.paymentMethods.upi && (
                  <label
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'bg-[#211E26] border-[#D4AF37] text-white'
                        : 'bg-[#18161B] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-[#D4AF37]" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">Instant UPI / QR</div>
                      <div className="text-[10px] text-zinc-400">Google Pay, PhonePe, Cred, Paytm</div>
                    </div>
                  </label>
                )}

                {settings.paymentMethods.creditCard && (
                  <label
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'credit_card'
                        ? 'bg-[#211E26] border-[#D4AF37] text-white'
                        : 'bg-[#18161B] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">Credit / Debit Card</div>
                      <div className="text-[10px] text-zinc-400">Visa, Mastercard, Amex, Diner's Club</div>
                    </div>
                  </label>
                )}

                {settings.paymentMethods.netBanking && (
                  <label
                    onClick={() => setPaymentMethod('net_banking')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'net_banking'
                        ? 'bg-[#211E26] border-[#D4AF37] text-white'
                        : 'bg-[#18161B] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#D4AF37]" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">Net Banking</div>
                      <div className="text-[10px] text-zinc-400">HDFC, ICICI, SBI, Axis, Kotak</div>
                    </div>
                  </label>
                )}

                {settings.paymentMethods.cod && (
                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-[#211E26] border-[#D4AF37] text-white'
                        : 'bg-[#18161B] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-[#D4AF37]" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">Insured Cash on Delivery (COD)</div>
                      <div className="text-[10px] text-zinc-400">Pay upon delivery after OTP verification</div>
                    </div>
                  </label>
                )}
              </div>

              {/* Summary Breakdown Card */}
              <div className="bg-[#18161B] border border-zinc-800 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-serif font-semibold text-white uppercase tracking-wider border-b border-zinc-800 pb-2">
                  Order Summary ({cartItems.length} items)
                </h4>

                <div className="space-y-2 max-h-36 overflow-y-auto text-xs pr-1">
                  {cartItems.map((ci) => (
                    <div key={ci.product.id} className="flex justify-between items-center text-zinc-300">
                      <div className="line-clamp-1 pr-2">
                        {ci.product.title} x{ci.quantity}
                      </div>
                      <div className="font-medium text-white flex-shrink-0">
                        {formatPrice(ci.product.price * ci.quantity, currency)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-800 pt-3 space-y-1 text-xs text-zinc-400 font-light">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal, currency)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span>Discount</span>
                      <span>-{formatPrice(discountAmount, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST ({settings.taxPercentage}%)</span>
                    <span>{formatPrice(tax, currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : formatPrice(shipping, currency)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-zinc-800">
                    <span>Payable Amount</span>
                    <span className="text-[#D4AF37]">{formatPrice(totalAmount, currency)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
              <button
                onClick={() => setStep('address')}
                className="px-4 py-2 text-zinc-400 hover:text-white text-xs font-medium flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <button
                disabled={loading}
                onClick={handlePlaceOrder}
                className="px-8 py-3.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-widest hover:bg-[#E5C158] transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Confirming Order...' : 'Pay & Authorize Order'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Order Confirmation Screen */}
        {step === 'confirmation' && confirmedOrder && (
          <div className="p-8 text-center space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37] flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs text-[#D4AF37] font-semibold uppercase tracking-widest">
                Order Confirmed
              </span>
              <h2 className="text-2xl font-serif text-white mt-1">
                Thank You for Choosing Aurae Studio
              </h2>
              <p className="text-xs text-zinc-400 font-light mt-1">
                Order Reference: <strong className="text-white font-mono">{confirmedOrder.id}</strong>
              </p>
            </div>

            {/* Notification Trigger Alert Box */}
            <div className="bg-[#18161C] border border-[#D4AF37]/30 rounded-2xl p-4 text-xs text-zinc-300 space-y-2 text-left">
              <div className="flex items-center gap-2 font-semibold text-[#E5C158]">
                <Mail className="w-4 h-4" />
                <span>Automated Email Notification Sent to Business Holder</span>
              </div>
              <p className="font-light text-[11px] text-zinc-400 leading-relaxed">
                An automated transactional invoice email with itemized breakdowns and customer contact details has been triggered to <strong className="text-white">{settings.ownerNotificationEmail}</strong>.
              </p>
            </div>

            {/* Receipt Summary */}
            <div className="bg-[#18161C] border border-zinc-800 rounded-2xl p-6 text-xs text-left space-y-3">
              <div className="flex justify-between border-b border-zinc-800 pb-3">
                <div>
                  <div className="text-zinc-400 font-light">Customer Details</div>
                  <div className="font-semibold text-white">{confirmedOrder.customer.name}</div>
                  <div className="text-zinc-400">{confirmedOrder.customer.email} | {confirmedOrder.customer.phone}</div>
                </div>
                <div className="text-right">
                  <div className="text-zinc-400 font-light">Tracking Reference</div>
                  <div className="font-mono text-[#D4AF37]">{confirmedOrder.trackingNumber}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-zinc-300">Items Ordered:</div>
                {confirmedOrder.items.map((it) => (
                  <div key={it.productId} className="flex justify-between text-zinc-300">
                    <span>{it.title} x{it.quantity} ({it.metal})</span>
                    <span className="font-medium text-white">{formatPrice(it.price * it.quantity, currency)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800 pt-3 flex justify-between text-sm font-bold text-white">
                <span>Total Amount Paid</span>
                <span className="text-[#D4AF37]">{formatPrice(confirmedOrder.totalAmount, currency)}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-full bg-[#211E26] hover:bg-[#2C2833] border border-zinc-700 text-xs font-medium text-zinc-200 flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#D4AF37]" />
                <span>Print Receipt</span>
              </button>

              <button
                onClick={onClose}
                className="px-8 py-2.5 rounded-full bg-[#D4AF37] text-[#0D0C0E] font-bold text-xs uppercase tracking-wider hover:bg-[#E5C158] transition-all cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
