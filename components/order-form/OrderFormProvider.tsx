"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { SITE_URLS } from "@/lib/site-urls";

export type OrderPlanKey =
  | "trial"
  | "monthly"
  | "quarterly"
  | "six-month"
  | "annual"
  | "reseller-basic"
  | "reseller-premium"
  | "reseller-gold";

type OrderPlan = {
  key: OrderPlanKey;
  name: string;
  price: number;
  billingPeriod: string;
  category: "subscription" | "trial" | "reseller";
  features: string[];
};

export type OrderFormData = {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  deviceType: string;
  deviceCount: string;
};

type OrderFormErrors = Partial<Record<"fullName" | "email" | "whatsapp", string>>;

const PLANS: Record<OrderPlanKey, OrderPlan> = {
  trial: {
    key: "trial",
    name: "24-Hour Free Trial",
    price: 0,
    billingPeriod: "one-time",
    category: "trial",
    features: ["24-hour free trial access", "Premium channels", "PPV events", "Test streaming quality"],
  },
  monthly: {
    key: "monthly",
    name: "1 Month IPTV Subscription",
    price: 11.99,
    billingPeriod: "/month",
    category: "subscription",
    features: ["1 connection", "Full HD & 4K streams", "EPG where available", "24/7 support"],
  },
  quarterly: {
    key: "quarterly",
    name: "3 Month IPTV Subscription",
    price: 24.99,
    billingPeriod: "/3 months",
    category: "subscription",
    features: ["1 connection", "Full HD & 4K streams", "EPG where available", "24/7 support"],
  },
  "six-month": {
    key: "six-month",
    name: "6 Month IPTV Subscription",
    price: 39.99,
    billingPeriod: "/6 months",
    category: "subscription",
    features: ["1 connection", "Full HD & 4K streams", "EPG where available", "24/7 support"],
  },
  annual: {
    key: "annual",
    name: "12 Month IPTV Subscription",
    price: 59.99,
    billingPeriod: "/year",
    category: "subscription",
    features: ["2 connections", "Full HD & 4K streams", "EPG where available", "Priority support", "On-demand content"],
  },
  "reseller-basic": {
    key: "reseller-basic",
    name: "Basic IPTV Reseller Package",
    price: 100,
    billingPeriod: "one-time",
    category: "reseller",
    features: ["16 credits", "Reseller panel access", "Instant activation", "Support included"],
  },
  "reseller-premium": {
    key: "reseller-premium",
    name: "Premium IPTV Reseller Package",
    price: 200,
    billingPeriod: "one-time",
    category: "reseller",
    features: ["35 credits", "Reseller panel access", "Priority support", "Credits do not expire"],
  },
  "reseller-gold": {
    key: "reseller-gold",
    name: "Gold IPTV Reseller Package",
    price: 300,
    billingPeriod: "one-time",
    category: "reseller",
    features: ["80 credits", "Reseller panel access", "Priority support", "Credits do not expire"],
  },
};

const INITIAL_FORM: OrderFormData = {
  fullName: "",
  email: "",
  whatsapp: "",
  country: "United Kingdom",
  deviceType: "Fire Stick",
  deviceCount: "1",
};

const COUNTRIES = ["United Kingdom", "Ireland", "United States", "Canada", "Australia", "France", "Germany", "Spain", "Italy", "Other"];
const DEVICE_TYPES = ["Fire Stick", "Smart TV", "Android", "iOS", "MAG", "Windows", "macOS", "Other"];
const DEVICE_COUNTS = ["1", "2", "3", "4", "5"];

type OrderFormContextValue = {
  isOpen: boolean;
  currentPlan: OrderPlan | null;
  formData: OrderFormData;
  errors: OrderFormErrors;
  submitted: boolean;
  openOrderForm: (planKey?: OrderPlanKey) => void;
  closeOrderForm: () => void;
  setFormData: (data: Partial<OrderFormData>) => void;
  submitOrder: () => boolean;
};

const OrderFormContext = createContext<OrderFormContextValue | undefined>(undefined);

export function OrderFormProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<OrderPlan | null>(null);
  const [formData, setFormDataState] = useState<OrderFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const openOrderForm = (planKey: OrderPlanKey = "annual") => {
    setCurrentPlan(PLANS[planKey]);
    setFormDataState(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeOrderForm = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOrderForm();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const setFormData = (data: Partial<OrderFormData>) => {
    setFormDataState((previous) => ({ ...previous, ...data }));
    setErrors((previous) => {
      const next = { ...previous };
      for (const key of Object.keys(data)) delete next[key as keyof OrderFormErrors];
      return next;
    });
  };

  const submitOrder = () => {
    const nextErrors: OrderFormErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!formData.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) nextErrors.email = "Please enter a valid email address.";
    if (!formData.whatsapp.trim()) nextErrors.whatsapp = "Please enter your WhatsApp number.";
    else if (formData.whatsapp.replace(/\D/g, "").length < 7) nextErrors.whatsapp = "Please enter a valid WhatsApp number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return false;
    setSubmitted(true);
    return true;
  };

  const value = { isOpen, currentPlan, formData, errors, submitted, openOrderForm, closeOrderForm, setFormData, submitOrder };

  return (
    <OrderFormContext.Provider value={value}>
      {children}
      <OrderFormModal />
    </OrderFormContext.Provider>
  );
}

export function useOrderForm() {
  const context = useContext(OrderFormContext);
  if (!context) throw new Error("useOrderForm must be used inside OrderFormProvider");
  return context;
}

function OrderFormModal() {
  const { isOpen, currentPlan, formData, errors, submitted, closeOrderForm, setFormData, submitOrder } = useOrderForm();
  if (!isOpen || !currentPlan) return null;

  const fallbackUrl = currentPlan.category === "trial" ? SITE_URLS.freeTrial : currentPlan.category === "reseller" ? SITE_URLS.resellerPackages : SITE_URLS.iptvSubscriptions;
  const submitLabel = currentPlan.price === 0 ? "Start My Free Trial" : `Continue with ${formatPrice(currentPlan.price)}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="order-form-title" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOrderForm(); }}>
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#07111f] shadow-2xl">
        <button type="button" onClick={closeOrderForm} aria-label="Close order form" className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl text-body-muted transition hover:bg-white/10 hover:text-white">×</button>

        {submitted ? (
          <div className="p-8 text-center sm:p-12">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-3xl text-emerald-400" aria-hidden>✓</div>
            <h2 id="order-form-title" className="mt-6 text-3xl font-bold text-white">Your details are ready</h2>
            <p className="mx-auto mt-4 max-w-xl text-body">Continue to the VWatch checkout to complete your {currentPlan.name.toLowerCase()}. Your selected option is shown below.</p>
            <div className="mx-auto mt-6 max-w-md rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left text-sm text-body">
              <div className="flex justify-between gap-4"><span>Plan</span><strong className="text-white">{currentPlan.name}</strong></div>
              <div className="mt-2 flex justify-between gap-4"><span>Name</span><strong className="text-white">{formData.fullName}</strong></div>
              <div className="mt-2 flex justify-between gap-4"><span>Total</span><strong className="text-accent-cyan">{currentPlan.price === 0 ? "Free" : formatPrice(currentPlan.price)}</strong></div>
            </div>
            <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-cta px-8 py-3.5 text-sm font-semibold text-[#020617] shadow-glow transition hover:brightness-110">Continue to VWatch Checkout</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative border-b border-white/10 p-6 md:border-b-0 md:border-r md:p-8">
              <h2 id="order-form-title" className="mb-6 text-2xl font-bold text-white">Your Details</h2>
              <form className="space-y-4" noValidate onSubmit={(event) => { event.preventDefault(); submitOrder(); }}>
                <TextField label="Full Name" name="fullName" autoComplete="name" placeholder="Your name" value={formData.fullName} error={errors.fullName} onChange={(value) => setFormData({ fullName: value })} />
                <TextField label="Email Address" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={formData.email} error={errors.email} onChange={(value) => setFormData({ email: value })} />
                <TextField label="WhatsApp Number" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="+44 7700 900123" value={formData.whatsapp} error={errors.whatsapp} onChange={(value) => setFormData({ whatsapp: value })} hint="Required for activation details" />
                <SelectField label="Country" value={formData.country} options={COUNTRIES} onChange={(value) => setFormData({ country: value })} />
                <div className="grid grid-cols-2 gap-4">
                  <SelectField label="Device Type" value={formData.deviceType} options={DEVICE_TYPES} onChange={(value) => setFormData({ deviceType: value })} />
                  <SelectField label="No. of Devices" value={formData.deviceCount} options={DEVICE_COUNTS} onChange={(value) => setFormData({ deviceCount: value })} />
                </div>
                <button type="submit" className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-gradient-cta px-5 py-3 text-base font-bold text-[#020617] shadow-glow transition hover:brightness-110 md:hidden">{submitLabel}</button>
              </form>
            </div>

            <div className="flex flex-col bg-white/[0.04] p-6 md:p-8">
              <h2 className="mb-6 text-2xl font-bold text-white">Order Summary</h2>
              <div className="flex-1 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div><h3 className="text-xl font-bold text-white">{currentPlan.name}</h3><p className="mt-1 text-sm text-body-muted">{currentPlan.billingPeriod}</p></div>
                  <span className="text-xl font-bold text-white">{currentPlan.price === 0 ? "Free" : formatPrice(currentPlan.price)}</span>
                </div>
                <div className="flex items-center justify-between py-2 text-sm"><span className="text-body-muted">Number of devices</span><span className="font-medium text-white">{formData.deviceCount}</span></div>
                <div className="flex items-center justify-between border-t border-white/10 py-4"><span className="text-xl font-bold text-white">{currentPlan.price === 0 ? "Due today" : "Total"}</span><span className="text-3xl font-bold text-accent-cyan">{currentPlan.price === 0 ? "Free" : formatPrice(currentPlan.price)}</span></div>
                <div className="space-y-3 pt-2"><p className="text-sm font-semibold uppercase tracking-wider text-body-muted">Plan Features</p>{currentPlan.features.map((feature) => <div key={feature} className="flex items-center gap-2 text-sm text-body"><span className="text-emerald-400" aria-hidden>✓</span>{feature}</div>)}</div>
              </div>
              <button type="button" onClick={submitOrder} className="mt-8 hidden min-h-[50px] w-full items-center justify-center rounded-xl bg-gradient-cta px-5 py-3 text-base font-bold text-[#020617] shadow-glow transition hover:brightness-110 md:inline-flex">{submitLabel}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function formatPrice(price: number) {
  return `£${price.toFixed(2)}`;
}

function TextField({ label, name, type = "text", autoComplete, inputMode, placeholder, value, error, hint, onChange }: { label: string; name: string; type?: string; autoComplete?: string; inputMode?: "email" | "tel"; placeholder: string; value: string; error?: string; hint?: string; onChange: (value: string) => void }) {
  return <div><label htmlFor={`order-${name}`} className="mb-1.5 block text-sm font-medium text-body-muted">{label}</label><input id={`order-${name}`} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} required placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} className={`w-full rounded-lg border bg-white/[0.05] px-4 py-2.5 text-white outline-none transition placeholder:text-body-muted/60 focus:ring-2 ${error ? "border-red-500/60 focus:ring-red-500/30" : "border-white/10 focus:border-accent-cyan/50 focus:ring-accent-cyan/20"}`} />{error ? <p className="mt-1 text-xs text-red-400">{error}</p> : hint ? <p className="mt-1 px-1 text-[10px] text-body-muted">{hint}</p> : null}</div>;
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <div><label className="mb-1.5 block text-sm font-medium text-body-muted">{label}</label><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-lg border border-white/10 bg-[#101d2e] px-4 py-2.5 text-white outline-none transition focus:border-accent-cyan/50 focus:ring-2 focus:ring-accent-cyan/20">{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></div>;
}
