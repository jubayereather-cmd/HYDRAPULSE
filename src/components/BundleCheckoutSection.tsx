import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  BUNDLE_TIERS,
  BundleTier,
  FLAVORS,
  FlavorId,
  SHIPPING_OPTIONS,
} from '../data/hydrationData';

interface BundleCheckoutSectionProps {
  selectedTierId: BundleTier['id'];
  onSelectTierId: (id: BundleTier['id']) => void;
  flavorCounts: Record<FlavorId, number>;
  onUpdateFlavorCount: (id: FlavorId, delta: number) => void;
  onApplyPreset: (preset: 'variety' | FlavorId) => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  customerContact: string;
  address: string;
  planLabel: string;
  bundleTitle: string;
  flavorSummary: string;
  shippingLabel: string;
  totalFormatted: string;
  syncedToWebhook: boolean;
  payloadPreview: Record<string, string>;
}

const VALID_PROMOS: Record<string, number> = {
  LAUNCH10: 0.1,
  HYDRA10: 0.1,
};

export function BundleCheckoutSection({
  selectedTierId,
  onSelectTierId,
  flavorCounts,
  onUpdateFlavorCount,
  onApplyPreset,
}: BundleCheckoutSectionProps) {
  const [purchaseMode, setPurchaseMode] = useState<'subscribe' | 'one-time'>('subscribe');
  const [cadence, setCadence] = useState<'30' | '45' | '60'>('30');
  const [shippingId, setShippingId] = useState<string>(SHIPPING_OPTIONS[0].id);

  // Promo code state
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  // Customer form state
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Optional Google Apps Script CRM Webhook (for live D2C demo)
  const [showCrmConfig, setShowCrmConfig] = useState(false);
  const [appsScriptUrl, setAppsScriptUrl] = useState('');

  // Confirmed order receipt
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const selectedTier =
    BUNDLE_TIERS.find((t) => t.id === selectedTierId) || BUNDLE_TIERS[1];
  const shippingOption =
    SHIPPING_OPTIONS.find((s) => s.id === shippingId) || SHIPPING_OPTIONS[0];

  const assignedPouches = Object.values(flavorCounts).reduce((sum, n) => sum + n, 0);
  const pouchesRemaining = selectedTier.pouches - assignedPouches;

  // Pricing math
  const basePrice = selectedTier.oneTimePrice;
  const subDiscount = purchaseMode === 'subscribe' ? basePrice * 0.2 : 0;
  const afterSubPrice = basePrice - subDiscount;
  const promoRate = appliedPromo ? VALID_PROMOS[appliedPromo] || 0 : 0;
  const promoDiscount = afterSubPrice * promoRate;
  const subtotal = afterSubPrice - promoDiscount;

  const qualifiesFreeShipping = shippingOption.freeOver45 && subtotal >= 45;
  const shippingFee = qualifiesFreeShipping ? 0 : shippingOption.baseFee;
  const grandTotal = subtotal + shippingFee;
  const perServingCost = subtotal / selectedTier.servings;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMessage('Enter LAUNCH10 or HYDRA10 for an extra 10% demo discount.');
      return;
    }
    if (VALID_PROMOS[code]) {
      setAppliedPromo(code);
      setPromoMessage(`Code ${code} applied (-10% extra).`);
    } else {
      setAppliedPromo(null);
      setPromoMessage('Invalid code. Try LAUNCH10 or HYDRA10.');
    }
  };

  const buildFlavorSummary = () => {
    return FLAVORS.filter((f) => flavorCounts[f.id] > 0)
      .map((f) => `${flavorCounts[f.id]}x ${f.name}`)
      .join(', ');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (pouchesRemaining !== 0) {
      setFormError(
        `Please select ${pouchesRemaining} more pouch${pouchesRemaining > 1 ? 'es' : ''} to complete your ${selectedTier.pouches}-pouch bundle.`
      );
      return;
    }

    const trimmedName = customerName.trim();
    const trimmedContact = customerContact.trim();
    const trimmedAddress = customerAddress.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    if (!looksLikeEmail && digitsOnly.length < 10) {
      setFormError('Enter a valid email address or 10-digit US/Canada phone number.');
      return;
    }

    if (trimmedAddress.length < 8) {
      setFormError('Enter a complete street address, city, state/province, and postal code.');
      return;
    }

    setIsSubmitting(true);

    const orderNum = `HP-${Math.floor(1000 + Math.random() * 9000)}`;
    const flavorSummary = buildFlavorSummary();
    const planLabel =
      purchaseMode === 'subscribe' ? `Subscribe & Save 20% (Every ${cadence} days)` : 'One-Time Order';

    const payload: Record<string, string> = {
      orderId: orderNum,
      product: 'HydraPulse Electrolyte Sticks',
      plan: planLabel,
      package: `${selectedTier.title} [${flavorSummary}]`,
      delivery: shippingOption.label,
      name: trimmedName,
      phone: trimmedContact,
      address: trimmedAddress,
      promoCode: appliedPromo || 'None',
      total: `$${grandTotal.toFixed(2)}`,
    };

    let syncedToWebhook = false;
    const cleanWebhook = appsScriptUrl.trim();
    if (cleanWebhook.startsWith('https://')) {
      try {
        await fetch(cleanWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        syncedToWebhook = true;
      } catch {
        syncedToWebhook = false;
      }
    }

    setConfirmation({
      orderNumber: orderNum,
      customerName: trimmedName,
      customerContact: trimmedContact,
      address: trimmedAddress,
      planLabel,
      bundleTitle: selectedTier.title,
      flavorSummary,
      shippingLabel: shippingOption.label,
      totalFormatted: `$${grandTotal.toFixed(2)}`,
      syncedToWebhook,
      payloadPreview: payload,
    });

    setIsSubmitting(false);
  };

  const handleResetDemo = () => {
    setConfirmation(null);
    setFormError(null);
  };

  return (
    <section
      id="checkout"
      className="bg-white border-y border-[#E4E1D8] py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
            Direct D2C Bundle Builder
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D19] text-balance">
            Build Your Hydration Plan &amp; Complete Express Checkout
          </h2>
          <p className="text-sm sm:text-base text-[#475650] mt-2">
            Subscribe to save 20% with zero commitment—skip, swap flavors, or pause in one click.
          </p>
        </div>

        {confirmation ? (
          <div className="max-w-3xl mx-auto bg-[#FAF9F6] border border-[#E4E1D8] rounded-2xl p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E4E1D8]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Order {confirmation.orderNumber} Confirmed — Preparing Shipment</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111D19]">
                  Thank you, {confirmation.customerName}.
                </h3>
                <p className="text-sm text-[#475650] mt-1">
                  {confirmation.syncedToWebhook
                    ? 'Order synced live to your connected Google Sheets CRM webhook.'
                    : 'Demo order receipt generated. Connect a Google Apps Script URL below to log live rows.'}
                </p>
              </div>
              <span className="font-mono text-xl font-bold text-[#0B6B4F] tabular-nums shrink-0">
                {confirmation.totalFormatted}
              </span>
            </div>

            <dl className="grid sm:grid-cols-2 gap-5 py-6 border-b border-[#E4E1D8] text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#54635D]">
                  Bundle &amp; Plan
                </dt>
                <dd className="mt-1 font-semibold text-[#111D19]">{confirmation.bundleTitle}</dd>
                <dd className="text-[#475650] mt-0.5">{confirmation.planLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#54635D]">
                  Selected Flavors
                </dt>
                <dd className="mt-1 text-[#111D19]">{confirmation.flavorSummary}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#54635D]">
                  Shipping Destination
                </dt>
                <dd className="mt-1 text-[#111D19]">{confirmation.address}</dd>
                <dd className="text-xs text-[#54635D] mt-0.5">{confirmation.shippingLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#54635D]">
                  Confirmation Contact
                </dt>
                <dd className="mt-1 text-[#111D19]">{confirmation.customerContact}</dd>
              </div>
            </dl>

            <div className="pt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#54635D] mb-2">
                CRM Fulfillment Payload Preview
              </div>
              <pre className="bg-[#111D19] text-[#E6ECE9] font-mono text-xs p-4 rounded-xl overflow-x-auto leading-relaxed">
                {JSON.stringify(confirmation.payloadPreview, null, 2)}
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#54635D]">
                Estimated dispatch within 24 hours from North American fulfillment hub.
              </span>
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-2 bg-[#111D19] hover:bg-[#1E2E28] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Place Another Demo Order</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Purchase Configurator */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step 1: Frequency */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#111D19]">
                    01. Choose Delivery Plan
                  </span>
                  <span className="text-xs font-semibold text-[#0B6B4F]">
                    Save 20% + Free US/CA Shipping $45+
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPurchaseMode('subscribe')}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      purchaseMode === 'subscribe'
                        ? 'border-[#0B6B4F] bg-[#0B6B4F]/[0.04]'
                        : 'border-[#E4E1D8] bg-[#FAF9F6] hover:border-[#C5C2B7]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base text-[#111D19]">
                        Subscribe &amp; Save 20%
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          purchaseMode === 'subscribe'
                            ? 'border-[#0B6B4F] bg-[#0B6B4F] text-white'
                            : 'border-[#9AA49F]'
                        }`}
                      >
                        {purchaseMode === 'subscribe' && (
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-[#54635D] mt-1">
                      Flexible refill cadence · Pause or cancel anytime
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPurchaseMode('one-time')}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      purchaseMode === 'one-time'
                        ? 'border-[#0B6B4F] bg-[#0B6B4F]/[0.04]'
                        : 'border-[#E4E1D8] bg-[#FAF9F6] hover:border-[#C5C2B7]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base text-[#111D19]">
                        One-Time Purchase
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          purchaseMode === 'one-time'
                            ? 'border-[#0B6B4F] bg-[#0B6B4F] text-white'
                            : 'border-[#9AA49F]'
                        }`}
                      >
                        {purchaseMode === 'one-time' && (
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-[#54635D] mt-1">
                      Single shipment · 30-day money-back guarantee
                    </p>
                  </button>
                </div>

                {purchaseMode === 'subscribe' && (
                  <div className="mt-3 flex flex-wrap items-center gap-3 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E4E1D8]">
                    <label
                      htmlFor="deliveryCadence"
                      className="text-xs font-semibold text-[#111D19]"
                    >
                      Refill Frequency:
                    </label>
                    <select
                      id="deliveryCadence"
                      value={cadence}
                      onChange={(e) => setCadence(e.target.value as '30' | '45' | '60')}
                      className="text-xs font-semibold bg-white border border-[#D4D1C7] rounded-lg px-3 py-1.5 text-[#111D19] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                    >
                      <option value="30">Every 30 Days (Most Common)</option>
                      <option value="45">Every 45 Days</option>
                      <option value="60">Every 60 Days</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Step 2: Bundle Size */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#111D19]">02. Select Bundle Size</span>
                  <span className="font-mono text-xs text-[#54635D] tabular-nums">
                    {selectedTier.servings} total sticks
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  {BUNDLE_TIERS.map((tier) => {
                    const isSelected = tier.id === selectedTierId;
                    const tierPrice =
                      purchaseMode === 'subscribe' ? tier.oneTimePrice * 0.8 : tier.oneTimePrice;
                    const perStick = tierPrice / tier.servings;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectTierId(tier.id)}
                        className={`text-left p-4 rounded-xl border flex flex-col justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0B6B4F] bg-[#0B6B4F]/[0.04]'
                            : 'border-[#E4E1D8] bg-[#FAF9F6] hover:border-[#C5C2B7]'
                        }`}
                      >
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0B6B4F] min-h-[16px]">
                            {tier.tag || ''}
                          </div>
                          <div className="font-display font-bold text-base text-[#111D19] mt-0.5">
                            {tier.title}
                          </div>
                          <div className="text-xs text-[#54635D] mt-1">{tier.subtitle}</div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#E4E1D8] flex items-baseline justify-between gap-2">
                          <span className="font-mono text-lg font-bold text-[#111D19] tabular-nums">
                            ${tierPrice.toFixed(2)}
                          </span>
                          <span className="font-mono text-[11px] text-[#54635D] tabular-nums">
                            ${perStick.toFixed(2)}/ea
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Mix & Match Flavors */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <span className="text-sm font-bold text-[#111D19]">
                      03. Mix &amp; Match Your {selectedTier.pouches} Pouch
                      {selectedTier.pouches > 1 ? 'es' : ''}
                    </span>
                    <span className="ml-2 font-mono text-xs text-[#54635D] tabular-nums">
                      ({assignedPouches} / {selectedTier.pouches} selected)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyPreset('variety')}
                    className="text-xs font-semibold text-[#0B6B4F] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Auto-Fill Variety Pack
                  </button>
                </div>

                <div className="divide-y divide-[#E4E1D8] border border-[#E4E1D8] rounded-xl bg-[#FAF9F6]">
                  {FLAVORS.map((flavor) => {
                    const count = flavorCounts[flavor.id] || 0;
                    const canIncrement = assignedPouches < selectedTier.pouches;
                    return (
                      <div
                        key={flavor.id}
                        className="p-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className="w-3 h-8 rounded-sm shrink-0"
                            style={{ backgroundColor: flavor.accentHex }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="font-display font-semibold text-sm text-[#111D19] truncate">
                              {flavor.name}
                            </div>
                            <div className="text-xs text-[#54635D] truncate">{flavor.kicker}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label={`Remove one ${flavor.name} pouch`}
                            disabled={count === 0}
                            onClick={() => onUpdateFlavorCount(flavor.id, -1)}
                            className="w-9 h-9 rounded-lg border border-[#D4D1C7] bg-white flex items-center justify-center text-[#111D19] disabled:opacity-35 hover:border-[#111D19] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>

                          <span className="font-mono w-7 text-center text-sm font-semibold text-[#111D19] tabular-nums">
                            {count}
                          </span>

                          <button
                            type="button"
                            aria-label={`Add one ${flavor.name} pouch`}
                            disabled={!canIncrement}
                            onClick={() => onUpdateFlavorCount(flavor.id, 1)}
                            className="w-9 h-9 rounded-lg border border-[#D4D1C7] bg-white flex items-center justify-center text-[#111D19] disabled:opacity-35 hover:border-[#0B6B4F] hover:text-[#0B6B4F] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {pouchesRemaining > 0 && (
                  <p className="text-xs font-medium text-[#B45309] mt-2">
                    Select {pouchesRemaining} more pouch{pouchesRemaining > 1 ? 'es' : ''} above to
                    complete your bundle.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Express Shipping & Order Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-5 bg-[#FAF9F6] border border-[#E4E1D8] rounded-2xl p-6 sm:p-7 space-y-5 lg:sticky lg:top-24"
            >
              <div className="pb-4 border-b border-[#E4E1D8]">
                <h3 className="font-display text-xl font-bold text-[#111D19]">
                  Express US &amp; Canada Checkout
                </h3>
                <p className="text-xs text-[#54635D] mt-1">
                  Instant order confirmation · Ships in 24 hrs from TX / NJ / Toronto
                </p>
              </div>

              {/* Shipping Region */}
              <div>
                <label
                  htmlFor="shippingRegion"
                  className="block text-xs font-bold uppercase tracking-wider text-[#475650] mb-1.5"
                >
                  Shipping Region
                </label>
                <select
                  id="shippingRegion"
                  value={shippingId}
                  onChange={(e) => setShippingId(e.target.value)}
                  className="w-full rounded-lg border border-[#D4D1C7] bg-white px-3.5 py-2.5 text-sm text-[#111D19] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                >
                  {SHIPPING_OPTIONS.map((opt) => {
                    const isFree = opt.freeOver45 && subtotal >= 45;
                    return (
                      <option key={opt.id} value={opt.id}>
                        {opt.label} — {isFree ? 'FREE' : `+$${opt.baseFee.toFixed(2)}`}
                      </option>
                    );
                  })}
                </select>
                <p className="text-[11px] text-[#54635D] mt-1 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#0B6B4F] shrink-0" aria-hidden="true" />
                  <span>{shippingOption.transit}</span>
                </p>
              </div>

              {/* Customer Inputs */}
              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475650] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-[#D4D1C7] bg-white px-3.5 py-2.5 text-sm text-[#111D19] placeholder:text-[#9AA49F] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customerContact"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475650] mb-1"
                  >
                    Email or Phone Number
                  </label>
                  <input
                    id="customerContact"
                    type="text"
                    required
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="alex@domain.com or (512) 555-0148"
                    className="w-full rounded-lg border border-[#D4D1C7] bg-white px-3.5 py-2.5 text-sm text-[#111D19] placeholder:text-[#9AA49F] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customerAddress"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475650] mb-1"
                  >
                    Street Address, City, State/Province &amp; Postal Code
                  </label>
                  <input
                    id="customerAddress"
                    type="text"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="742 Evergreen Ave, Austin, TX 78701"
                    className="w-full rounded-lg border border-[#D4D1C7] bg-white px-3.5 py-2.5 text-sm text-[#111D19] placeholder:text-[#9AA49F] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                  />
                </div>
              </div>

              {/* Promo Code */}
              <div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try LAUNCH10)"
                    aria-label="Promo code"
                    className="flex-1 rounded-lg border border-[#D4D1C7] bg-white px-3.5 py-2 text-xs text-[#111D19] placeholder:text-[#9AA49F] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 rounded-lg border border-[#D4D1C7] bg-white hover:border-[#111D19] text-xs font-semibold text-[#111D19] transition-colors cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`text-[11px] mt-1.5 font-medium ${
                      appliedPromo ? 'text-[#0B6B4F]' : 'text-[#54635D]'
                    }`}
                  >
                    {promoMessage}
                  </p>
                )}
              </div>

              {/* Itemized Summary */}
              <div className="pt-4 border-t border-[#E4E1D8] space-y-2 text-sm">
                <div className="flex justify-between text-[#475650]">
                  <span>{selectedTier.title}</span>
                  <span className="font-mono tabular-nums">${basePrice.toFixed(2)}</span>
                </div>

                {subDiscount > 0 && (
                  <div className="flex justify-between text-[#0B6B4F] font-medium">
                    <span>Subscribe &amp; Save (20%)</span>
                    <span className="font-mono tabular-nums">-${subDiscount.toFixed(2)}</span>
                  </div>
                )}

                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#0B6B4F] font-medium">
                    <span>Promo ({appliedPromo})</span>
                    <span className="font-mono tabular-nums">-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#475650]">
                  <span>Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E4E1D8] flex items-baseline justify-between">
                  <div>
                    <div className="font-display font-bold text-base text-[#111D19]">
                      Total (USD)
                    </div>
                    <div className="font-mono text-[11px] text-[#54635D] tabular-nums">
                      ${perServingCost.toFixed(2)} per serving
                    </div>
                  </div>
                  <span className="font-mono text-2xl font-bold text-[#111D19] tabular-nums">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
                >
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0B6B4F] hover:bg-[#08553E] disabled:opacity-60 text-white font-semibold py-3.5 px-6 rounded-lg text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6B4F]"
              >
                {isSubmitting
                  ? 'Confirming Order...'
                  : `Complete Demo Order · $${grandTotal.toFixed(2)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#54635D]">
                <ShieldCheck className="w-4 h-4 text-[#0B6B4F] shrink-0" aria-hidden="true" />
                <span>30-Day Empty-Pouch Money-Back Guarantee</span>
              </div>

              {/* Collapsible CRM Webhook Option for Agency / Brand Demo */}
              <div className="pt-3 border-t border-[#E4E1D8]">
                <button
                  type="button"
                  onClick={() => setShowCrmConfig(!showCrmConfig)}
                  className="w-full flex items-center justify-between text-xs font-medium text-[#54635D] hover:text-[#111D19] cursor-pointer"
                >
                  <span>Connect Google Sheets CRM Webhook (Optional)</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      showCrmConfig ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {showCrmConfig && (
                  <div className="mt-2.5">
                    <input
                      type="url"
                      value={appsScriptUrl}
                      onChange={(e) => setAppsScriptUrl(e.target.value)}
                      placeholder="https://script.google.com/macros/s/.../exec"
                      aria-label="Google Apps Script Web App URL"
                      className="w-full rounded-lg border border-[#D4D1C7] bg-white px-3 py-2 text-xs font-mono text-[#111D19] placeholder:text-[#9AA49F] focus:outline-none focus:ring-2 focus:ring-[#0B6B4F]"
                    />
                  </div>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
