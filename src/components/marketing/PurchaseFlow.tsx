"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";
import {
  purchaseNamesSchema,
  purchaseOrderSchema,
  type PurchaseNamesValues,
  type PurchaseOrderValues,
} from "@/lib/validators/purchase";

type PricingPlan = (typeof COPY.pricing.plans)[number];
type PlanId = PricingPlan["id"];

interface PurchaseTheme {
  id: string;
  name: string;
  cover: string;
  plan: PlanId;
}

interface PurchaseFlowProps {
  initialPlanId: PlanId;
  plans: readonly PricingPlan[];
  themes: readonly PurchaseTheme[];
}

const PLAN_ACCESS: Record<PlanId, number> = {
  "save-the-date": 0,
  premium: 1,
  exclusive: 2,
};

export function PurchaseFlow({
  initialPlanId,
  plans,
  themes,
}: PurchaseFlowProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [names, setNames] = useState<PurchaseNamesValues>({
    brideName: "",
    groomName: "",
  });
  const [nameErrors, setNameErrors] = useState<Partial<Record<keyof PurchaseNamesValues, string>>>(
    {}
  );
  const [orderValues, setOrderValues] = useState<PurchaseOrderValues>({
    firstName: "",
    lastName: "",
    email: "",
    emailConfirm: "",
    phone: "",
    couponCode: "",
    acceptTerms: false,
    acceptPrivacy: false,
    acceptDistance: false,
  });
  const [orderErrors, setOrderErrors] = useState<
    Partial<Record<keyof PurchaseOrderValues, string>>
  >({});
  const [isComplete, setIsComplete] = useState(false);

  const selectedPlan =
    plans.find((plan) => plan.id === initialPlanId) ?? plans[0];

  const includedThemes = useMemo(() => {
    const targetRank = PLAN_ACCESS[selectedPlan.id];
    return themes.filter((theme) => PLAN_ACCESS[theme.plan] <= targetRank);
  }, [selectedPlan.id, themes]);

  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(
    includedThemes[0]?.id ?? null
  );

  const selectedTheme =
    includedThemes.find((theme) => theme.id === selectedThemeId) ?? includedThemes[0] ?? null;

  function handleNamesSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = purchaseNamesSchema.safeParse(names);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof PurchaseNamesValues, string>> = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof PurchaseNamesValues;
        nextErrors[key] = issue.message;
      }

      setNameErrors(nextErrors);
      return;
    }

    setNameErrors({});
    setStep(2);
  }

  function handleOrderSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = purchaseOrderSchema.safeParse(orderValues);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof PurchaseOrderValues, string>> = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof PurchaseOrderValues;
        nextErrors[key] = issue.message;
      }

      setOrderErrors(nextErrors);
      return;
    }

    setOrderErrors({});
    setIsComplete(true);
  }

  return (
    <section className="relative min-h-screen bg-[#F5EDE6] pt-32 pb-20 md:pt-36">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-6 sm:px-10 md:px-14 lg:px-16">
        <div className="border border-stone-900/10 bg-[#FCFBF9] px-6 py-5 shadow-sm md:px-8 relative overflow-hidden">
          {/* Subtle gradient accent */}
          <div className="absolute top-0 right-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent to-stone-900/10" />
          
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8276]">
                {COPY.checkout.packageLabel}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {plans.map((plan) => (
                  <Link
                    key={plan.id}
                    href={`/satin-al?paket=${plan.id}`}
                    className={cn(
                      "inline-flex items-center border px-6 py-2.5 font-body text-[9px] font-bold uppercase tracking-[0.2em] transition-all",
                      plan.id === selectedPlan.id
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-900/10 bg-transparent text-stone-600 hover:border-stone-900/30"
                    )}
                  >
                    {plan.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="min-w-[16rem] md:text-right">
              <p className="font-heading text-4xl font-light text-stone-900">
                {selectedPlan.price}
              </p>
              <p className="mt-1 font-body text-[10px] uppercase tracking-widest text-[#8C8276]">
                {selectedPlan.description}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            <div className="h-[1px] w-full bg-stone-900/10 relative">
              <div
                className="absolute inset-y-0 left-0 bg-stone-900 transition-all duration-700 ease-out"
                style={{ width: step === 1 ? "50%" : "100%" }}
              />
            </div>
            <span className={cn("font-body text-[9px] uppercase tracking-[0.25em]", step === 1 ? "text-stone-900 font-bold" : "text-stone-400")}>
              {COPY.checkout.progress.details}
            </span>
            <div className="hidden h-[1px] w-full bg-stone-900/10 md:block" />
            <span className={cn("font-body text-[9px] uppercase tracking-[0.25em]", step === 2 ? "text-stone-900 font-bold" : "text-stone-400")}>
              {COPY.checkout.progress.confirmation}
            </span>
            <div className="h-[1px] w-full bg-stone-900/10" />
          </div>
        </div>

        {!isComplete && step === 1 && (
          <form
            className="border border-stone-900/10 bg-[#FCFBF9] px-6 py-16 shadow-sm md:px-12 md:py-24"
            onSubmit={handleNamesSubmit}
          >
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-heading text-5xl font-light text-stone-900 md:text-7xl mb-6">
                {COPY.checkout.stepOne.title}
              </h1>
              <p className="mx-auto max-w-2xl font-body text-[11px] uppercase tracking-[0.2em] leading-relaxed text-[#8C8276]">
                {COPY.checkout.stepOne.subtitle}
              </p>
            </div>

            <div className="mx-auto mt-20 grid max-w-4xl gap-12 md:grid-cols-2">
              <div className="border border-stone-900/5 bg-white p-10 text-center relative group">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4">
                   <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 group-focus-within:text-stone-900 transition-colors">
                     {COPY.checkout.stepOne.brideLabel}
                   </p>
                </div>
                <input
                  className="mt-6 w-full border-b border-stone-900/20 bg-transparent px-0 py-4 font-heading text-3xl font-light text-center text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                  onChange={(event) =>
                    setNames((current) => ({ ...current, brideName: event.target.value }))
                  }
                  placeholder={COPY.checkout.stepOne.bridePlaceholder}
                  value={names.brideName}
                />
                {nameErrors.brideName && (
                  <p className="mt-4 font-body text-[10px] uppercase tracking-widest text-red-600">
                    {nameErrors.brideName}
                  </p>
                )}
              </div>

              <div className="border border-stone-900/5 bg-white p-10 text-center relative group">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4">
                   <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 group-focus-within:text-stone-900 transition-colors">
                     {COPY.checkout.stepOne.groomLabel}
                   </p>
                </div>
                <input
                  className="mt-6 w-full border-b border-stone-900/20 bg-transparent px-0 py-4 font-heading text-3xl font-light text-center text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                  onChange={(event) =>
                    setNames((current) => ({ ...current, groomName: event.target.value }))
                  }
                  placeholder={COPY.checkout.stepOne.groomPlaceholder}
                  value={names.groomName}
                />
                {nameErrors.groomName && (
                  <p className="mt-4 font-body text-[10px] uppercase tracking-widest text-red-600">
                    {nameErrors.groomName}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-16 flex justify-center">
              <button
                className="inline-flex items-center justify-center bg-stone-900 px-12 py-5 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-stone-800 active:scale-95"
                type="submit"
              >
                {COPY.checkout.stepOne.cta}
              </button>
            </div>
          </form>
        )}

        {!isComplete && step === 2 && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <section className="border border-stone-900/10 bg-[#FCFBF9] p-8 shadow-sm md:p-10 flex flex-col">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-900/10 pb-6 mb-8">
                <div>
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8276]">
                    {COPY.checkout.stepTwo.summaryTitle}
                  </p>
                  <h2 className="mt-2 font-heading text-4xl font-light text-stone-900">
                    {names.brideName} <span className="text-[#8C8276]">&</span> {names.groomName}
                  </h2>
                </div>
                <span className="border border-stone-900/20 bg-transparent px-4 py-2 font-body text-[9px] font-bold uppercase tracking-[0.2em] text-stone-900">
                  {selectedPlan.name}
                </span>
              </div>

              <div className="flex-1 border border-stone-900/5 bg-white p-6">
                <div className="mb-8">
                  <h3 className="font-heading text-2xl font-light text-stone-900">
                    {includedThemes.length > 0
                      ? COPY.checkout.stepTwo.includedThemes
                      : COPY.checkout.stepTwo.noThemesTitle}
                  </h3>
                  <p className="mt-2 max-w-lg font-body text-[11px] uppercase tracking-widest leading-relaxed text-[#8C8276]">
                    {includedThemes.length > 0
                      ? COPY.checkout.stepTwo.themeHint
                      : COPY.checkout.stepTwo.noThemesBody}
                  </p>
                </div>

                {includedThemes.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {includedThemes.map((theme) => {
                      const isSelected = theme.id === selectedTheme?.id;

                      return (
                        <button
                          key={theme.id}
                          className={cn(
                            "group border p-2 text-left transition-all",
                            isSelected
                              ? "border-stone-900 bg-stone-50"
                              : "border-stone-900/10 bg-transparent hover:border-stone-900/30"
                          )}
                          onClick={() => setSelectedThemeId(theme.id)}
                          type="button"
                        >
                          <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                            <Image
                              alt={`${theme.name} kapak görseli`}
                              className={cn("object-cover transition-transform duration-700", isSelected ? "scale-105" : "grayscale group-hover:grayscale-0")}
                              fill
                              sizes="(max-width: 1024px) 50vw, 18rem"
                              src={theme.cover}
                              unoptimized
                            />
                            <span className="absolute right-2 top-2 bg-white/90 backdrop-blur-md px-3 py-1 font-body text-[8px] font-bold uppercase tracking-[0.2em] text-stone-900 border border-stone-900/10">
                              {COPY.checkout.includedBadge}
                            </span>
                          </div>
                          <div className="mt-4 px-2 pb-2 flex flex-col gap-2">
                            <span className="font-heading text-lg font-light text-stone-900 tracking-wide">
                              {theme.name}
                            </span>
                            {isSelected && (
                              <span className="inline-block self-start border border-stone-900 px-3 py-1 font-body text-[8px] font-bold uppercase tracking-[0.2em] text-stone-900">
                                {COPY.checkout.selectionBadge}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="border border-stone-900/10 bg-transparent p-6 text-center font-body text-[11px] uppercase tracking-widest leading-relaxed text-[#8C8276]">
                    {COPY.checkout.stepTwo.noThemesBody}
                  </div>
                )}
              </div>

              <p className="mt-6 font-body text-[10px] uppercase tracking-[0.2em] leading-relaxed text-stone-400 text-center">
                {COPY.checkout.packageFootnote}
              </p>
            </section>

            <form
              className="border border-stone-900/10 bg-[#FCFBF9] p-8 shadow-sm md:p-12 flex flex-col"
              onSubmit={handleOrderSubmit}
            >
              <div className="mb-12 border-b border-stone-900/10 pb-8">
                <h2 className="font-heading text-4xl font-light text-stone-900">
                  {COPY.checkout.stepTwo.title}
                </h2>
                <p className="mt-3 font-body text-[11px] uppercase tracking-widest leading-relaxed text-[#8C8276]">
                  {COPY.checkout.stepTwo.subtitle}
                </p>
              </div>

              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                <FormField
                  error={orderErrors.firstName}
                  label={COPY.checkout.stepTwo.firstName}
                >
                  <input
                    className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                    onChange={(event) =>
                      setOrderValues((current) => ({
                        ...current,
                        firstName: event.target.value,
                      }))
                    }
                    value={orderValues.firstName}
                  />
                </FormField>

                <FormField
                  error={orderErrors.lastName}
                  label={COPY.checkout.stepTwo.lastName}
                >
                  <input
                    className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                    onChange={(event) =>
                      setOrderValues((current) => ({
                        ...current,
                        lastName: event.target.value,
                      }))
                    }
                    value={orderValues.lastName}
                  />
                </FormField>
              </div>

              <div className="mt-10 grid gap-10">
                <FormField error={orderErrors.email} label={COPY.checkout.stepTwo.email}>
                  <input
                    className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                    onChange={(event) =>
                      setOrderValues((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    type="email"
                    value={orderValues.email}
                  />
                </FormField>

                <FormField
                  error={orderErrors.emailConfirm}
                  label={COPY.checkout.stepTwo.emailConfirm}
                >
                  <input
                    className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                    onChange={(event) =>
                      setOrderValues((current) => ({
                        ...current,
                        emailConfirm: event.target.value,
                      }))
                    }
                    type="email"
                    value={orderValues.emailConfirm}
                  />
                </FormField>

                <FormField error={orderErrors.phone} label={COPY.checkout.stepTwo.phone}>
                  <div className="flex items-center gap-4">
                    <span className="font-body text-sm text-stone-400">+90</span>
                    <input
                      className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                      onChange={(event) =>
                        setOrderValues((current) => ({
                          ...current,
                          phone: event.target.value,
                        }))
                      }
                      placeholder="5xx xxx xx xx"
                      value={orderValues.phone}
                    />
                  </div>
                </FormField>

                <FormField label={COPY.checkout.stepTwo.coupon}>
                  <input
                    className="w-full border-b border-stone-900/20 bg-transparent px-0 py-3 font-body text-sm text-stone-900 outline-none transition-colors focus:border-stone-900 placeholder:text-stone-300"
                    onChange={(event) =>
                      setOrderValues((current) => ({
                        ...current,
                        couponCode: event.target.value,
                      }))
                    }
                    placeholder="İsteğe bağlı"
                    value={orderValues.couponCode ?? ""}
                  />
                </FormField>
              </div>

              <div className="mt-12 space-y-6 border-t border-stone-900/10 pt-8">
                <AgreementRow
                  checked={orderValues.acceptTerms}
                  error={orderErrors.acceptTerms}
                  label={COPY.checkout.stepTwo.terms}
                  onChange={(checked) =>
                    setOrderValues((current) => ({ ...current, acceptTerms: checked }))
                  }
                />
                <AgreementRow
                  checked={orderValues.acceptPrivacy}
                  error={orderErrors.acceptPrivacy}
                  label={COPY.checkout.stepTwo.privacy}
                  onChange={(checked) =>
                    setOrderValues((current) => ({ ...current, acceptPrivacy: checked }))
                  }
                />
                <AgreementRow
                  checked={orderValues.acceptDistance}
                  error={orderErrors.acceptDistance}
                  label={COPY.checkout.stepTwo.distance}
                  onChange={(checked) =>
                    setOrderValues((current) => ({ ...current, acceptDistance: checked }))
                  }
                />
              </div>

              <button
                className="mt-12 inline-flex items-center justify-center bg-stone-900 px-12 py-5 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-stone-800 active:scale-95"
                type="submit"
              >
                {selectedPlan.price} · {COPY.checkout.stepTwo.payButton}
              </button>
            </form>
          </div>
        )}

        {isComplete && (
          <section className="mx-auto max-w-3xl border border-stone-900/10 bg-[#FCFBF9] px-6 py-16 text-center shadow-sm md:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center border border-stone-900 text-stone-900">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <h2 className="mt-10 font-heading text-4xl font-light text-stone-900 md:text-5xl">
              {COPY.checkout.success.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-body text-[11px] uppercase tracking-widest leading-relaxed text-[#8C8276]">
              {COPY.checkout.success.subtitle}
            </p>

            <div className="mt-12 grid gap-4 border border-stone-900/10 bg-white p-6 text-left sm:grid-cols-2">
              <SummaryItem label={COPY.checkout.packageLabel} value={selectedPlan.name} />
              <SummaryItem
                label={COPY.checkout.selectionBadge}
                value={selectedTheme?.name ?? "Koleksiyon sonrası belirlenecek"}
              />
              <SummaryItem label={COPY.checkout.stepOne.brideLabel} value={names.brideName} />
              <SummaryItem label={COPY.checkout.stepOne.groomLabel} value={names.groomName} />
              <SummaryItem
                label={COPY.checkout.stepTwo.email}
                value={orderValues.email}
              />
              <SummaryItem
                label={COPY.checkout.stepTwo.phone}
                value={orderValues.phone}
              />
            </div>

            <Link
              className="mt-12 inline-flex items-center justify-center bg-stone-900 px-12 py-5 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-stone-800"
              href="/panel"
            >
              {COPY.checkout.success.cta}
            </Link>
          </section>
        )}
      </div>
    </section>
  );
}

function FormField({
  children,
  error,
  label,
}: {
  children: React.ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <label className="grid gap-2.5">
      <span className="font-body text-sm font-medium text-stone-600">{label}</span>
      {children}
      {error && <span className="font-body text-sm text-rose-600">{error}</span>}
    </label>
  );
}

function AgreementRow({
  checked,
  error,
  label,
  onChange,
}: {
  checked: boolean;
  error?: string;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="flex items-start gap-3">
        <input
          checked={checked}
          className="mt-1 h-5 w-5 rounded-full border-linen-300 text-stone-900 accent-stone-900"
          onChange={(event) => onChange(event.target.checked)}
          type="checkbox"
        />
        <span className="font-body text-sm leading-relaxed text-stone-600">{label}</span>
      </span>
      {error && <span className="font-body text-sm text-rose-600">{error}</span>}
    </label>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.2rem] border border-linen-200 bg-linen-50 px-4 py-3">
      <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
        {label}
      </p>
      <p className="mt-2 font-body text-base text-stone-700">{value}</p>
    </div>
  );
}

function BrideGlyph() {
  return (
    <svg
      aria-hidden="true"
      className="mx-auto h-28 w-28 text-sage-500"
      fill="none"
      viewBox="0 0 96 96"
    >
      <path
        d="M48 17c10 0 18 8 18 18 0 8-5 15-12 17l10 19H32l10-19c-7-2-12-9-12-17 0-10 8-18 18-18Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path d="M32 71h32" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M38 24c4-4 8-6 10-6" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
      <path d="M60 29c3-2 6-2 9 0" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function GroomGlyph() {
  return (
    <svg
      aria-hidden="true"
      className="mx-auto h-28 w-28 text-stone-700"
      fill="none"
      viewBox="0 0 96 96"
    >
      <path
        d="M31 20h34l-6 18v35H37V38l-6-18Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path d="M41 20l7 10 7-10" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M48 30v23" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M43 53l5 6 5-6" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
    </svg>
  );
}
